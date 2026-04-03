# MongoDB Atlas Setup - Quick Reference

## Status
✅ Backend configured with MongoDB Atlas connection string template  
✅ API running and ready to connect to your Atlas cluster  
✅ Next: Update connection credentials

## Your Current Connection String (in `apps/api/.env`)
```
mongodb+srv://devuser:devpass123@cluster0.mongodb.net/cu-lost-found?retryWrites=true&w=majority
```

## To Get a Real, Working Connection

### Step 1: Create Free Atlas Account
1. Go to https://cloud.mongodb.com
2. Sign up with email / create account
3. Create a new Project (e.g., "cu-lost-found")

### Step 2: Create Free Cluster
1. Click "Build a Cluster"
2. Choose **Free Tier** (M0)
3. Select region closest to you (e.g., us-east-1)
4. Click "Create Cluster" (takes ~3-5 min)

### Step 3: Add Network Access
1. Go to **Network Access** tab
2. Click "Add IP Address"
3. Choose:
   - **For dev/testing**: Add your IP (find it at https://www.whatismyipaddress.com)
   - **For quick setup**: Add `0.0.0.0/0` (allows all IPs - not for production!)

### Step 4: Create Database User
1. Go to **Database Access** tab
2. Click "Add New Database User"
3. Choose **Password** authentication
4. Enter username (e.g., `culostfound_dev`)
5. Enter password (strong, with special chars)
6. Leave role as **Read and write to any database**
7. Click "Create User"
8. **Save the username and password** - you'll need them next

### Step 5: Get Connection String
1. Go to **Clusters** → **Connect**
2. Choose "Connect your application"
3. Select **Node.js** driver
4. Copy the connection string shown

### Step 6: Update `.env`
Replace the values in `apps/api/.env`:
```
MONGODB_URI=mongodb+srv://YOUR_USERNAME:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/cu-lost-found?retryWrites=true&w=majority
```

Example (DO NOT use publicly):
```
MONGODB_URI=mongodb+srv://culostfound_dev:MySecureP@ssw0rd123!@cluster0.abc123xyz.mongodb.net/cu-lost-found?retryWrites=true&w=majority
```

### Step 7: Restart Backend
From repo root:
```powershell
# Kill old process
$p=(Get-NetTCPConnection -LocalPort 4000 -ErrorAction SilentlyContinue).OwningProcess
if($p){ Stop-Process -Id $p -Force }

# Start API with new connection
cd apps\api
npm run dev
```

### Step 8: Verify Connection
Check API logs for:
- ✅ "Connected to MongoDB" or similar
- ❌ No "ECONNREFUSED" errors

Test endpoint:
```
curl -X GET http://localhost:4000/api/docs
```

## Troubleshooting

| Issue | Solution |
|-------|----------|
| Connection timeout | Check Network Access IP whitelist includes your IP |
| Authentication failed | Verify username/password match the user you created |
| URL decode errors | Special chars in password need URL encoding (e.g., `@` → `%40`) |
| Database not created | Atlas creates DB on first write; it won't appear until you insert data |

## Security Notes
- Never commit real credentials to git
- Use `.env` (in `.gitignore`) for development
- For production, use environment variables set on the server
- Rotate credentials regularly

## Next Steps
✅ Frontend is wired to call real API endpoints  
✅ API is running and ready for data  
→ Test registration and report submission end-to-end  
→ Verify data persists in MongoDB Atlas  
→ (Optional) Configure Cloudinary for image uploads

---
**Created**: March 30, 2026  
**Status**: Ready to connect with real Atlas credentials
