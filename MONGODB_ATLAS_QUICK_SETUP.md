# 🚀 MongoDB Atlas Setup - 10 Minute Quick Guide

**API is currently running without MongoDB** (data won't persist yet, but everything works!)

Follow this quick guide to enable data persistence.

---

## ⏱️ Timeline
- **Total Time**: ~10 minutes
- **Hands-on time**: 5 minutes (just clicking UI)
- **Waiting**: 5 minutes (Atlas creates cluster)

---

## 🎯 Step 1: Create Free Account (2 min)

1. **Go to**: https://www.mongodb.com/cloud/atlas
2. **Click**: "Sign Up"
3. **Fill in**:
   - Email: Your email
   - Password: Something strong
4. **Click**: "Create your MongoDB account"
5. **Verify email** - Check inbox, click verification link

---

## 🎯 Step 2: Create Free Cluster (3 min)

After login, you'll see MongoDB Atlas dashboard.

1. **Click**: "Build a Database" (large green button)
2. **Select**: **M0 (Free tier)** - It's free forever!
3. **Choose Region**: 
   - Find **"AWS"** dropdown
   - Select: **"ap-southeast-1"** or **"ap-south-1"** (India nearby)
4. **Click**: "Create" (bottom right)
5. **Wait**: ~2 minutes for cluster to deploy

You'll see a green checkmark when ready!

---

## 🎯 Step 3: Create Database User (1 min)

1. **Left sidebar**: Click **"Database Access"**
2. **Click**: **"Add New Database User"** (right side)
3. **Username**: 
   ```
   cu_lf_user
   ```
4. **Password**: 
   - Copy the auto-generated one
   - **⚠️ OR** create strong one like: `CU@LostFound2026!`
5. Click **"Add User"**

**⚠️ IMPORTANT**: Copy your password immediately - you'll need it next!

---

## 🎯 Step 4: Allow Network Access (1 min)

1. **Left sidebar**: Click **"Network Access"**
2. **Click**: **"Add IP Address"** (green button)
3. **Click**: **"Allow Access from Anywhere"** (or paste `0.0.0.0/0`)
4. **Click**: **"Confirm"**

This allows your API to connect from localhost.

---

## 🎯 Step 5: Get Connection String (1 min)

1. **Left sidebar**: Click **"Databases"**
2. **Click**: **"Connect"** button on your cluster
3. **Select**: **"Drivers"** (second option in popup)
4. **Choose**: **"Node.js"** 
5. **Copy** the connection string - looks like:
   ```
   mongodb+srv://cu_lf_user:PASSWORD@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```

---

## 🎯 Step 6: Update .env File (1 min)

**Find** the `.env` file:
```
c:\Users\hp\OneDrive\Documents\cu-lost-found-platform\.env
```

**Replace this line:**
```env
MONGODB_URI=mongodb://localhost:27017/cu-lost-found
```

**With this** (paste your Atlas connection string):
```env
MONGODB_URI=mongodb+srv://cu_lf_user:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/cu-lost-found?retryWrites=true&w=majority
```

**⚠️ IMPORTANT**: 
- Replace `YOUR_PASSWORD` with the password you copied
- Add `/cu-lost-found` before the `?` (if not already there)
- Keep `?retryWrites=true&w=majority` at the end

**Example:**
```env
MONGODB_URI=mongodb+srv://cu_lf_user:CU@LostFound2026!@cluster0.abc123.mongodb.net/cu-lost-found?retryWrites=true&w=majority
```

---

## 🎯 Step 7: Restart API (1 min)

**Stop current API:**
```powershell
Stop-Process -Name node -Force
```

**Start API again:**
```powershell
cd c:\Users\hp\OneDrive\Documents\cu-lost-found-platform\apps\api
npm run dev
```

**Look for this in terminal:**
```
✅ Connected to MongoDB
CU Lost & Found API running on http://localhost:4000
```

🎉 **Done!** MongoDB is now connected!

---

## ✅ Verification Checklist

After restarting API:

1. **Check logs** - should show `Connected to MongoDB`
2. **Test registration** - create test user at http://localhost:4000/api/docs
3. **Check Swagger** - Register user → should persist after restart
4. **Check Atlas** - Go to MongoDB Atlas → Collections tab → see `cu_lost_found` database with data!

---

## 🧪 Test Full Flow

### 1. Register User
```powershell
curl -X POST http://localhost:4000/api/auth/register `
  -H "Content-Type: application/json" `
  -d '{
    "email": "dev@cumail.in",
    "name": "Dev User",
    "phone": "9876543210",
    "password": "SecurePass@123",
    "department": "Computer Science"
  }'
```

**Expected response**: User created with tokens

### 2. Check MongoDB Atlas
- Go to: https://cloud.mongodb.com/
- Navigate to: **"Databases"** → Your cluster → **"Collections"**
- You should see `cu-lost-found` database with users!

---

## ❓ Troubleshooting

### "Connection timeout"
- **Check**: Network Access set to "0.0.0.0/0" in MongoDB Atlas
- **Check**: MONGODB_URI is correct in .env
- **Check**: Password doesn't have special characters that need escaping

### "Authentication failed"  
- **Check**: Username and password in MONGODB_URI are correct
- **Check**: You replaced `YOUR_PASSWORD` with actual password
- **Check**: No typos in email or password

### "Connection refused"
- **Check**: Cluster is deployed (green checkmark in Atlas)
- **Check**: Not connecting to localhost:27017 (remove `mongodb://localhost...` line)

---

## 📊 What You Get

Once MongoDB is connected:
- ✅ User accounts persist in database
- ✅ Items (lost/found) save permanently
- ✅ Messages stored in conversations
- ✅ Full data continuity across app restarts
- ✅ Ready for Phase 2 integration!

---

## 🎉 Next Steps

Once MongoDB Atlas is connected:

1. **Test all API endpoints** at http://localhost:4000/api/docs  
2. **Create test users** to populate database
3. **Start Phase 2**: Remove mock data from web frontend
4. **Integrate forms**: Connect Report form to real API
5. **Real-time features**: Enable messaging and notifications

---

## 💾 Your Connection String (Save It!)

```
mongodb+srv://cu_lf_user:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/cu-lost-found?retryWrites=true&w=majority
```

**Keep this safe** - represents your database access!

---

**Questions?** Check MongoDB Atlas documentation: https://docs.mongodb.com/atlas/

**Time to complete**: 10 minutes from now! ⏱️
