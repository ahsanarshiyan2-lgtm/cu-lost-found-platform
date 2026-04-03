# CU Lost & Found Platform - Git Push via PowerShell

$projectDir = 'c:\Users\hp\OneDrive\Documents\cu-lost-found-platform'
$github_username = 'ahsanarshiyan2-lgtm'
$repo_name = 'cu-lost-found-platform'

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
