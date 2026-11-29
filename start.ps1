param(
    [switch]$Seed,
    [switch]$NoBrowser,
    [ValidateRange(1, 65535)]
    [int]$FrontendPort = 5173,
    [ValidateRange(1, 65535)]
    [int]$BackendPort
)

$ErrorActionPreference = 'Stop'
$backend = Join-Path $PSScriptRoot 'backend'
$frontend = Join-Path $PSScriptRoot 'frontend'
$vite = Join-Path $frontend 'node_modules/vite/bin/vite.js'
$node = (Get-Command node.exe).Source
$backendProcess = $null
$frontendProcess = $null
$appUrl = "http://localhost:$FrontendPort"
$logs = Join-Path ([IO.Path]::GetTempPath()) ('project1-' + [guid]::NewGuid().ToString('N'))
$retryWithFreePorts = $false
$canChoosePorts = -not ($PSBoundParameters.ContainsKey('FrontendPort') -or $PSBoundParameters.ContainsKey('BackendPort'))

function Wait-ForHttp($Url, $Process) {
    $deadline = [DateTime]::UtcNow.AddSeconds(20)
    while ([DateTime]::UtcNow -lt $deadline) {
        if ($Process -and $Process.HasExited) { throw "Server exited before responding at $Url. Logs: $logs" }
        try {
            return Invoke-WebRequest -Uri $Url -UseBasicParsing -TimeoutSec 2
        } catch {
            if ($_.Exception.Response) { throw }
            Start-Sleep -Milliseconds 250
        }
    }
    throw "Timed out waiting for $Url."
}

function Test-LocalPort([int]$Port) {
    try {
        $null = Invoke-WebRequest "http://localhost:$Port/" -UseBasicParsing -TimeoutSec 2
        return $true
    } catch {
        if ($_.Exception.Response) { return $true }
    }
    $client = [Net.Sockets.TcpClient]::new()
    try {
        $client.Connect('localhost', $Port)
        return $true
    } catch {
        return $false
    } finally {
        $client.Dispose()
    }
}

try {
    if (-not (Test-Path -LiteralPath $vite) -or
        -not (Test-Path -LiteralPath (Join-Path $backend 'node_modules/express/package.json'))) {
        throw 'Run npm.cmd ci in backend and frontend before first startup.'
    }

    Push-Location -LiteralPath $backend
    try {
        if ($BackendPort) {
            $apiPort = $BackendPort
        } else {
            $apiPort = & $node -e "require('dotenv').config({quiet:true}); console.log(Number(process.env.PORT || 3000))"
            if ($LASTEXITCODE -ne 0 -or $apiPort -notmatch '^\d+$' -or
                [int]$apiPort -lt 1 -or [int]$apiPort -gt 65535) {
                throw 'Check PORT in backend/.env.'
            }
        }
        if ([int]$apiPort -eq $FrontendPort) { throw 'Backend and frontend need different ports.' }
        npm.cmd run db:check
        if ($LASTEXITCODE -ne 0) { throw 'MySQL check failed. Check the service and backend/.env.' }
    } finally {
        Pop-Location
    }

    $apiUrl = "http://localhost:$apiPort/api"
    $backendRunning = Test-LocalPort $apiPort
    $frontendRunning = Test-LocalPort $FrontendPort
    if (-not ($backendRunning -and $frontendRunning)) {
        New-Item -ItemType Directory -Path $logs | Out-Null
    }
    if (-not $backendRunning) {
        $previousPort = $env:PORT
        $previousOrigin = $env:CLIENT_ORIGIN
        try {
            $env:PORT = "$apiPort"
            $env:CLIENT_ORIGIN = $appUrl
            $backendProcess = Start-Process -FilePath $node -ArgumentList 'src/server.js' `
                -WorkingDirectory $backend -WindowStyle Hidden -PassThru `
                -RedirectStandardOutput (Join-Path $logs 'backend.log') `
                -RedirectStandardError (Join-Path $logs 'backend-error.log')
        } finally {
            $env:PORT = $previousPort
            $env:CLIENT_ORIGIN = $previousOrigin
        }
    }
    try {
        $health = Wait-ForHttp "$apiUrl/health" $backendProcess
        if (($health.Content | ConvertFrom-Json).message -ne 'School Management API is running') {
            throw 'Unexpected health response.'
        }
    } catch {
        $retryWithFreePorts = $backendRunning
        if (-not $backendRunning) { throw }
        throw "Port $apiPort is in use by another server."
    }
    try {
        $years = Invoke-WebRequest -Uri "$apiUrl/academic-years" -Headers @{ Origin = $appUrl } `
            -UseBasicParsing -TimeoutSec 5
    } catch {
        throw 'Academic-year API failed. Check that schema.sql and the GhiChu migration have been applied.'
    }
    if ($years.Headers['Access-Control-Allow-Origin'] -ne $appUrl) {
        $retryWithFreePorts = $backendRunning
        throw "Backend on port $apiPort does not allow $appUrl. Stop it or choose another -BackendPort."
    }
    foreach ($resource in @('classes', 'semesters')) {
        $statusCode = $null
        try {
            $result = Invoke-WebRequest -Uri "$apiUrl/academic-years/0/$resource" -UseBasicParsing -TimeoutSec 5
            $statusCode = [int]$result.StatusCode
        } catch {
            if (-not $_.Exception.Response) { throw }
            $statusCode = [int]$_.Exception.Response.StatusCode
        }
        if ($statusCode -ne 400) {
            $retryWithFreePorts = $backendRunning
            throw "Backend on port $apiPort does not expose the current $resource route (HTTP $statusCode). Stop it or choose another -BackendPort."
        }
    }

    if (-not $frontendRunning) {
        $previousApiUrl = $env:VITE_API_URL
        try {
            $env:VITE_API_URL = "http://localhost:$apiPort"
            $frontendProcess = Start-Process -FilePath $node `
                -ArgumentList "node_modules/vite/bin/vite.js --port $FrontendPort --strictPort" `
                -WorkingDirectory $frontend -WindowStyle Hidden -PassThru `
                -RedirectStandardOutput (Join-Path $logs 'frontend.log') `
                -RedirectStandardError (Join-Path $logs 'frontend-error.log')
        } finally {
            $env:VITE_API_URL = $previousApiUrl
        }
    }
    try {
        $page = Wait-ForHttp "$appUrl/" $frontendProcess
        if ($page.Content -notmatch '/@vite/client' -or $page.Content -notmatch '/src/main\.jsx') {
            throw 'Unexpected frontend response.'
        }
        $frontendApi = Wait-ForHttp "$appUrl/src/api/school-records.js" $frontendProcess
    } catch {
        $retryWithFreePorts = $frontendRunning
        if (-not $frontendRunning) { throw }
        throw "Port $FrontendPort is in use by another server."
    }
    $configuredApi = [regex]::Match($frontendApi.Content, '"VITE_API_URL"\s*:\s*"([^"]+)"')
    $effectiveApi = if ($configuredApi.Success) { $configuredApi.Groups[1].Value.TrimEnd('/') } else { 'http://localhost:3000' }
    if ($effectiveApi -ne "http://localhost:$apiPort") {
        $retryWithFreePorts = $frontendRunning
        throw "Frontend on port $FrontendPort points to $effectiveApi. Stop it or choose another -FrontendPort."
    }

    if ($Seed) {
        Push-Location -LiteralPath $backend
        try {
            npm.cmd run db:seed
            if ($LASTEXITCODE -ne 0) { throw 'Seed failed.' }
        } finally {
            Pop-Location
        }
    }

    Write-Host "Project I: $appUrl"
    if (-not $NoBrowser) { Start-Process $appUrl }
    $started = @($backendProcess, $frontendProcess) | Where-Object { $_ }
    if (-not $started) { return }
    Write-Host "Logs: $logs"
    Write-Host 'Press Ctrl+C to stop the servers started by this script.'

    while (-not ($started | Where-Object { $_.HasExited })) {
        Start-Sleep -Seconds 1
    }
    throw "A server stopped unexpectedly. Check logs in $logs."
} catch {
    if (-not ($retryWithFreePorts -and $canChoosePorts)) { throw }
    Write-Host $_.Exception.Message
    Write-Host 'Starting a separate instance on free ports.'
} finally {
    foreach ($process in @($frontendProcess, $backendProcess)) {
        if ($process -and -not $process.HasExited) {
            Stop-Process -InputObject $process -ErrorAction SilentlyContinue
        }
    }
}

if ($retryWithFreePorts) {
    $freeBackend = 3001..3020 | Where-Object { -not (Test-LocalPort $_) } | Select-Object -First 1
    $freeFrontend = 5174..5193 | Where-Object { -not (Test-LocalPort $_) } | Select-Object -First 1
    if (-not $freeBackend -or -not $freeFrontend) { throw 'No free ports found. Specify -BackendPort and -FrontendPort.' }
    & $PSCommandPath -BackendPort $freeBackend -FrontendPort $freeFrontend -Seed:$Seed -NoBrowser:$NoBrowser
}
