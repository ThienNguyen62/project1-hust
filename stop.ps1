# Dừng máy chủ của dự án. Dùng .\stop.ps1 -WhatIf để xem trước.
[CmdletBinding(SupportsShouldProcess)]
param()

$ErrorActionPreference = 'Stop'
# Tìm các cổng đang lắng nghe và danh sách tiến trình Node.js trên máy.
$listeners = Get-NetTCPConnection -State Listen | Where-Object LocalPort -In 5173, 3000
$nodes = Get-CimInstance Win32_Process -Filter "Name='node.exe'"
$targets = @()

foreach ($port in 5173, 3000) {
    # Lấy mã tiến trình (PID) sở hữu từng cổng. Bỏ qua nếu không xác định được một tiến trình Node.js duy nhất.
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
            # Xác minh backend bằng phản hồi API và lệnh chạy server.js.
            $health = Invoke-RestMethod 'http://localhost:3000/api/health' -TimeoutSec 3 -MaximumRedirection 0
            if ($health.message -ne 'School Management API is running' -or
                $server.CommandLine -notmatch 'src[\\/]server\.js"?\s*$') {
                throw 'Unexpected backend.'
            }
            # Chọn tiến trình cha chạy --watch để tránh backend tự khởi động lại.
            $parent = $nodes | Where-Object ProcessId -EQ $server.ParentProcessId
            if ($parent -and $parent.CreationDate -le $server.CreationDate -and
                $parent.CommandLine -match '\s--watch\s+"?src[\\/]server\.js"?\s*$') {
                $target = $parent
            }
        } else {
            # Xác minh frontend bằng lệnh chạy Vite và địa chỉ API trong auth.js.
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
    # Với -WhatIf, chỉ hiện thao tác dự kiến rồi bỏ qua lệnh dừng.
    if (!$PSCmdlet.ShouldProcess("Project I node.exe PID $processId", 'Stop process tree')) { continue }
    # Kiểm tra thời điểm tạo vì tiến trình cũ có thể đã dừng và Windows có thể dùng lại PID.
    $current = Get-CimInstance Win32_Process -Filter "ProcessId=$processId"
    if (!$current -or $current.CreationDate -ne $target.CreationDate) { continue }
    # Dừng tiến trình theo PID cùng các tiến trình con (/T). /F buộc dừng ngay.
    taskkill.exe /PID $processId /T /F
    if ($LASTEXITCODE -ne 0 -and (Get-Process -Id $processId -ErrorAction SilentlyContinue)) {
        throw "Could not stop PID $processId."
    }
}
