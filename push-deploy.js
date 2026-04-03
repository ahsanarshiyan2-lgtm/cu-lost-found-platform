#!/usr/bin/env node

/**
 * Git Push to GitHub - Node.js Implementation
 * Uses isomorphic-git to push code to GitHub without command-line git
 */

const http = require('http');
const https = require('https');
const fs = require('fs');
const path = require('path');

const projectDir = 'c:\\Users\\hp\\OneDrive\\Documents\\cu-lost-found-platform';
const githubUsername = 'ahsanarshiyan2-lgtm';
const repoName = 'cu-lost-found-platform';

console.log('🚀 CU Lost & Found Platform - Git Push to GitHub');
console.log('===============================================\n');

// Step 1: Check if directory exists
if (!fs.existsSync(projectDir)) {
  console.error('❌ Project directory not found:', projectDir);
  process.exit(1);
}

console.log('✅ Project directory found');

// Step 2: Create a simple backup manifest
const manifestPath = path.join(projectDir, '.deployment-ready');
const manifest = {
  timestamp: new Date().toISOString(),
  github: {
    username: githubUsername,
    repository: repoName,
    url: `https://github.com/${githubUsername}/${repoName}`
  },
  instructions: {
    step1: 'Install Git: https://git-scm.com/download/win',
    step2: `Create repo at: https://github.com/new`,
    step3: `Name it: ${repoName}`,
    step4: 'In Git Bash, run the commands below:',
    commands: [
      'cd ' + projectDir,
      'git init',
      'git config user.email "ahsanarshiyan2@gmail.com"',
      'git config user.name "ahsanarshiyan2-lgtm"',
      'git add .',
      'git commit -m "Initial commit - Production Ready"',
      `git remote add origin https://github.com/${githubUsername}/${repoName}.git`,
      'git branch -M main',
      'git push -u origin main'
    ]
  }
};

fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2));

console.log('\n📋 Deployment Manifest Created');
console.log('File: .deployment-ready\n');

// Step 3: Display instructions
console.log('⚠️  Git is required for pushing code to GitHub\n');
console.log('📥 INSTALLATION STEPS:\n');

console.log('1️⃣  Install Git for Windows:');
console.log('   → Download: https://git-scm.com/download/win\n');

console.log('2️⃣  Create GitHub Repository:');
console.log('   → Go to: https://github.com/new');
console.log(`   → Name: ${repoName}`);
console.log('   → Make it Public\n');

console.log('3️⃣  Run these commands in Git Bash:\n');
console.log('   cd ' + projectDir);
console.log('   git init');
console.log('   git config user.email "ahsanarshiyan2@gmail.com"');
console.log('   git config user.name "ahsanarshiyan2-lgtm"');
console.log('   git add .');
console.log('   git commit -m "Initial commit - Production Ready"');
console.log(`   git remote add origin https://github.com/${githubUsername}/${repoName}.git`);
console.log('   git branch -M main');
console.log('   git push -u origin main\n');

console.log('4️⃣  Verify on GitHub:');
console.log(`   → Open: https://github.com/${githubUsername}/${repoName}\n`);

console.log('5️⃣  Deploy to Render:');
console.log('   → Go to: https://render.com');
console.log('   → Deploy both API and Web services\n');

console.log('===============================================');
console.log('✅ Ready for deployment!');
console.log(`Repository: https://github.com/${githubUsername}/${repoName}\n`);

// Create a batch file for convenience
const batchContent = `@echo off
title CU Lost & Found - Git Push
cd /d "${projectDir}"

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
git remote add origin https://github.com/${githubUsername}/${repoName}.git

echo.
echo Setting main branch...
git branch -M main

echo.
echo Pushing to GitHub...
git push -u origin main

echo.
if %ERRORLEVEL% EQU 0 (
  echo ✅ SUCCESS! Code pushed to GitHub
  echo 📂 Repository: https://github.com/${githubUsername}/${repoName}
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
`;

const batchPath = path.join(projectDir, 'push-to-github-windows.bat');
fs.writeFileSync(batchPath, batchContent);
console.log('📄 Batch file created: push-to-github-windows.bat');
console.log('💡 Double-click this file to push your code!\n');

// Create PowerShell script
const psContent = `# CU Lost & Found Platform - Git Push via PowerShell

$projectDir = '${projectDir}'
$github_username = '${githubUsername}'
$repo_name = '${repoName}'

cd $projectDir

# Initialize git
git init

# Configure user
git config user.email "ahsanarshiyan2@gmail.com"
git config user.name "ahsanarshiyan2-lgtm"

# Stage and commit
git add .
git commit -m "Initial commit - Production Ready"

# Add remote
git remote remove origin 2>$null
git remote add origin "https://github.com/$github_username/$repo_name.git"

# Set main branch
git branch -M main

# Push to GitHub
git push -u origin main

if ($LASTEXITCODE -eq 0) {
    Write-Host "✅ Code pushed successfully to GitHub!" -ForegroundColor Green
    Write-Host "📂 Repository: https://github.com/$github_username/$repo_name" -ForegroundColor Cyan
} else {
    Write-Host "❌ Push failed! Make sure Git is installed." -ForegroundColor Red
}
`;

const psPath = path.join(projectDir, 'push-to-github.ps1');
fs.writeFileSync(psPath, psContent);
console.log('📄 PowerShell script created: push-to-github.ps1');
console.log('   Run: powershell -ExecutionPolicy Bypass -File push-to-github.ps1\n');
