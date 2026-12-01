param(
  [int]$Port = 5173
)

$ErrorActionPreference = 'Stop'
$rootDir = $PSScriptRoot
$distDir = Join-Path $rootDir 'dist'
$publicDir = Join-Path $rootDir 'public'
$dataDir = Join-Path $publicDir 'data'
$uploadsDir = Join-Path $publicDir 'uploads'
$dbPath = Join-Path $dataDir 'portfolios.json'

if (-not (Test-Path $dataDir)) { New-Item -ItemType Directory -Path $dataDir -Force | Out-Null }
if (-not (Test-Path $uploadsDir)) { New-Item -ItemType Directory -Path $uploadsDir -Force | Out-Null }

$mimeMap = @{
  '.html' = 'text/html; charset=utf-8'
  '.js'   = 'application/javascript; charset=utf-8'
  '.css'  = 'text/css; charset=utf-8'
  '.json' = 'application/json; charset=utf-8'
  '.svg'  = 'image/svg+xml'
  '.png'  = 'image/png'
  '.jpg'  = 'image/jpeg'
  '.jpeg' = 'image/jpeg'
  '.webp' = 'image/webp'
  '.gif'  = 'image/gif'
  '.ico'  = 'image/x-icon'
  '.pdf'  = 'application/pdf'
  '.mp4'  = 'video/mp4'
  '.webm' = 'video/webm'
  '.woff' = 'font/woff'
  '.woff2'= 'font/woff2'
}

function Write-JsonResponse($res, [int]$status, [string]$json) {
  $res.StatusCode = $status
  $res.ContentType = 'application/json; charset=utf-8'
  $bytes = [System.Text.Encoding]::UTF8.GetBytes($json)
  $res.ContentLength64 = $bytes.Length
  $res.OutputStream.Write($bytes, 0, $bytes.Length)
  $res.Close()
}

function Serve-StaticFile($req, $res, [string]$filePath) {
  $ext = [System.IO.Path]::GetExtension($filePath).ToLowerInvariant()
  $res.ContentType = if ($mimeMap.ContainsKey($ext)) { $mimeMap[$ext] } else { 'application/octet-stream' }
  $res.AddHeader('Accept-Ranges', 'bytes')

  $fileInfo = New-Object System.IO.FileInfo($filePath)
  $totalLen = $fileInfo.Length
  $rangeHeader = $req.Headers['Range']

  $fs = [System.IO.File]::Open($filePath, [System.IO.FileMode]::Open, [System.IO.FileAccess]::Read, [System.IO.FileShare]::ReadWrite)
  try {
    if ($rangeHeader -and $rangeHeader -match '^bytes=(\d*)-(\d*)$') {
      $start = if ($Matches[1] -ne '') { [int64]$Matches[1] } else { 0 }
      $end = if ($Matches[2] -ne '') { [int64]$Matches[2] } else { $totalLen - 1 }
      if ($end -ge $totalLen) { $end = $totalLen - 1 }
      if ($start -le $end -and $start -lt $totalLen) {
        $chunkLen = $end - $start + 1
        $res.StatusCode = 206
        $res.AddHeader('Content-Range', "bytes $start-$end/$totalLen")
        $res.ContentLength64 = $chunkLen
        $fs.Position = $start
        $buf = New-Object byte[] 65536
        $remaining = $chunkLen
        while ($remaining -gt 0) {
          $toRead = [int][Math]::Min($buf.Length, $remaining)
          $read = $fs.Read($buf, 0, $toRead)
          if ($read -le 0) { break }
          $res.OutputStream.Write($buf, 0, $read)
          $remaining -= $read
        }
        $res.Close()
        return
      }
    }

    $res.StatusCode = 200
    $res.ContentLength64 = $totalLen
    $fs.CopyTo($res.OutputStream)
    $res.Close()
  } finally {
    $fs.Dispose()
  }
}

$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add("http://localhost:$Port/")
$listener.Start()

try {
  while ($listener.IsListening) {
    $ctx = $listener.GetContext()
    $req = $ctx.Request
    $res = $ctx.Response

    try {
      $pathOnly = $req.Url.AbsolutePath

      if ($req.HttpMethod -eq 'GET' -and $pathOnly -eq '/api/portfolios') {
        if (-not (Test-Path $dbPath)) {
          Write-JsonResponse $res 200 '{"portfolios":null}'
        } else {
          $rawJson = [System.IO.File]::ReadAllText($dbPath, [System.Text.Encoding]::UTF8)
          Write-JsonResponse $res 200 $rawJson
        }
        continue
      }

      if ($req.HttpMethod -eq 'PUT' -and $pathOnly -eq '/api/portfolios') {
        $sr = New-Object System.IO.StreamReader($req.InputStream, [System.Text.Encoding]::UTF8)
        $body = $sr.ReadToEnd()
        $sr.Dispose()
        $null = $body | ConvertFrom-Json
        [System.IO.File]::WriteAllText($dbPath, $body, (New-Object System.Text.UTF8Encoding($false)))
        Write-JsonResponse $res 200 '{"ok":true,"mode":"standalone-disk"}'
        continue
      }

      if ($req.HttpMethod -eq 'POST' -and $pathOnly -eq '/api/upload') {
        $extParam = $req.QueryString['ext']
        if (-not $extParam) { $extParam = 'webp' }
        $extClean = ($extParam -replace '[^a-zA-Z0-9]', '').ToLowerInvariant()

        $clientParam = $req.QueryString['client']
        if (-not $clientParam) { $clientParam = 'default' }
        $clientClean = $clientParam -replace '[^a-zA-Z0-9_-]', ''

        $clientUploadDir = Join-Path $uploadsDir $clientClean
        if (-not (Test-Path $clientUploadDir)) {
          New-Item -ItemType Directory -Path $clientUploadDir -Force | Out-Null
        }

        $rand = [Guid]::NewGuid().ToString('N').Substring(0, 6)
        $stamp = [DateTimeOffset]::UtcNow.ToUnixTimeMilliseconds()
        $fileName = "$stamp-$rand.$extClean"
        $savePath = Join-Path $clientUploadDir $fileName

        $outFs = [System.IO.File]::Open($savePath, [System.IO.FileMode]::Create, [System.IO.FileAccess]::Write)
        try {
          $req.InputStream.CopyTo($outFs)
        } finally {
          $outFs.Dispose()
        }

        $fileLen = (Get-Item $savePath).Length
        Write-JsonResponse $res 200 "{`"ok`":true,`"url`":`"/uploads/$clientClean/$fileName`",`"size`":$fileLen}"
        continue
      }

      $relPath = [System.Uri]::UnescapeDataString($pathOnly.TrimStart('/')) -replace '/', '\'
      if ($relPath -and -not $relPath.Contains('..')) {
        $pubCandidate = Join-Path $publicDir $relPath
        if (Test-Path $pubCandidate -PathType Leaf) {
          Serve-StaticFile $req $res $pubCandidate
          continue
        }
        $distCandidate = Join-Path $distDir $relPath
        if (Test-Path $distCandidate -PathType Leaf) {
          Serve-StaticFile $req $res $distCandidate
          continue
        }
      }

      $indexHtml = Join-Path $distDir 'index.html'
      if (Test-Path $indexHtml -PathType Leaf) {
        Serve-StaticFile $req $res $indexHtml
      } else {
        Write-JsonResponse $res 404 '{"error":"dist/index.html not found"}'
      }
    } catch {
      try { Write-JsonResponse $res 500 '{"ok":false}' } catch {}
    }
  }
} finally {
  $listener.Stop()
  $listener.Close()
}
