# 🎯 Developer Quick Reference

## 🚀 Commands to Know

```bash
# Start all services
npm run dev:api                    # API on port 4000
npm run dev:web                    # Web on port 3000  
npm run dev:mobile                 # Mobile with Expo

# Type checking
npm run typecheck                  # Check all TypeScript

# Linting
npm run lint                       # Lint all code

# Build for production
npm run build:api                  # Build backend
npm run build:web                  # Build website
```

---

## 📁 Where to Make Changes

### Adding a New Item Property
1. Update schema: `apps/api/src/models/ItemReport.ts`
2. Update types: `packages/shared/src/types.ts`
3. Add to form: `apps/web/components/report-form.tsx`
4. Add mobile form: `apps/mobile/app/(tabs)/report.tsx`

### Adding a New API Endpoint
1. Create route: `apps/api/src/routes/[feature].routes.ts`
2. Add to index: `apps/api/src/routes/index.ts`
3. Call from web: `apps/web/lib/api.ts`
4. Call from mobile: `apps/mobile/lib/api.ts`

### Adding a New Screen
#### Web:
```tsx
// apps/web/app/(app)/[route]/page.tsx
export default function Page() {
  return <div>Screen content</div>;
}
```

#### Mobile:
```tsx
// apps/mobile/app/(tabs)/[screen].tsx
import { View } from 'react-native';
export default function Screen() {
  return <View></View>;
}
```

---

## 🔑 Key Files

| Purpose | Path |
|---------|------|
| API Config | `apps/api/src/config/env.ts` |
| API Routes | `apps/api/src/routes/` |
| Database Models | `apps/api/src/models/` |
| Shared Types | `packages/shared/src/types.ts` |
| Web Components | `apps/web/components/` |
| Web Pages | `apps/web/app/` |
| Mobile Screens | `apps/mobile/app/` |
| API Client | `apps/web/lib/api.ts` |
| Auth Status | `apps/web/lib/session.ts` |

---

## 🧪 Testing API Endpoints

### With cURL
```bash
# Test rate limiting (make 6 rapid login attempts)
for i in {1..6}; do
  curl -X POST http://localhost:4000/api/auth/login \
    -H "Content-Type: application/json" \
    -d '{"identity":"test@cumail.in","password":"test123"}'
done
```

### With Postman
1. Download Postman: https://www.postman.com/downloads
2. Create new request
3. Set URL: `http://localhost:4000/api/auth/login`
4. Set method: `POST`
5. Add JSON body with credentials
6. Send

### With Thunder Client (VS Code)
1. Install extension in VS Code
2. File → New Request
3. Paste endpoint URL
4. Configure method and body
5. Send

---

## 💾 Database Access

### View MongoDB Data (Local)
```bash
# Using mongosh
mongosh mongodb://localhost:27017/cu-lost-found

# Inside mongosh:
show collections
db.users.find()
db.itemreports.find()
db.matches.find()
```

### View MongoDB Data (Atlas)
```bash
# Connect string:
mongosh "mongodb+srv://user:pass@cluster.mongodb.net/cu-lost-found"
```

---

## 🎨 Styling

### Web Styling
- **Framework**: Pure CSS (no libraries for now)
- **File**: `apps/web/app/globals.css`
- **System**: 
  - Colors: Teal (#0F766E), Orange (#F97316)
  - Fonts: Avenir Next (display), Manrope (body)
  - Responsive: Mobile-first CSS Grid

### Mobile Styling  
- **Framework**: React Native
- **No CSS** - use StyleSheet API

---

## 🔄 Common Workflows

### Creating a Feature

1. **Backend**:
```typescript
// 1. Add model field in apps/api/src/models/[Model].ts
// 2. Add API endpoint
// 3. Add business logic in services/
// 4. Test with cURL/Postman
```

2. **Frontend**:
```typescript
// 1. Add to types: packages/shared/src/types.ts
// 2. Add UI component: apps/web/components
// 3. Call API in useEffect
// 4. Handle loading/error states
// 5. Test in browser
```

### Deploying Changes

1. **Test locally** - Run all services
2. **Build** - `npm run build:web` and `npm run build:api`
3. **Check errors** - `npm run typecheck`
4. **Deploy** - Push to GitHub/hosting

---

## 🐛 Debugging

### API Issues
```bash
# Check logs in terminal running: npm run dev:api
# Enable more verbose logging in middleware/error-handler.ts
# Use browser Network tab to see requests
```

### Frontend Issues
```bash
# Open browser DevTools (F12)
# Console tab - see JS errors
# Network tab - see API calls
# Application tab - see localStorage (session)
```

### Mobile Issues
```bash
# Check Expo terminal for errors
# Use React Native Debugger: https://github.com/jhen0409/react-native-debugger
# View device logs in terminal
```

---

## 📦 Adding Dependencies

### Backend
```bash
cd apps/api
npm install package-name
```

### Web
```bash
cd apps/web
npm install package-name
```

### Mobile
```bash
cd apps/mobile
npm install package-name
```

### All (shared package)
```bash
cd packages/shared
npm install package-name
```

---

## 🔐 Security Checklist

Before deploying, verify:
- ✅ JWT secrets changed from dev defaults
- ✅ CORS origin set to production domain
- ✅ MONGODB_URI points to production database
- ✅ No console.log() statements with sensitive data
- ✅ Rate limiting enabled
- ✅ HTTPS configured
- ✅ Environment variables in production
- ✅ Error messages don't expose internal paths

---

## 📚 Resources

| Topic | Link |
|-------|------|
| Express Docs | https://expressjs.com |
| Next.js Docs | https://nextjs.org/docs |
| React Native | https://reactnative.dev |
| MongoDB | https://docs.mongodb.com |
| Socket.IO | https://socket.io/docs |
| TypeScript | https://www.typescriptlang.org/docs |

---

## 🆘 Getting Help

### Check Documentation
1. [SETUP.md](./SETUP.md) - Initial setup
2. [CURRENT_STATUS.md](./CURRENT_STATUS.md) - What's working
3. [PHASE1_SUMMARY.md](./PHASE1_SUMMARY.md) - Security fixes

### API Documentation
- Swagger: `/api/docs` (in progress)
- OpenAPI: `docs/api/openapi.yaml`

### Code Comments
Search for `TODO:` in codebase to find incomplete features

---

## ✨ Pro Tips

1. **Use `.env.local`** for local overrides
2. **Commit `.env.example`** with empty values
3. **Use Prettier** for code formatting
4. **Use ESLint** to catch bugs early
5. **Write tests** before implementing features
6. **Use TypeScript strictly** - catches errors early
7. **Keep components small** - easier to test and maintain
8. **Document complexity** - add comments for non-obvious code

---

## 🎯 Next Phase Tasks

- [ ] Set up MongoDB (Atlas or Local)
- [ ] Test all API endpoints with Postman
- [ ] Remove mock data from web components
- [ ] Implement real API calls in forms
- [ ] Add error boundaries
- [ ] Complete mobile screens
- [ ] Add image upload UI
- [ ] Implement map integration

Let's build something amazing! 🚀

