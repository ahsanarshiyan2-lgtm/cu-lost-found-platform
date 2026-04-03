@echo off
REM Windows batch script to push code to GitHub

cd /d "c:\Users\hp\OneDrive\Documents\cu-lost-found-platform"

REM Initialize git
git init

REM Configure user
git config user.email "ahsanarshiyan2@gmail.com"
git config user.name "ahsanarshiyan2-lgtm"

REM Add all files
git add .

REM Create commit
git commit -m "Initial commit - CU Lost and Found Platform Production Ready"

REM Add remote
git remote add origin https://github.com/ahsanarshiyan2-lgtm/cu-lost-found-platform.git

REM Set main branch
git branch -M main

REM Push to GitHub
git push -u origin main

echo.
echo ✅ Code pushed to GitHub successfully!
echo Repository: https://github.com/ahsanarshiyan2-lgtm/cu-lost-found-platform
pause
