@echo off
setlocal
node "%~dp0windows.cjs" build %*
exit /b %errorlevel%
