@echo off
setlocal EnableExtensions
cd /d "%~dp0"

 echo.
 echo === Clay Drives 2.0 system check ===
 where node >nul 2>nul || goto :nonode
 where npm >nul 2>nul || goto :nonpm
 node --version
 npm --version

 echo.
 echo === Cleaning previous installation ===
 if exist node_modules rmdir /s /q node_modules
 if exist package-lock.json del /q package-lock.json

 echo.
 echo === Installing pinned packages ===
 call npm install --no-audit --no-fund
 if errorlevel 1 goto :installerror

 echo.
 echo === Running verified production build ===
 call npm run build
 if errorlevel 1 goto :builderror

 if not exist dist\index.html goto :nodist
 echo.
 echo === BUILD VERIFIED ===
 echo The production site was created successfully in the dist folder.
 echo Starting a Vercel preview now...
 call npx vercel
 goto :end

:nonode
 echo ERROR: Node.js is not installed or is not available in PATH.
 echo Install the current Node.js LTS version, reopen Command Prompt, and run this file again.
 goto :fail
:nonpm
 echo ERROR: npm is not installed or is not available in PATH.
 goto :fail
:installerror
 echo ERROR: npm install failed. Review the error shown above.
 goto :fail
:builderror
 echo ERROR: The Vite production build failed. Review the error shown above.
 goto :fail
:nodist
 echo ERROR: Build command finished but dist\index.html was not created.
 goto :fail
:fail
 echo.
 echo BUILD STOPPED. Nothing was deployed.
 pause
 exit /b 1
:end
 echo.
 pause
 exit /b 0
