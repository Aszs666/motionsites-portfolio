param(
  [string]$Route = '/admin'
)

$ErrorActionPreference = 'SilentlyContinue'
$projectDir = $PSScriptRoot
$port = 5173
if (-not $Route.StartsWith('/')) { $Route = '/' + $Route }
$targetUrl = "http://localhost:$port$Route"

function Test-LocalPort([int]$p) {
  foreach ($hostAddr in @('127.0.0.1', '::1')) {
    $client = New-Object System.Net.Sockets.TcpClient
    try {
      $iar = $client.BeginConnect($hostAddr, $p, $null, $null)
      if ($iar.AsyncWaitHandle.WaitOne(160, $false) -and $client.Connected) {
        $client.EndConnect($iar)
        return $true
      }
    } catch {} finally {
      $client.Close()
    }
  }
  return $false
}

if (-not (Test-LocalPort $port)) {
  $env:Path = "C:\Program Files\nodejs;" + $env:Path
  $nodeExe = (Get-Command node -ErrorAction SilentlyContinue).Source
  if (-not $nodeExe -and (Test-Path "C:\Program Files\nodejs\node.exe")) {
    $nodeExe = "C:\Program Files\nodejs\node.exe"
  }
  $npmCmd = (Get-Command npm.cmd -ErrorAction SilentlyContinue).Source
  if (-not $npmCmd -and (Test-Path "C:\Program Files\nodejs\npm.cmd")) {
    $npmCmd = "C:\Program Files\nodejs\npm.cmd"
  }

  $viteBin = Join-Path $projectDir 'node_modules\vite\bin\vite.js'
  $distIndex = Join-Path $projectDir 'dist\index.html'
  $standaloneScript = Join-Path $projectDir 'standalone-server.ps1'

  if ($nodeExe -and (Test-Path $viteBin)) {
    Start-Process -FilePath $nodeExe `
      -ArgumentList "`"$viteBin`" --port $port --strictPort" `
      -WorkingDirectory $projectDir `
      -WindowStyle Hidden
  } elseif ((Test-Path $distIndex) -and (Test-Path $standaloneScript)) {
    Start-Process -FilePath 'powershell.exe' `
      -ArgumentList "-NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -File `"$standaloneScript`" -Port $port" `
      -WorkingDirectory $projectDir `
      -WindowStyle Hidden
  } elseif ($npmCmd) {
    Start-Process -FilePath 'powershell.exe' `
      -ArgumentList "-NoProfile -ExecutionPolicy Bypass -Command `"Set-Location '$projectDir'; & '$npmCmd' install; & '$npmCmd' run dev -- --port $port --strictPort`"" `
      -WorkingDirectory $projectDir
    for ($i = 0; $i -lt 150; $i++) {
      Start-Sleep -Milliseconds 400
      if (Test-LocalPort $port) { break }
    }
  }

  for ($i = 0; $i -lt 35; $i++) {
    Start-Sleep -Milliseconds 200
    if (Test-LocalPort $port) { break }
  }
}

Start-Process $targetUrl
