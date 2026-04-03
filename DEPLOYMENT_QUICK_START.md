# 🚀 DEPLOYMENT INSTRUCTIONS - Copy & Paste Ready

## Step 1: Git Setup (Run in PowerShell/Terminal)

```powershell
cd 'c:\Users\hp\OneDrive\Documents\cu-lost-found-platform'

# Initialize git
git init
git config user.email "your.email@gmail.com"
git config user.name "Your Name"

# Stage and commit all files
git add .
git commit -m "Initial commit - CU Lost and Found Platform"
```

---

## Step 2: Create GitHub Repository

1. Go to https://github.com/new
2. Fill in:
   - **Repository name**: `cu-lost-found-platform`
   - **Description**: `Lost and Found platform for CU`
   - **Visibility**: `Public` (required for free Render)
3. Click "Create repository"

---

## Step 3: Push Code to GitHub (Run in Terminal)

After creating repo, GitHub shows these commands. Copy them and run:

```powershell
cd 'c:\Users\hp\OneDrive\Documents\cu-lost-found-platform'

# Update these with your GitHub username!
git remote add origin https://github.com/YOUR_USERNAME/cu-lost-found-platform.git
git branch -M main
git push -u origin main
```

**✅ Code is now on GitHub!** Verify at: `https://github.com/YOUR_USERNAME/cu-lost-found-platform`

---

## Step 4: Set Up MongoDB Atlas (5 min)

### 4.1 Get Connection String
1. Go to https://cloud.mongodb.com
2. Create free M0 cluster (or use existing)
3. Create database user → Get connection string
4. String format: `mongodb+srv://username:password@cluster0-xyz.mongodb.net/cu-lost-found?retryWrites=true&w=majority`

**Save this for next step!**

### 4.2 Generate JWT Secrets
Create two random 32+ character strings:
```
Access Secret:  abc123def456ghi789jkl012mno345pqr
Refresh Secret: xyz789abc123def456ghi789jkl012mno
```

---

## Step 5: Deploy Backend to Render

### 5.1 Create Service
1. Go to https://render.com (sign in with GitHub)
2. Click **"New"** → **"Web Service"**
3. Select `cu-lost-found-platform` repository
4. Configure:
   - **Name**: `cu-lost-found-api`
   - **Environment**: `Docker`
   - **Dockerfile path**: `apps/api/Dockerfile`
   - **Region**: Choose closest (e.g., us-east-1)

### 5.2 Add Environment Variables
In "Advanced" section, add these variables:

| Key | Value |
|-----|--------|
| `MONGODB_URI` | `mongodb+srv://username:password@cluster0-xyz.mongodb.net/cu-lost-found?retryWrites=true&w=majority` |
| `JWT_ACCESS_SECRET` | Your 32+ char secret |
| `JWT_REFRESH_SECRET` | Your 32+ char secret |
| `NODE_ENV` | `production` |

5. Click **"Create Web Service"**
6. Wait 3-5 minutes for deployment
7. **Copy your API URL**: `https://cu-lost-found-api-xxxxx.onrender.com`

**✅ Test it**: Open `https://cu-lost-found-api-xxxxx.onrender.com/api/docs` - should show Swagger docs!

---

## Step 6: Deploy Frontend to Render

### 6.1 Create Service
1. In Render dashboard, click **"New"** → **"Web Service"**
2. Select your repository again
3. Configure:
   - **Name**: `cu-lost-found-web`
   - **Environment**: `Docker`
   - **Dockerfile path**: `apps/web/Dockerfile`
   - **Region**: Same as API

### 6.2 Add Environment Variable
In "Advanced" section, add:

| Key | Value |
|-----|--------|
| `NEXT_PUBLIC_API_URL` | `https://cu-lost-found-api-xxxxx.onrender.com/api` |

(Replace `xxxxx` with your actual API subdomain from Step 5)

4. Click **"Create Web Service"**
5. Wait 5-10 minutes for Next.js build
6. **Get your URL**: `https://cu-lost-found-web-xxxxx.onrender.com`

**✅ Your platform is LIVE!** 🎉

---

## Step 7: Test & Share

### 7.1 Test Features
- Open `https://cu-lost-found-web-xxxxx.onrender.com`
- Try creating an account
- Submit a lost/found report
- Check dashboard

### 7.2 Share These Links
```
🌐 Web App: https://cu-lost-found-web-xxxxx.onrender.com
📚 API Docs: https://cu-lost-found-api-xxxxx.onrender.com/api/docs
💻 GitHub: https://github.com/YOUR_USERNAME/cu-lost-found-platform
```

---

## ⚠️ Common Issues & Fixes

| Issue | Fix |
|-------|-----|
| **"Cannot connect to API"** | Check `NEXT_PUBLIC_API_URL` is correct, wait for API to finish deploying |
| **"502 Bad Gateway"** | Check MongoDB connection string, review Render logs |
| **"Next.js build fails"** | Check logs in Render dashboard, ensure all files were pushed |
| **"Build takes forever"** | First deployment can take 15+ minutes. Be patient! |

---

## 📊 Quick Reference

| Component | Location | Time |
|-----------|----------|------|
| Git Commit | Local repo | 2 min |
| GitHub Push | Online repo | 1 min |
| MongoDB Setup | Atlas | 5 min |
| API Deploy | Render | 5 min |
| Web Deploy | Render | 10 min |
| **Total** | **Live platform** | **~30 min** |

---

## Next: Advanced Setup (Optional)

After deployment works:
- [ ] Add Cloudinary for image uploads
- [ ] Set up OpenAI for matching AI
- [ ] Configure Twilio for SMS
- [ ] Enable production monitoring

See [DEPLOYMENT.md](./DEPLOYMENT.md) for details.

---

**Ready? Start with Step 1!** ✨
