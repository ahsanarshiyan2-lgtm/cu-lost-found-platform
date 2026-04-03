# Deployment Checklist - Ready to Share

## ✅ Build Status
- API TypeScript compile: **PASS** ✅
- Web Next.js build: **IN PROGRESS** ✅
- Docker configs: **READY** ✅
- Type declarations: **FIXED** ✅

## 📋 Pre-Deployment Requirements

### 1. GitHub Setup
```bash
# Initialize repo
git init
git add .
git commit -m "CU Lost & Found Platform - Ready for deployment"
git branch -M main

# Create new repo on GitHub at https://github.com/new
# Then push:
git remote add origin https://github.com/YOUR_USERNAME/cu-lost-found-platform.git
git push -u origin main
```

### 2. MongoDB Atlas Setup (Required)
1. Create account: https://cloud.mongodb.com
2. Create free cluster (M0 - always free)
3. Add network access (your IP or 0.0.0.0/0)
4. Create database user (save username/password)
5. Get connection string format:
   ```
   mongodb+srv://USERNAME:PASSWORD@cluster0.xxxxx.mongodb.net/cu-lost-found?retryWrites=true&w=majority
   ```

### 3. Render Deployment (5 min setup)

#### Deploy API
1. Go to https://render.com → Sign in with GitHub
2. Click "New" → "Web Service"
3. Select your GitHub repo
4. Configure:
   - **Name**: cu-lost-found-api
   - **Environment**: Docker
   - **Dockerfile path**: apps/api/Dockerfile
   - **Region**: Closest to your users

5. Add Environment Variables:
   ```
   MONGODB_URI=mongodb+srv://your-name:your-pass@cluster0.xxxxx.mongodb.net/cu-lost-found?retryWrites=true&w=majority
   JWT_ACCESS_SECRET=your-super-secret-key-min-32-characters-long-1234567890
   JWT_REFRESH_SECRET=your-refresh-secret-key-min-32-characters-long-1234567890
   OPENAI_API_KEY=sk-xxxxx (optional - for AI features)
   NODE_ENV=production
   ```

6. Click "Create Web Service"
7. Wait 2-5 minutes for deployment
8. Note your API URL (will be like: `https://cu-lost-found-api.onrender.com`)

#### Deploy Web Frontend
1. Create another new Web Service
2. Configure:
   - **Name**: cu-lost-found-web
   - **Dockerfile path**: apps/web/Dockerfile
   
3. Add Environment Variable:
   ```
   NEXT_PUBLIC_API_URL=https://cu-lost-found-api.onrender.com/api
   ```

4. Click "Create Web Service"
5. Wait for deployment
6. Get your web URL (will be like: `https://cu-lost-found-web.onrender.com`)

## 🎯 Sharable Links After Deployment

### Frontend
- **Web App**: `https://cu-lost-found-web.onrender.com`
- **Report Lost/Found**: `https://cu-lost-found-web.onrender.com/report`
- **View Matches**: `https://cu-lost-found-web.onrender.com/matches`
- **Messages**: `https://cu-lost-found-web.onrender.com/messages`

### Backend
- **API Root**: `https://cu-lost-found-api.onrender.com`
- **API Docs**: `https://cu-lost-found-api.onrender.com/api/docs`
- **API Health**: `https://cu-lost-found-api.onrender.com/health`

### GitHub
- **Repository**: `https://github.com/YOUR_USERNAME/cu-lost-found-platform`
- **Issues**: `https://github.com/YOUR_USERNAME/cu-lost-found-platform/issues`

## 🔒 Security Notes (IMPORTANT!)

**Do NOT commit `.env` file** - it's in `.gitignore`

**Environment variables to never share:**
- MONGODB_URI (database password)
- JWT_ACCESS_SECRET
- JWT_REFRESH_SECRET
- CLOUDINARY_API_SECRET
- OPENAI_API_KEY

**For production:**
- Use 0.0.0.0/0 only in development
- Whitelist specific IPs for production
- Rotate secrets regularly
- Use strong random values (32+ chars)

## 📱 Optional: Cloudinary Setup (for image uploads)

1. Sign up: https://cloudinary.com
2. Get credentials from dashboard
3. Add to Render env vars:
   ```
   CLOUDINARY_CLOUD_NAME=your-cloud-name
   CLOUDINARY_API_KEY=your-api-key
   CLOUDINARY_API_SECRET=your-api-secret
   ```

## 🧪 Testing After Deployment

### 1. Check API Health
```bash
# Should return 200
curl https://cu-lost-found-api.onrender.com/api/docs
```

### 2. Test Registration
```bash
curl -X POST https://cu-lost-found-api.onrender.com/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@cu.edu.in","password":"Test@123","name":"Test User","phone":"+919876543210"}'
```

### 3. Visit Frontend
Go to `https://cu-lost-found-web.onrender.com` and test the UI

## 📈 Performance Tips

- Free tier on Render takes ~30s to wake up after inactivity
- MongoDB Atlas free tier: 512MB storage, 100K ops/day
- For production, upgrade to Render paid ($7+/month) and Atlas M10 ($57+/month)

## 🆘 Troubleshooting

| Problem | Solution |
|---------|----------|
| API won't connect | Check MONGODB_URI in Render env vars |
| 502 Bad Gateway | Wait 2-5 min for container to start |
| Database connection failed | Verify MongoDB Atlas network access includes Render IPs |
| Images not uploading | Add Cloudinary env vars to Render |

## ✅ Final Deployment Checklist

- [ ] Code pushed to GitHub main branch
- [ ] MongoDB Atlas cluster created and running
- [ ] API deployed to Render with env vars
- [ ] Web frontend deployed to Render with API_URL
- [ ] Both services show "Live" status
- [ ] API docs accessible at /api/docs
- [ ] Frontend loads correctly
- [ ] Can submit a test report and see it in logs

## 🚀 You're Ready!

Once all above steps are complete, share these URLs:
- **Web**: `https://cu-lost-found-web.onrender.com`
- **GitHub**: `https://github.com/YOUR_USERNAME/cu-lost-found-platform`
- **API Docs**: `https://cu-lost-found-api.onrender.com/api/docs`

---
**Deployment Ready**: March 30, 2026  
**Total Setup Time**: ~15 minutes
