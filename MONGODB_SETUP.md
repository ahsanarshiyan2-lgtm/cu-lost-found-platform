# MongoDB Setup Guide - CU Lost & Found Platform

## ⚡ Quick Start (Recommended): MongoDB Atlas (Cloud)

### Step 1: Create Free MongoDB Atlas Account
1. Go to https://www.mongodb.com/cloud/atlas
2. Click "Sign Up" 
3. Create account with email
4. Verify email

### Step 2: Create a Free Cluster
1. After login, click "Build a Database"
2. Choose **M0 (Free tier)**
3. Select region **AWS - Singapore** (or nearest to India)
4. Click "Create"

### Step 3: Get Connection String
1. Go to "Databases" section
2. Click "Connect" on your cluster
3. Select "Connect your application"
4. Choose **Node.js** 3.x
5. Copy the connection string (looks like: `mongodb+srv://...`)

### Step 4: Set Username & Password
1. Go to "Database Access"
2. Click "Add New Database User"
3. Create username: `cu_lf_user`
4. Create password: Copy the generated one (or create a strong one)
5. Click "Add User"

### Step 5: Update .env File
Replace `MONGODB_URI` in `.env`:

```env
MONGODB_URI=mongodb+srv://cu_lf_user:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/cu-lost-found?retryWrites=true&w=majority
```

**Replace:**
- `YOUR_PASSWORD` with the password you set
- `cluster0.xxxxx` with your actual cluster name
- Keep `?retryWrites=true&w=majority`

### Step 6: Test Connection
```bash
# Restart API server
cd apps/api
powershell -Command "Stop-Process -Name node -Force -ErrorAction SilentlyContinue"
npm run dev
```

**Expected output:** No error messages about MongoDB connection

---

## 🖥️ Local MongoDB Setup (Alternative)

### Windows - Using MongoDB Installer

**Step 1: Download**
- Go to https://www.mongodb.com/try/download/community
- Download **Community Server** (Windows 64-bit)

**Step 2: Install**
- Run `.msi` installer
- Accept all defaults
- **IMPORTANT**: Uncheck "Run MongoDB as a service" (optional, makes testing easier)
- Click "Install"

**Step 3: Start MongoDB**
Open PowerShell and run:
```powershell
# If installed via installer (default path)
& "C:\Program Files\MongoDB\Server\7.0\bin\mongod.exe"

# If path is different, find mongod.exe
Get-ChildItem -Path "C:\" -Filter "mongod.exe" -Recurse -ErrorAction SilentlyContinue
```

**Step 4: Keep Terminal Open**
Let MongoDB run in the background. You should see:
```
...
[initandlisten] ...
[initandlisten] waiting for connections on port 27017
```

**Step 5: Test Connection**
Open another PowerShell and run:
```powershell
mongosh --eval "db.version()"
```

Expected output: `"7.0.x"` (your MongoDB version)

**Step 6: Update .env**
```env
MONGODB_URI=mongodb://localhost:27017/cu-lost-found
```

### Windows - Using Chocolatey

```powershell
# Install Chocolatey first if needed
powershell -ExecutionPolicy Bypass -Command "iex ((New-Object System.Net.WebClient).DownloadString('https://chocolatey.org/install.ps1'))"

# Install MongoDB
choco install mongodb

# Start MongoDB service
mongosh --eval "db.version()"
```

### macOS - Using Homebrew

```bash
# Install Homebrew if needed
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"

# Install MongoDB
brew tap mongodb/brew
brew install mongodb-community

# Start MongoDB
brew services start mongodb-community

# Stop MongoDB
brew services stop mongodb-community

# Test connection
mongosh --eval "db.version()"
```

### Linux - Using Package Manager

**Ubuntu/Debian:**
```bash
sudo apt-get update
sudo apt-get install -y mongodb
sudo systemctl start mongodb
sudo systemctl status mongodb
```

**Fedora/RHEL:**
```bash
sudo dnf install -y mongodb
sudo systemctl start mongod
sudo systemctl status mongod
```

---

## 🐳 Docker Setup (If Available)

If you have Docker installed, run this single command:

```powershell
docker run -d -p 27017:27017 --name cu-lf-mongo mongo:7
```

Check if running:
```powershell
docker ps
```

Update `.env`:
```env
MONGODB_URI=mongodb://localhost:27017/cu-lost-found
```

---

## ✅ Verification Checklist

After setup, verify everything works:

```bash
# 1. Test MongoDB connection locally
mongosh --eval "db.version()"

# 2. Update .env file
# Edit .env and set MONGODB_URI

# 3. Kill old API process and restart
cd apps/api
powershell -Command "Stop-Process -Name node -Force -ErrorAction SilentlyContinue"
npm run dev

# 4. Check for successful connection in terminal
# Should show: Connected to MongoDB

# 5. Test with API health endpoint
curl http://localhost:4000/health

# 6. Register a test account
curl -X POST http://localhost:4000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@cumail.in",
    "password": "TestPass123",
    "name": "Test User",
    "phone": "9876543210",
    "department": "Computer Science",
    "role": "student"
  }'
```

**Expected response:**
```json
{
  "success": true,
  "data": {
    "accessToken": "...",
    "refreshToken": "...",
    "user": {
      "id": "...",
      "email": "test@cumail.in",
      "name": "Test User",
      ...
    }
  }
}
```

---

## 🧪 Test the Full Flow

### 1. Register
```bash
curl -X POST http://localhost:4000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@cumail.in",
    "password": "SecurePass123",
    "name": "John Doe",
    "phone": "9876543210",
    "department": "Electronics",
    "role": "student"
  }'
```

Save the `accessToken` from response and use below.

### 2. Create a Lost Item Report
```bash
curl -X POST http://localhost:4000/api/items \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer ACCESS_TOKEN" \
  -d '{
    "itemName": "Blue Backpack",
    "type": "lost",
    "category": "accessories",
    "description": "Decathlon blue backpack with laptop sleeve",
    "date": "2025-03-28",
    "location": {
      "latitude": 30.7331,
      "longitude": 76.7794,
      "address": "CU Main Gate"
    }
  }'
```

### 3. Get All Items
```bash
curl http://localhost:4000/api/items
```

### 4. View Swagger Documentation
Open browser: http://localhost:4000/api/docs

---

## 🔍 MongoDB Tools

### Command Line Access
```bash
# Connect to local MongoDB
mongosh

# Connect to Atlas
mongosh "mongodb+srv://user:password@cluster.mongodb.net/cu-lost-found"

# Inside mongosh shell:
show databases          # List all databases
show collections        # List collections in current database
db.users.find()         # See all users
db.itemreports.find()   # See all item reports
db.users.find({email: "test@cumail.in"})  # Find specific user
db.itemreports.deleteMany({})  # Delete all reports (for testing)
```

### MongoDB Compass (GUI Tool)
1. Download from: https://www.mongodb.com/products/tools/compass
2. Install and open
3. Connect with your connection string
4. Browse collections visually

### VS Code Extension
1. Install "MongoDB for VS Code" extension
2. Add connection string in extension settings
3. Browse database directly from VS Code

---

## 🚀 Next Steps

Once MongoDB is running and connected:

1. **Verify API is working:**
   ```bash
   curl http://localhost:4000/health
   ```

2. **Check Swagger Documentation:**
   Open http://localhost:4000/api/docs in browser

3. **Test Image Upload Configuration:**
   ```bash
   curl http://localhost:4000/api/uploads/config
   ```

4. **Now proceed to Phase 2**: Frontend integration

---

## 🆘 Troubleshooting

### "Cannot connect to MongoDB"
- Verify MongoDB is running (`mongosh --version` or `mongosh --eval "db.version()"`)
- Check `.env` file has correct `MONGODB_URI`
- Restart API server after updating `.env`
- If using Atlas, check password doesn't have special characters (URL-encode if needed)

### "Permission denied" when starting MongoDB
- On Windows: Run PowerShell as Administrator
- On Mac/Linux: Use `sudo` prefix if needed

### "Address already in use"
- MongoDB running on port 27017 already
- Check: `netstat -ano | findstr :27017` (Windows)
- Kill process: `Stop-Process -Id <PID> -Force` (Windows)

### "Connection refused"
- Ensure MongoDB service is running
- For Atlas: Check network access (Security → Network Access)
- Add your IP to Atlas whitelist: Usually `0.0.0.0/0` for development

### Atlas Connection String Issues
- Make sure password is **URL-encoded** if it has special characters
- Example: `P@ssw0rd!` becomes `P%40ssw0rd%21`
- Check username and password are correct
- Ensure database name is correct

---

## 📊 Sample Data

After MongoDB is setup, seed sample data:

```bash
# Using the seed file
npm run seed
# (If seed script is configured in package.json)

# Or manually insert:
mongosh
> use cu-lost-found
> db.users.insertOne({name: "John", email: "john@cumail.in"})
```

---

**Once MongoDB is connected, you're ready for Phase 2: Frontend Integration!** 🎉

