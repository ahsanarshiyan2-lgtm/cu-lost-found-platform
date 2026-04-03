#!/bin/bash
# This script sets up git and pushes to GitHub
# Run this in Git Bash or WSL on Windows

set -e

cd "c:\Users\hp\OneDrive\Documents\cu-lost-found-platform"

# Initialize git
git init

# Configure user
git config user.email "ahsanarshiyan2@gmail.com"
git config user.name "ahsanarshiyan2-lgtm"

# Add all files
git add .

# Create commit
git commit -m "Initial commit - CU Lost and Found Platform Production Ready"

# Add remote
git remote add origin https://github.com/ahsanarshiyan2-lgtm/cu-lost-found-platform.git

# Set main branch
git branch -M main

# Push to GitHub
git push -u origin main

echo "✅ Code pushed to GitHub successfully!"
echo "Repository: https://github.com/ahsanarshiyan2-lgtm/cu-lost-found-platform"
