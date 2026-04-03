# 🚀 CU Lost & Found Platform - Setup & Getting Started

## Current Status

✅ **Backend API**: Running on `http://localhost:4000` (waiting for MongoDB)  
✅ **Web Frontend**: Running on `http://localhost:3000`  
⏳ **Mobile App**: Ready for development  
❌ **Database**: MongoDB needs to be configured

---

## 🔧 Quick Setup - Choose Your MongoDB Option

### Option 1: MongoDB Atlas (Recommended for Quick Start) ☁️

**Fastest way to get running:**

1. **Create a free account**: https://www.mongodb.com/cloud/atlas
2. **Create a free cluster** and get your connection string
3. **Update `.env` file** in project root:
   ```
   MONGODB_URI=mongodb+srv://USERNAME:PASSWORD@cluster.mongodb.net/cu-lost-found?retryWrites=true&w=majority
   ```
4. **Restart the API server**:
   ```bash
   # Kill the current API process and restart
   cd apps/api
   npm run dev
   ```

---

### Option 2: Local MongoDB Installation 🖥️

#### Windows - Using MongoDB Community Installer

1. **Download**: https://www.mongodb.com/try/download/community
2. **Run installer** and follow the setup wizard
3. **MongoDB will start automatically** on `localhost:27017`
4. **Verify installation**:
   ```powershell
   mongosh --eval "db.version()"
   ```
5. **Restart the API server**:
   ```bash
   cd apps/api
   npm run dev
   ```

#### Windows - Using Chocolately

```powershell
choco install mongodb
```

#### macOS - Using Homebrew

```bash
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

#### Linux - Using Package Manager

```bash
sudo apt-get install mongodb
sudo systemctl start mongodb
```

---

### Option 3: Docker (If Available) 🐳

```bash
# Start MongoDB container
docker run -d -p 27017:27017 --name cu-lf-mongo mongo:7

# Or use Docker Compose
docker-compose up -d mongo

# Restart the API
cd apps/api
npm run dev
```

---

## 📱 What's Currently Working

| Feature | Status | Access |
|---------|--------|--------|
| **Home Page** | ✅ Live | http://localhost:3000 |
| **Authentication UI** | ✅ Live | Click "Login" on navbar |
| **Report Form UI** | ✅ Live | Dashboard > Report Lost/Found |
| **Admin Dashboard** | ✅ Live | `/admin` (needs login) |
| **API Endpoints** | ✅ Ready | http://localhost:4000/api |

### Try These Actions:

1. **Visit Home Page** → http://localhost:3000
2. **Login/Register** → http://localhost:3000/auth
3. **Report an Item** → Dashboard > Report Lost *(needs DB)*
4. **API Health Check** → http://localhost:4000/health
5. **Admin Dashboard** → http://localhost:3000/admin *(needs login)*

---

## 🛠️ Development Setup

### Install All Node Dependencies

```bash
# Root workspace
npm install

# Or individual apps
cd apps/api && npm install
cd apps/web && npm install
cd apps/mobile && npm install
```

### Start Individual Services

```bash
# Terminal 1: Backend API (port 4000)
cd apps/api && npm run dev

# Terminal 2: Web Frontend (port 3000)
cd apps/web && npm run dev

# Terminal 3: Mobile App (requires Expo Go on phone)
cd apps/mobile && npm start
```

---

## 📊 Architecture Overview

```
┌─────────────────────────────────────────────────┐
│          CU Lost & Found Platform               │
├─────────────────────────────────────────────────┤
│                                                 │
│  ┌──────────────┐  ┌──────────────┐            │
│  │  Web App     │  │  Mobile App  │            │
│  │  Next.js     │  │  React Native│            │
│  │  Port 3000   │  │  Expo        │            │
│  └──────────────┘  └──────────────┘            │
│         │                 │                    │
│         └────────┬────────┘                    │
│                  │                             │
│         ┌────────▼────────┐                   │
│         │  Node.js API    │                   │
│         │  Express.js     │                   │
│         │  Port 4000      │                   │
│         └────────┬────────┘                   │
│                  │                             │
│         ┌────────▼────────┐                   │
│         │    MongoDB      │                   │
│         │    Port 27017   │                   │
│         └─────────────────┘                   │
│                                                 │
└─────────────────────────────────────────────────┘
```

---

## 🔐 Security Enhancements (Phase 1 - COMPLETED)

✅ **Fixed Critical Issues:**
- Rate limiting on auth endpoints (prevents brute force)
- Socket.IO JWT authentication (prevents unauthorized access)
- Secure CORS configuration (no wildcard allow)
- Logout endpoint with token revocation
- Pagination on admin endpoints

---

## 🗂️ Project Structure

```
cu-lost-found-platform/
├── apps/
│   ├── api/                    # Node.js/Express backend
│   │   ├── src/
│   │   │   ├── routes/        # API endpoints
│   │   │   ├── models/        # MongoDB schemas
│   │   │   ├── services/      # Business logic
│   │   │   ├── middleware/    # Auth, validation, rate limiting
│   │   │   ├── lib/           # Utilities (JWT, errors)
│   │   │   └── config/        # Environment config
│   │   └── package.json
│   ├── web/                    # Next.js frontend
│   │   ├── app/               # Pages and layouts  
│   │   ├── components/        # Reusable UI components
│   │   ├── lib/               # API client, session management
│   │   └── package.json
│   └── mobile/                 # React Native/Expo
│       ├── app/               # Screens and navigation
│       ├── components/        # Mobile UI components
│       ├── lib/               # Mobile utilities
│       └── package.json
├── packages/
│   └── shared/                 # Shared types, constants
│       └── src/
│           ├── types.ts       # TypeScript interfaces
│           ├── constants.ts   # Shared constants
│           └── mock.ts        # Mock data for development
├── docs/                       # Documentation
├── infra/                      # Deployment configs
├── docker-compose.yml          # Docker Compose setup
├── .env                        # Environment variables (create this)
└── package.json                # Workspace config
```

---

## 🚦 API Endpoints (Ready to Use)

### Authentication
- `POST /api/auth/register` - Create account
- `POST /api/auth/login` - Login
- `POST /api/auth/otp/request` - Request OTP
- `POST /api/auth/otp/verify` - Verify OTP
- `POST /api/auth/logout` - Logout single session
- `POST /api/auth/logout-all` - Logout all devices
- `POST /api/auth/refresh` - Refresh access token
- `GET /api/auth/me` - Get current user

### Items
- `GET /api/items` - List reports (with filters)
- `POST /api/items` - Report lost/found item
- `GET /api/items/:id` - Get report details
- `PATCH /api/items/:id/status` - Update status
- `POST /api/items/ai/suggest` - AI suggestions

### Search
- `GET /api/search/natural?q=...` - Natural language search
- `GET /api/search/matches/:reportId` - Find matches

### Chat
- `GET /api/chat/conversations` - List conversations
- `POST /api/chat/conversations` - Start conversation
- `GET /api/chat/conversations/:id/messages` - Get messages
- `POST /api/chat/conversations/:id/messages` - Send message

### Admin
- `GET /api/admin/dashboard` - Dashboard statistics
- `GET /api/admin/reports/pending` - Pending reports
- `GET /api/admin/claims` - All claims
- `GET /api/admin/activity` - Recent activity

---

## 📞 Testing the System

### 1. Test Health Endpoint
```bash
curl http://localhost:4000/health
```

**Expected Response:**
```json
{
  "success": true,
  "service": "cu-lost-found-api",
  "timestamp": "2025-03-29T10:30:00.000Z"
}
```

### 2. Test Registration (in `apps/web`, click Login)
Credentials will be validated:
- Email must be `@cumail.in` or `@chandigarhuniversity.ac.in`
- Phone must be 10 digits
- Password must be 8+ characters

### 3. Check API Rate Limiting
The auth endpoints have rate limiting:
- Login: 5 attempts per 15 minutes
- OTP Request: 3 per hour
- OTP Verify: 5 per 15 minutes

---

## 🐛 Next Priority Tasks

### Phase 2: Frontend Integration (In Progress)
- [ ] Remove mock data from web/mobile components
- [ ] Implement real API calls
- [ ] Add error boundaries and loading states
- [ ] Complete mobile forms

### Phase 3: Missing Features
- [ ] Profile management
- [ ] Image upload and gallery
- [ ] Map integration
- [ ] Push notifications

### Phase 4: Production Ready
- [ ] Comprehensive testing
- [ ] API documentation (Swagger)
- [ ] CI/CD pipeline
- [ ] Deployment guide

---

## 📚 Additional Resources

- **Express.js Docs**: https://expressjs.com
- **Next.js Docs**: https://nextjs.org
- **MongoDB Docs**: https://docs.mongodb.com
- **Socket.IO Docs**: https://socket.io/docs
- **Expo Docs**: https://docs.expo.dev

---

## ⚙️ Environment Variables (.env)

Required for production:
```
# Database
MONGODB_URI=mongodb+srv://...

# JWT (change these!)
JWT_ACCESS_SECRET=your-secret-key
JWT_REFRESH_SECRET=your-secret-key

# Optional: AI Features
OPENAI_API_KEY=your-openai-key

# Optional: Image Upload
CLOUDINARY_CLOUD_NAME=...
CLOUDINARY_API_KEY=...

# Optional: SMS OTP
TWILIO_ACCOUNT_SID=...
TWILIO_AUTH_TOKEN=...
```

---

## 🎯 Getting Started Checklist

- [ ] Choose MongoDB option above (Atlas recommended)
- [ ] Update `.env` with MongoDB connection string
- [ ] Restart API server: `npm run dev` in `apps/api`
- [ ] Visit http://localhost:3000 in browser
- [ ] Try registering with a CU email
- [ ] Report your first lost item
- [ ] Check admin dashboard at /admin

**Congratulations! Your platform is now running! 🎉**

