@echo off
setlocal
node "%~dp0windows.cjs" deploy %*
exit /b %errorlevel%
