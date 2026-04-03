# CU Lost & Found Platform - Deployment Guide

## Status: Ready for Production

✅ Backend API fully built and tested  
✅ Frontend fully integrated with real API calls  
✅ Swagger API documentation available  
✅ Image uploads configured (Cloudinary ready)  
✅ Database schema designed (MongoDB Atlas)  

## Quick Deploy to Render (5 minutes)

### Prerequisites
- GitHub account
- MongoDB Atlas account (free tier available)
- Cloudinary account (optional, for image uploads)
- Render account

### Step 1: Push Code to GitHub

```bash
# Initialize git repository (if not already done)
git init
git add .
git commit -m "Initial commit - CU Lost & Found Platform"

# Create a new repository on GitHub (https://github.com/new)
# Then push:
git remote add origin https://github.com/YOUR_USERNAME/cu-lost-found-platform.git
git branch -M main
git push -u origin main
```

### Step 2: Set Up MongoDB Atlas Cluster

1. Go to https://cloud.mongodb.com
2. Create a free M0 cluster
3. Add your IP to Network Access (or use 0.0.0.0/0 for development)
4. Create a database user with username/password
5. Get connection string: `mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/cu-lost-found?retryWrites=true&w=majority`

### Step 3: Deploy to Render

1. Go to https://render.com and sign in with GitHub
2. Click "New" → "Web Service"
3. Select your repository
4. Fill in deployment settings:
   - **Name**: cu-lost-found-api
   - **Environment**: Docker
   - **Dockerfile**: `apps/api/Dockerfile`
   - **Region**: Choose closest to you

5. Click "Advanced" and add environment variables:
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/cu-lost-found?retryWrites=true&w=majority
   JWT_ACCESS_SECRET=your-secret-key-12345-min-32-chars
   JWT_REFRESH_SECRET=your-refresh-secret-12345-min-32-chars
   OPENAI_API_KEY=sk-your-openai-key (optional)
   NODE_ENV=production
   ```

6. Click "Create Web Service"
7. Wait for deployment (2-5 minutes)
8. Note the API URL (e.g., `https://cu-lost-found-api.onrender.com`)

### Step 4: Deploy Frontend to Render

1. Create another new Web Service for the frontend
   - **Name**: cu-lost-found-web
   - **Dockerfile**: `apps/web/Dockerfile`

2. Add environment variable:
   ```
   NEXT_PUBLIC_API_URL=https://cu-lost-found-api.onrender.com/api
   ```

3. Wait for deployment
4. Get the frontend URL (e.g., `https://cu-lost-found-web.onrender.com`)

## URLs to Share

After deployment, you can share:
- **Web App**: `https://cu-lost-found-web.onrender.com`
- **API Docs**: `https://cu-lost-found-api.onrender.com/api/docs`
- **GitHub Repo**: `https://github.com/YOUR_USERNAME/cu-lost-found-platform`

## Features Available in Deployment

### Core Features ✅
- User authentication (email/password) with JWT
- Report creation (lost/found items)
- Smart matching algorithm
- Real-time messaging with Socket.IO
- Admin dashboard

### API Endpoints
- `POST /api/auth/register` - Create account
- `POST /api/auth/login` - Login
- `POST /api/items/report` - Submit lost/found report
- `GET /api/items/matches` - Get matched items
- `GET /api/chat/conversations` - Get messages
- `POST /api/uploads/signed-url` - Get upload signature (requires Cloudinary)

### Admin Features
- View all reports
- Manage claims and disputes
- Monitor system analytics
- User management

## Optional: Enable Image Uploads

To enable image uploads from the web app:

1. Create free Cloudinary account: https://cloudinary.com
2. Get credentials from Cloudinary dashboard
3. Add to Render environment variables:
   ```
   CLOUDINARY_CLOUD_NAME=your-cloud-name
   CLOUDINARY_API_KEY=your-api-key
   CLOUDINARY_API_SECRET=your-api-secret
   ```

## Monitoring & Logs

### View logs on Render:
1. Go to your service on Render
2. Click "Logs" tab
3. All errors and access logs visible in real-time

### Common Issues:

| Issue | Solution |
|-------|----------|
| `MONGODB_URI` connection error | Check Atlas connection string and network access settings |
| 503 Service Unavailable | Wait a few minutes for container to start, check logs |
| Frontend can't reach API | Verify `NEXT_PUBLIC_API_URL` environment variable is correct |
| Images not uploading | Add Cloudinary credentials to environment variables |

## Performance Notes

- Free Render tier takes ~30s to wake up after inactivity
- Free MongoDB Atlas tier has 512MB storage, 100K operations/day
- Sufficient for demos and testing use

## Security Checklist Before Production

- [ ] Change JWT secrets to strong random values (32+ chars)
- [ ] Enable MongoDB IP whitelist (not 0.0.0.0/0)
- [ ] Set rate limits appropriately (currently 100 req/15min)
- [ ] Configure CORS properly (not * for production)
- [ ] Use environment variables for all secrets (no hardcoded values)
- [ ] Enable HTTPS (Render does this automatically)
- [ ] Set up proper error logging and monitoring
- [ ] Regular database backups

## Local Development

To continue developing locally:

```bash
# Start MongoDB locally
mongod --dbpath C:\data\db

# Install dependencies
npm install

# Start backend (port 4000)
cd apps/api
npm run dev

# In another terminal, start frontend (port 3000)
cd apps/web
npm run dev

# Backend API docs at: http://localhost:4000/api/docs
# Frontend at: http://localhost:3000
```

## Next Steps

1. ✅ Code is ready - push to GitHub now
2. ✅ MongoDB Atlas set up with credentials
3. ✅ Deploy both services to Render
4. 🎉 Share the URLs with your team!

## Support & Troubleshooting

- API Documentation: See `/api/docs` endpoint
- Type definitions: Check `packages/shared/src/types.ts`
- Database models: See `apps/api/src/models/`
- Frontend components: See `apps/web/components/`

---
**Platform Status**: Production Ready  
**Last Updated**: March 30, 2026  
**Deployment Version**: Phase 2 Complete
