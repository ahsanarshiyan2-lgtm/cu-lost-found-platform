# 🚀 CU Lost & Found Platform - Deploy Now (Step-by-Step)

Your platform is **ready to deploy**! Follow these steps to get it live.

## ⏱️ Estimated Time: 30 minutes

---

## Phase 1: Prepare GitHub (5 minutes)

### Step 1.1: Create GitHub Account or Sign In
- Go to https://github.com
- Sign up or login with your account

### Step 1.2: Create a New GitHub Repository
1. Click "+" → "New repository" (https://github.com/new)
2. **Repository name**: `cu-lost-found-platform`
3. **Description**: "Lost and Found platform for CU - report, match, and recover items"
4. **Visibility**: Public (required for free Render deployment)
5. Click "Create repository"

### Step 1.3: Push Your Code to GitHub
Open your terminal/PowerShell and run:

```bash
cd c:\Users\hp\OneDrive\Documents\cu-lost-found-platform

# Initialize git (if not done)
git init

# Set git config
git config user.name "Your Name"
git config user.email "your.email@example.com"

# Add all files
git add .

# Create initial commit
git commit -m "Initial commit - CU Lost and Found Platform"

# Add remote (replace YOUR_USERNAME)
git remote add origin https://github.com/YOUR_USERNAME/cu-lost-found-platform.git

# Push to GitHub (if main branch exists)
git branch -M main
git push -u origin main
```

**✅ After this step**: Your code is on GitHub at `https://github.com/YOUR_USERNAME/cu-lost-found-platform`

---

## Phase 2: Set Up MongoDB Atlas (5 minutes)

### Step 2.1: MongoDB Connection String

You need a **MongoDB Atlas connection string**. If you already have one from previous setup, use it.

If not:
1. Go to https://cloud.mongodb.com
2. Sign up with Google or email
3. Create a free M0 cluster (choose region closest to you)
4. Set up network access (add 0.0.0.0/0 for development)
5. Create database user (e.g., username: `admin`, password: `secure_password`)
6. Get your connection string from "Connect" → "Drivers" → Node.js

**Your connection string looks like:**
```
mongodb+srv://admin:secure_password@cluster0-xyz.mongodb.net/cu-lost-found?retryWrites=true&w=majority
```

**⚠️ Save this for the next step!**

---

## Phase 3: Deploy Backend API to Render (5 minutes)

### Step 3.1: Sign Up for Render
1. Go to https://render.com
2. Click "Sign up with GitHub"
3. Authorize the connection

### Step 3.2: Create API Web Service
1. Click "New" → "Web Service"
2. Select your `cu-lost-found-platform` repository
3. Fill in settings:
   - **Name**: `cu-lost-found-api`
   - **Environment**: `Docker`
   - **Dockerfile path**: `apps/api/Dockerfile`
   - **Build command**: (leave empty)
   - **Start command**: (leave empty)

4. Click "Advanced" and scroll to **Environment Variables**

### Step 3.3: Add Environment Variables
Add these environment variables (click "Add Environment Variable" for each):

| Key | Value |
|-----|-------|
| `MONGODB_URI` | Your connection string from Step 2.1 |
| `JWT_ACCESS_SECRET` | `your-super-secret-key-minimum-32-characters-long` |
| `JWT_REFRESH_SECRET` | `your-refresh-super-secret-key-minimum-32-characters-long` |
| `NODE_ENV` | `production` |

5. Click "Create Web Service"
6. **Wait 3-5 minutes** for deployment (watch the logs)
7. Once deployed, got your API URL: `https://cu-lost-found-api-xxxxx.onrender.com`

**✅ After this step**: API is live at `https://cu-lost-found-api-xxxxx.onrender.com/api/docs`

---

## Phase 4: Deploy Frontend to Render (5 minutes)

### Step 4.1: Create Frontend Web Service
1. Go to https://render.com/dashboard
2. Click "New" → "Web Service"
3. Select your repository again
4. Fill in settings:
   - **Name**: `cu-lost-found-web`
   - **Environment**: `Docker`
   - **Dockerfile path**: `apps/web/Dockerfile`
   - **Build command**: (leave empty)
   - **Start command**: (leave empty)

### Step 4.2: Add Environment Variable
Click "Advanced" and add:

| Key | Value |
|-----|-------|
| `NEXT_PUBLIC_API_URL` | `https://cu-lost-found-api-xxxxx.onrender.com/api` |

(Replace `xxxxx` with your actual API subdomain from Phase 3)

5. Click "Create Web Service"
6. **Wait 5-10 minutes** for Next.js to build and deploy
7. Once ready, get your frontend URL: `https://cu-lost-found-web-xxxxx.onrender.com`

**✅ After this step**: Platform is LIVE! 🎉

---

## Phase 5: Test & Share (5 minutes)

### Step 5.1: Test Your Deployment
1. Open `https://cu-lost-found-web-xxxxx.onrender.com`
2. Click through the dashboard
3. Try submitting a report
4. Check API docs: `https://cu-lost-found-api-xxxxx.onrender.com/api/docs`

### Step 5.2: Share Your Platform
You can now share these links with others:

```
🌐 Web App: https://cu-lost-found-web-xxxxx.onrender.com
📚 API Docs: https://cu-lost-found-api-xxxxx.onrender.com/api/docs
💻 GitHub: https://github.com/YOUR_USERNAME/cu-lost-found-platform
```

---

## 🐛 Troubleshooting

### Frontend shows "Cannot connect to API"
- Check `NEXT_PUBLIC_API_URL` environment variable is correct
- Ensure API service finished deploying (check logs in Render dashboard)

### API showing 502 errors
- Check MongoDB connection string is correct
- Goto Render logs tab for more details
- Verify environment variables are set

### Deployment taking too long
- Frontend build can take 10+ minutes first time
- Check Render dashboard logs for progress
- Don't cancel the build

### Port conflicts locally
- Stop all dev servers: `Kill PORT 3003` and `Kill PORT 5001`
- Restart them fresh

---

## 📋 Checklist

- [ ] GitHub repository created and code pushed
- [ ] MongoDB Atlas cluster created with connection string
- [ ] API deployed to Render with environment variables
- [ ] Frontend deployed to Render with API URL configured
- [ ] Both services respond without errors
- [ ] Platform tested and working
- [ ] Links shared with team

---

## Next Steps

After deployment:
1. **Add users**: Test registration/login
2. **Enable database**: Connect real MongoDB for persistence
3. **Add image uploads**: Set up Cloudinary (optional)
4. **Monitor performance**: Watch Render dashboards

---

**Questions?** Check [DEPLOYMENT.md](./DEPLOYMENT.md) for more details.
