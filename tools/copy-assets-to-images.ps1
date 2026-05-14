# Copia PNG largos de assets/ a images/portfolio-01.png ... para rutas mas cortas.
# Ejecutar desde la raiz del proyecto: powershell -ExecutionPolicy Bypass -File tools/copy-assets-to-images.ps1

$ErrorActionPreference = "Stop"
$root = Split-Path -Parent $PSScriptRoot
$srcDir = Join-Path $root "assets"
$dstDir = Join-Path $root "images"
if (-not (Test-Path $srcDir)) { Write-Warning "No existe carpeta assets"; exit 0 }
New-Item -ItemType Directory -Force -Path $dstDir | Out-Null
$files = Get-ChildItem -LiteralPath $srcDir -Filter "*.png" -ErrorAction SilentlyContinue
if (-not $files -or $files.Count -eq 0) { Write-Warning "No hay PNG en assets"; exit 0 }
$i = 1
foreach ($f in ($files | Sort-Object Name)) {
  $dest = Join-Path $dstDir ("portfolio-{0:D2}.png" -f $i)
  Copy-Item -LiteralPath $f.FullName -Destination $dest -Force
  $i++
}
Write-Host "Listo: $($i-1) archivos en images/"
