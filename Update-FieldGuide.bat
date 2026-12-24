@echo off
setlocal EnableExtensions
rem FieldGuide Offline updater for Windows.
rem Double-click this file while connected to the internet.
rem It downloads the latest copy from GitHub and updates this folder.
rem The guide itself stays offline. This script only goes online when you run it.

rem Relaunch from a temporary copy so this file can be replaced safely while it runs.
if /I "%~1"=="FROMTEMP" goto :run

set "FG_TARGET=%~dp0"
if "%FG_TARGET:~-1%"=="\" set "FG_TARGET=%FG_TARGET:~0,-1%"

set "FG_SELF=%TEMP%\FieldGuide-Updater-%RANDOM%%RANDOM%.bat"
copy /Y "%~f0" "%FG_SELF%" >nul
if errorlevel 1 (
  echo Could not prepare the updater. Your FieldGuide files were not changed.
  pause
  exit /b 1
)

call "%FG_SELF%" FROMTEMP "%FG_TARGET%"
set "FG_RC=%ERRORLEVEL%"
del /F /Q "%FG_SELF%" >nul 2>&1
exit /b %FG_RC%

:run
set "FG_TARGET=%~2"
if "%FG_TARGET:~-1%"=="\" set "FG_TARGET=%FG_TARGET:~0,-1%"
set "FG_SELF_PATH=%~f0"

echo.
echo FieldGuide Offline updater
echo Updating folder: %FG_TARGET%
echo.

powershell -NoProfile -ExecutionPolicy Bypass -Command "$p = $env:FG_SELF_PATH; $t = [IO.File]::ReadAllText($p); $m = '# POWERSHELL START'; $i = $t.LastIndexOf($m); if ($i -lt 0) { Write-Host 'Updater script is damaged. Your FieldGuide files were not changed.'; exit 1 }; Invoke-Expression $t.Substring($i + $m.Length)"
set "FG_RC=%ERRORLEVEL%"

echo.
pause
exit /b %FG_RC%

# POWERSHELL START
$ErrorActionPreference = 'Stop'
try {
  [Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
} catch {
}

$ZipUrl = 'https://github.com/kernalfrag64/fieldguide-offline/archive/refs/heads/main.zip'
if ($env:FIELDGUIDE_ZIP_URL) { $ZipUrl = $env:FIELDGUIDE_ZIP_URL }

function Stop-Update([string]$Message) {
  throw $Message
}

function Show-Failure([string]$Message) {
  Write-Host ''
  Write-Host $Message
  Write-Host 'Your existing FieldGuide files were not changed.'
  Write-Host ''
  Write-Host 'Troubleshooting:'
  Write-Host '  - Make sure this computer is connected to the internet.'
  Write-Host '  - The GitHub repository must be public for a no-login update.'
  Write-Host '  - If the repository is still private, GitHub will refuse the download.'
}

$Target = $env:FG_TARGET
$Work = Join-Path $env:TEMP ('FieldGuideUpdate-' + [guid]::NewGuid().ToString('N'))
$Code = 1
$FailMessage = ''
$CopyFailed = $false
try {
  if (-not $Target -or -not (Test-Path -LiteralPath $Target -PathType Container)) {
    Stop-Update 'Could not find the FieldGuide folder.'
  }

  New-Item -ItemType Directory -Path $Work | Out-Null
  $ZipPath = Join-Path $Work 'main.zip'

  Write-Host 'Downloading the latest FieldGuide Offline...'
  try {
    Invoke-WebRequest -Uri $ZipUrl -OutFile $ZipPath -UseBasicParsing
  } catch {
    Stop-Update 'Download failed.'
  }

  if (-not (Test-Path -LiteralPath $ZipPath) -or ((Get-Item -LiteralPath $ZipPath).Length -lt 4)) {
    Stop-Update 'The download was empty or incomplete.'
  }

  $Extract = Join-Path $Work 'extracted'
  New-Item -ItemType Directory -Path $Extract | Out-Null
  try {
    Expand-Archive -LiteralPath $ZipPath -DestinationPath $Extract -Force
  } catch {
    Stop-Update 'The download could not be unpacked.'
  }

  $Source = $null
  $Found = New-Object System.Collections.Generic.List[string]
  if ((Test-Path -LiteralPath (Join-Path $Extract 'Survival Guide.html')) -and (Test-Path -LiteralPath (Join-Path $Extract 'app.js'))) {
    $Found.Add($Extract)
  }
  Get-ChildItem -LiteralPath $Extract -Directory -Recurse -Force -ErrorAction SilentlyContinue | ForEach-Object {
    $dir = $_.FullName
    if ((Test-Path -LiteralPath (Join-Path $dir 'Survival Guide.html')) -and (Test-Path -LiteralPath (Join-Path $dir 'app.js'))) {
      $Found.Add($dir)
    }
  }
  if ($Found.Count -gt 0) {
    $Source = $Found | Sort-Object { $_.Length } | Select-Object -First 1
  }
  if (-not $Source) {
    Stop-Update 'The download did not contain Survival Guide.html and app.js.'
  }

  Write-Host 'Download checked. Updating files...'

  $SkipNames = @('.git', '.gitignore', 'uploads', '.DS_Store')

  function Copy-FieldGuideTree([string]$From, [string]$To) {
    if (-not (Test-Path -LiteralPath $To)) {
      New-Item -ItemType Directory -Path $To | Out-Null
    }
    Get-ChildItem -LiteralPath $From -Force | ForEach-Object {
      $Name = $_.Name
      if ($SkipNames -contains $Name) { return }
      if ($Name -like '._*') { return }
      $Dest = Join-Path $To $Name
      if ($_.PSIsContainer) {
        Copy-FieldGuideTree $_.FullName $Dest
      } else {
        Copy-Item -LiteralPath $_.FullName -Destination $Dest -Force
      }
    }
  }

  try {
    Copy-FieldGuideTree $Source $Target
  } catch {
    $CopyFailed = $true
    Write-Host ''
    Write-Host 'The update started, but some files could not be copied.'
    Write-Host 'Check that the USB drive is not write-protected, then run this updater again.'
  }

  if (-not $CopyFailed) {
    $Legacy = Join-Path $Target 'index.html'
    if (Test-Path -LiteralPath $Legacy -PathType Leaf) {
      Remove-Item -LiteralPath $Legacy -Force
    }
    Write-Host ''
    Write-Host 'Update complete. FieldGuide Offline in this folder is now up to date.'
    Write-Host 'Open Survival Guide.html to use the guide. It still works with no internet.'
    $Code = 0
  }
} catch {
  $FailMessage = $_.Exception.Message
  if (-not $FailMessage) { $FailMessage = 'Update failed.' }
} finally {
  if ($Work -and (Test-Path -LiteralPath $Work)) {
    Remove-Item -LiteralPath $Work -Recurse -Force -ErrorAction SilentlyContinue
  }
}

if ($FailMessage) {
  Show-Failure $FailMessage
  exit 1
}
exit $Code
