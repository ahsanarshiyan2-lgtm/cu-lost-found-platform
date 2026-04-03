# 🚀 DEPLOYMENT STEPS FOR ahsanarshiyan2-lgtm

Your platform is ready. Follow these manual steps:

---

## Step 1: Create GitHub Repository

1. Go to https://github.com/new
2. **Repository name**: `cu-lost-found-platform`
3. **Description**: Lost and Found platform for Chandigarh University
4. **Visibility**: `Public`
5. **Initialize**: Leave unchecked (we have files)
6. Click **"Create repository"**

You'll see commands like:
```
git remote add origin https://github.com/ahsanarshiyan2-lgtm/cu-lost-found-platform.git
git branch -M main
git push -u origin main
```

---

## Step 2: Install Git (If Not Installed)

### Option A: Download & Install Git
1. Go to https://git-scm.com/download/win
2. Download Git for Windows
3. Run installer → Next all the way → Install
4. Restart your terminal

### Option B: Use Windows Package Manager
```powershell
# In PowerShell as Admin:
winget install Git.Git
```

### Option C: Use VS Code's Git
VS Code has Git built-in. Use VS Code Terminal.

---

## Step 3: Push Code Using One of These Methods

### Method 1: Use Git Bash (Recommended)
1. Right-click folder → "Git Bash Here"
2. Paste this into the terminal:

```bash
git init
git config user.email "ahsanarshiyan2@gmail.com"
git config user.name "ahsanarshiyan2-lgtm"
git add .
git commit -m "Initial commit - CU Lost and Found Platform Production Ready"
git remote add origin https://github.com/ahsanarshiyan2-lgtm/cu-lost-found-platform.git
git branch -M main
git push -u origin main
```

3. When prompted, **login with your GitHub account**

### Method 2: Use PowerShell
```powershell
cd 'c:\Users\hp\OneDrive\Documents\cu-lost-found-platform'

git init
git config user.email "ahsanarshiyan2@gmail.com"
git config user.name "ahsanarshiyan2-lgtm"
git add .
git commit -m "Initial commit - Production Ready"
git remote add origin https://github.com/ahsanarshiyan2-lgtm/cu-lost-found-platform.git
git branch -M main
git push -u origin main
```

### Method 3: Use VS Code
1. Open VS Code
2. Open folder: `c:\Users\hp\OneDrive\Documents\cu-lost-found-platform`
3. Click **Source Control** (left sidebar)
4. Click **"Initialize Repository"**
5. Stage all files → Commit → Push to GitHub

---

## Step 4: Verify on GitHub

1. Open https://github.com/ahsanarshiyan2-lgtm/cu-lost-found-platform
2. You should see all your code there ✅

---

## Step 5: Deploy to Render

Once code is on GitHub:

### A. Deploy Backend API

1. Go to https://render.com
2. Sign in with GitHub
3. Dashboard → **"New"** → **"Web Service"**
4. Select your `cu-lost-found-platform` repo
5. Configure:
   - **Name**: `cu-lost-found-api`
   - **Environment**: `Docker`
   - **Dockerfile path**: `apps/api/Dockerfile`
6. Click **"Advanced"** → Add Environment Variables:

```
MONGODB_URI = mongodb+srv://YOUR_USERNAME:YOUR_PASSWORD@cluster0-xxxxx.mongodb.net/cu-lost-found?retryWrites=true&w=majority
JWT_ACCESS_SECRET = your-32-character-secret-key-here-min-32-chars
JWT_REFRESH_SECRET = your-32-character-secret-key-here-min-32-chars
NODE_ENV = production
```

7. Click **"Create Web Service"**
8. Wait 3-5 minutes
9. Copy your API URL when ready: `https://cu-lost-found-api-xxxxx.onrender.com`

### B. Deploy Frontend Web

1. Dashboard → **"New"** → **"Web Service"**
2. Select same repo
3. Configure:
   - **Name**: `cu-lost-found-web`
   - **Environment**: `Docker`
   - **Dockerfile path**: `apps/web/Dockerfile`
4. Click **"Advanced"** → Add Environment Variable:

```
NEXT_PUBLIC_API_URL = https://cu-lost-found-api-xxxxx.onrender.com/api
```

(Replace `xxxxx` with your actual API subdomain)

5. Click **"Create Web Service"**
6. Wait 5-10 minutes
7. Get your frontend URL: `https://cu-lost-found-web-xxxxx.onrender.com`

---

## 🎉 You're Live!

Share these links:
- **Web App**: https://cu-lost-found-web-xxxxx.onrender.com
- **API Docs**: https://cu-lost-found-api-xxxxx.onrender.com/api/docs
- **GitHub**: https://github.com/ahsanarshiyan2-lgtm/cu-lost-found-platform

---

## ⚠️ Common Issues

| Problem | Solution |
|---------|----------|
| "Git not found" | Install Git for Windows: https://git-scm.com/download/win |
| "Permission denied" | Make sure you're logged into GitHub during git push |
| "Repository exists" | Delete the `.git` folder first: `rm -r .git` |
| "Cannot push" | Use `git push -u origin main --force` (only if needed) |

---

**Need help?** All deployment guides are in the repository root!
