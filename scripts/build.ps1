# Builds dist\logo-brand-studio.zip and .skill (same content; test cases are left out).
#   powershell -ExecutionPolicy Bypass -File scripts\build.ps1
$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot; $skill = Join-Path $root 'skills\logo-brand-studio'; $dist = Join-Path $root 'dist'
New-Item -ItemType Directory -Force $dist | Out-Null
Add-Type -AssemblyName System.IO.Compression, System.IO.Compression.FileSystem
$zip = Join-Path $dist 'logo-brand-studio.zip'; if (Test-Path $zip) { Remove-Item $zip }
$archive = [IO.Compression.ZipFile]::Open($zip, 'Create')
try { Get-ChildItem $skill -Recurse -File | Where-Object { $_.FullName -notmatch '\\(node_modules|evals|\.git)\\' } | ForEach-Object {
    $rel = 'logo-brand-studio/' + $_.FullName.Substring($skill.Length + 1).Replace('\', '/')   # forward slashes, so every system can unpack it
    [IO.Compression.ZipFileExtensions]::CreateEntryFromFile($archive, $_.FullName, $rel) | Out-Null } } finally { $archive.Dispose() }
Copy-Item $zip (Join-Path $dist 'logo-brand-studio.skill') -Force
Get-ChildItem $dist | Select-Object Name, Length
