@echo off
setlocal
powershell.exe -NoProfile -ExecutionPolicy Bypass -File "%~dp0set-db-password.ps1"
if errorlevel 1 (
    echo.
    echo Configuration was not updated. No password or connection URL was displayed.
) else (
    echo.
    echo Configuration script completed. No password or connection URL was displayed.
)
echo.
pause
endlocal
