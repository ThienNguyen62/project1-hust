# Stop the local Project I servers. Use .\stop.ps1 -WhatIf to preview.
[CmdletBinding(SupportsShouldProcess)]
param()

$ErrorActionPreference = 'Stop'
$listeners = Get-NetTCPConnection -State Listen | Where-Object LocalPort -In 5173, 3000
$nodes = Get-CimInstance Win32_Process -Filter "Name='node.exe'"
$targets = @()

foreach ($port in 5173, 3000) {
    $owners = @($listeners | Where-Object LocalPort -EQ $port |
        Select-Object -ExpandProperty OwningProcess -Unique)
    if (!$owners.Count) {
        Write-Host "Port $port is already free."
        continue
    }
    $server = $nodes | Where-Object ProcessId -EQ $owners[0]
    if ($owners.Count -ne 1 -or !$server) {
        Write-Warning "Skipping port $port (unknown listener)."
        continue
    }

    $target = $server
    try {
        if ($port -eq 3000) {
            $health = Invoke-RestMethod 'http://localhost:3000/api/health' -TimeoutSec 3 -MaximumRedirection 0
            if ($health.message -ne 'School Management API is running' -or
                $server.CommandLine -notmatch 'src[\\/]server\.js"?\s*$') {
                throw 'Unexpected backend.'
            }
            # Stop the watcher first so it cannot restart its child.
            $parent = $nodes | Where-Object ProcessId -EQ $server.ParentProcessId
            if ($parent -and $parent.CreationDate -le $server.CreationDate -and
                $parent.CommandLine -match '\s--watch\s+"?src[\\/]server\.js"?\s*$') {
                $target = $parent
            }
        } else {
            $auth = Invoke-WebRequest 'http://localhost:5173/src/api/auth.js' -UseBasicParsing -TimeoutSec 3 -MaximumRedirection 0
            if ($server.CommandLine -notmatch 'vite[\\/]bin[\\/]vite\.js' -or
                $auth.Content -notmatch '/api/auth' -or $auth.Content -notmatch 'localhost:3000') {
                throw 'Unexpected frontend.'
            }
        }
        $targets += $target
    } catch {
        Write-Warning "Skipping port $port. Cannot verify Project I. $_"
    }
}

foreach ($target in $targets) {
    $processId = $target.ProcessId
    if (!$PSCmdlet.ShouldProcess("Project I node.exe PID $processId", 'Stop process tree')) { continue }
    # start.ps1 may already have cleaned up the other server.
    $current = Get-CimInstance Win32_Process -Filter "ProcessId=$processId"
    if (!$current -or $current.CreationDate -ne $target.CreationDate) { continue }
    taskkill.exe /PID $processId /T /F
    if ($LASTEXITCODE -ne 0 -and (Get-Process -Id $processId -ErrorAction SilentlyContinue)) {
        throw "Could not stop PID $processId."
    }
}
