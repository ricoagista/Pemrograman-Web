$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$php = 'C:\laragon\bin\php\php-8.5.12-1-Win32-vs17-x64\php.exe'
Start-Process cmd.exe -ArgumentList '/c', "`"$php`" artisan serve --host=127.0.0.1 --port=8000" -WorkingDirectory (Join-Path $root 'backend')
Start-Process cmd.exe -ArgumentList '/c', 'npm.cmd start' -WorkingDirectory (Join-Path $root 'frontend')
Write-Host 'Backend: http://127.0.0.1:8000'
Write-Host 'Frontend: http://127.0.0.1:5173/index.html'
