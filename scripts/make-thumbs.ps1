# Makes the 800 px wide card thumbnails in public/projects/thumbs.
# Rerun after changing a project screenshot:
#   node scripts/thumb-manifest.mjs
#   powershell -NoProfile -ExecutionPolicy Bypass -File scripts/make-thumbs.ps1
# Uses the image tools built into Windows (.NET System.Drawing), no npm package.
Add-Type -AssemblyName System.Drawing
$root = Split-Path -Parent $PSScriptRoot
$manifest = Join-Path $root 'scripts/thumb-sources/manifest.txt'
$outDir = Join-Path $root 'public/projects/thumbs'
New-Item -ItemType Directory -Force $outDir | Out-Null

$jpeg = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq 'image/jpeg' }
$params = New-Object System.Drawing.Imaging.EncoderParameters 1
$params.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter ([System.Drawing.Imaging.Encoder]::Quality), ([long]88)

$count = 0
foreach ($line in Get-Content $manifest) {
  if (-not $line.Trim()) { continue }
  $slug, $src = $line -split "`t", 2
  $img = [System.Drawing.Image]::FromFile($src)
  try {
    $w = [Math]::Min(800, $img.Width)
    $h = [int][Math]::Round($img.Height * $w / $img.Width)
    $bmp = New-Object System.Drawing.Bitmap $w, $h
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    try {
      $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
      $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
      $g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
      $g.CompositingQuality = [System.Drawing.Drawing2D.CompositingQuality]::HighQuality
      $g.Clear([System.Drawing.Color]::White)
      $g.DrawImage($img, 0, 0, $w, $h)
    } finally { $g.Dispose() }
    $out = Join-Path $outDir "$slug.jpg"
    $bmp.Save($out, $jpeg, $params)
    $bmp.Dispose()
    $count++
  } finally { $img.Dispose() }
}
Write-Output "$count thumbnails written to $outDir"
