param(
    [switch]$Seed,
    [switch]$NoBrowser
)

$ErrorActionPreference = 'Stop'
$backend = Join-Path $PSScriptRoot 'backend'
$frontend = Join-Path $PSScriptRoot 'frontend'
$vite = Join-Path $frontend 'node_modules/vite/bin/vite.js'
$node = (Get-Command node.exe).Source
$backendProcess = $null
$frontendProcess = $null
$frontendPort = 5173
$apiPort = 3000
$appUrl = "http://localhost:$FrontendPort"
$logs = Join-Path ([IO.Path]::GetTempPath()) ('project1-' + [guid]::NewGuid().ToString('N'))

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
            $backendProcess = Start-Process -FilePath $node -ArgumentList '--watch src/server.js' `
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
        if (-not $backendRunning) { throw }
        throw "Port $apiPort is occupied by a service that did not pass the Project I health check."
    }
    try {
        $authProbe = Invoke-WebRequest -Uri "$apiUrl/auth/me" -Headers @{ Origin = $appUrl } `
            -UseBasicParsing -TimeoutSec 5
        $authStatus = [int]$authProbe.StatusCode
        $authHeaders = $authProbe.Headers
    } catch {
        if (-not $_.Exception.Response) { throw }
        $authStatus = [int]$_.Exception.Response.StatusCode
        $authHeaders = $_.Exception.Response.Headers
    }
    if ($authStatus -ne 401 -or $authHeaders['Access-Control-Allow-Origin'] -ne $appUrl -or
        $authHeaders['Access-Control-Allow-Credentials'] -ne 'true') {
        throw "Backend on fixed port $apiPort failed the auth/CORS check for $appUrl. Check the listener and restart Project I on port $apiPort."
    }
    foreach ($route in @('academic-years/0/classes', 'academic-years/0/semesters', 'teachers', 'homeroom-assignments', 'dashboard/overview')) {
        $statusCode = $null
        try {
            $result = Invoke-WebRequest -Uri "$apiUrl/$route" -UseBasicParsing -TimeoutSec 5
            $statusCode = [int]$result.StatusCode
        } catch {
            if (-not $_.Exception.Response) { throw }
            $statusCode = [int]$_.Exception.Response.StatusCode
        }
        if ($statusCode -ne 401) {
            throw "Backend on fixed port $apiPort failed the check for /api/$route (HTTP $statusCode). Restart the Project I backend if an older version is running."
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
        $frontendApi = Wait-ForHttp "$appUrl/src/api/auth.js" $frontendProcess
    } catch {
        if (-not $frontendRunning) { throw }
        throw "Port $FrontendPort is occupied by a service that did not pass the Project I frontend check."
    }
    $configuredApi = [regex]::Match($frontendApi.Content, '"VITE_API_URL"\s*:\s*"([^"]+)"')
    $effectiveApi = if ($configuredApi.Success) { $configuredApi.Groups[1].Value.TrimEnd('/') } else { 'http://localhost:3000' }
    if ($effectiveApi -ne "http://localhost:$apiPort") {
        throw "Frontend on fixed port $FrontendPort points to $effectiveApi. Restart Project I with backend port $apiPort."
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
} finally {
    if ($frontendProcess -and -not $frontendProcess.HasExited) {
        Stop-Process -InputObject $frontendProcess -ErrorAction SilentlyContinue
    }
    if ($backendProcess -and -not $backendProcess.HasExited) {
        # Stop the Node watcher and the server process it spawned.
        taskkill.exe /PID $backendProcess.Id /T /F 2>$null | Out-Null
    }
}
