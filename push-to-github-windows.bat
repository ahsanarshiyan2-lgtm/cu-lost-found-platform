@echo off
title CU Lost & Found - Git Push
cd /d "c:\Users\hp\OneDrive\Documents\cu-lost-found-platform"

echo.
echo ╔════════════════════════════════════════════╗
echo ║ CU Lost & Found Platform - Push to GitHub  ║
echo ╚════════════════════════════════════════════╝
echo.

if not exist ".git" (
  echo Initializing git repository...
  git init
  git config user.email "ahsanarshiyan2@gmail.com"
  git config user.name "ahsanarshiyan2-lgtm"
)

echo.
echo Staging files...
git add .

echo.
echo Creating commit...
git commit -m "Initial commit - CU Lost and Found Platform Production Ready"

echo.
echo Adding remote repository...
git remote remove origin 2>nul
git remote add origin https://github.com/ahsanarshiyan2-lgtm/cu-lost-found-platform.git

echo.
echo Setting main branch...
git branch -M main

echo.
echo Pushing to GitHub...
git push -u origin main

echo.
if %ERRORLEVEL% EQU 0 (
  echo ✅ SUCCESS! Code pushed to GitHub
  echo 📂 Repository: https://github.com/ahsanarshiyan2-lgtm/cu-lost-found-platform
  echo.
  echo 📋 Next steps:
  echo   1. Go to Render.com
  echo   2. Deploy Backend with apps/api/Dockerfile
  echo   3. Deploy Frontend with apps/web/Dockerfile
) else (
  echo ❌ FAILED! Check the errors above
  echo 💡 Make sure Git is installed: https://git-scm.com/download/win
)

echo.
pause
