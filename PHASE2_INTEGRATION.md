# Phase 2: Frontend Integration - Remove Mock Data & Connect to APIs

## 📋 Overview

This phase transforms the UI from static mockups into functional components that communicate with the backend API. Current state:
- ✅ UI/UX complete
- ❌ No real data fetching
- ❌ Forms don't persist data
- ❌ No loading/error states

## 🎯 Tasks to Complete

### Task 1: Web App - Remove Mock Data from Dashboard

**File**: `apps/web/components/report-card.tsx`

**Current State** (Mock):
```typescript
const mockReports = [
  { id: "1", itemName: "Blue Backpack", ... }
]
```

**What to Do**:
1. Remove hardcoded mock arrays
2. Accept `reports` as prop from parent
3. Add TypeScript types from `@cu-lf/shared`

**After Change**:
```typescript
import { ItemReport } from "@cu-lf/shared";

interface Props {
  reports: ItemReport[];
  loading?: boolean;
  onViewDetails?: (id: string) => void;
}

export function ReportCard({ reports, loading, onViewDetails }: Props) {
  if (loading) return <div>Loading...</div>;
  if (!reports.length) return <div>No reports found</div>;

  return reports.map(report => (
    <div key={report.id}>
      <h3>{report.itemName}</h3>
      <p>{report.description}</p>
      <button onClick={() => onViewDetails?.(report.id)}>View Details</button>
    </div>
  ));
}
```

---

### Task 2: Web App - Dashboard Data Fetching

**File**: `apps/web/app/(app)/dashboard/page.tsx`

**Current State**:
```typescript
export default function Dashboard() {
  const reports = mockReports; // Hardcoded
  return <ReportCard reports={reports} />;
}
```

**What to Do**:
1. Add `useEffect` hook
2. Call API to fetch real items
3. Handle loading and error states
4. Use session to get auth token

**After Change**:
```typescript
"use client";

import { useEffect, useState } from "react";
import { useSession } from "@/lib/session";
import { ReportCard } from "@/components/report-card";
import { ItemReport } from "@cu-lf/shared";

export default function Dashboard() {
  const session = useSession();
  const [items, setItems] = useState<ItemReport[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchItems = async () => {
      try {
        const response = await fetch("/api/items", {
          headers: {
            Authorization: `Bearer ${session?.accessToken}`
          }
        });

        if (!response.ok) throw new Error("Failed to fetch items");

        const data = await response.json();
        setItems(data.data || []);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Error fetching items");
      } finally {
        setLoading(false);
      }
    };

    if (session?.accessToken) {
      fetchItems();
    }
  }, [session?.accessToken]);

  if (!session) return <div>Please log in first</div>;
  if (error) return <div className="error">{error}</div>;

  return (
    <div>
      <h1>Dashboard</h1>
      <ReportCard reports={items} loading={loading} />
    </div>
  );
}
```

---

### Task 3: Web App - Report Form Integration

**File**: `apps/web/components/report-form.tsx`

**Current State**:
```typescript
const handleSubmit = (data) => {
  console.log(data); // Just logs, doesn't send
};
```

**What to Do**:
1. Send form data to API
2. Show loading state during submission
3. Show success/error feedback
4. Reset form on success

**After Change**:
```typescript
"use client";

import { useState } from "react";
import { useSession } from "@/lib/session";
import { ItemReport } from "@cu-lf/shared";

export function ReportForm() {
  const session = useSession();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    itemName: "",
    type: "lost" as const,
    category: "",
    description: "",
    date: "",
    location: { address: "", latitude: 0, longitude: 0 }
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!session?.accessToken) return;

    setLoading(true);
    try {
      const response = await fetch("/api/items", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${session.accessToken}`
        },
        body: JSON.stringify(formData)
      });

      if (!response.ok) throw new Error("Failed to create report");

      const result = await response.json();
      console.log("Report created:", result.data);

      // Reset form
      setFormData({
        itemName: "",
        type: "lost",
        category: "",
        description: "",
        date: "",
        location: { address: "", latitude: 0, longitude: 0 }
      });

      // Show success message
      alert("Report created successfully!");
    } catch (error) {
      console.error("Error:", error);
      alert("Failed to create report");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Item name"
        value={formData.itemName}
        onChange={(e) => setFormData({ ...formData, itemName: e.target.value })}
        required
      />
      <textarea
        placeholder="Description"
        value={formData.description}
        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
        required
      />
      <button type="submit" disabled={loading}>
        {loading ? "Submitting..." : "Report Item"}
      </button>
    </form>
  );
}
```

---

### Task 4: Web App - Image Upload Integration

**File**: `apps/web/components/report-form.tsx`

**What to Do**:
1. Add file input to form
2. Upload to Cloudinary using API
3. Store image URLs in form data
4. Show upload progress

**After Change**:
```typescript
const handleImageUpload = async (files: FileList) => {
  if (!files.length || !session?.accessToken) return;

  const formDataWithFiles = new FormData();
  for (let i = 0; i < files.length; i++) {
    formDataWithFiles.append("files", files[i]);
  }

  try {
    const response = await fetch("/api/uploads/multiple", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${session.accessToken}`
      },
      body: formDataWithFiles
    });

    const result = await response.json();
    const imageUrls = result.data.uploaded.map((u: any) => u.url);

    setFormData({
      ...formData,
      images: imageUrls
    });
  } catch (error) {
    alert("Image upload failed");
  }
};

// In form JSX:
<input
  type="file"
  multiple
  accept="image/*"
  onChange={(e) => e.target.files && handleImageUpload(e.target.files)}
/>
```

---

### Task 5: Web App - Authentication Session Persistence

**File**: `apps/web/lib/session.ts`

**What to Do**:
1. Load session from localStorage on app start
2. Keep session in sync across tabs
3. Auto-refresh expired tokens

**After Change**:
```typescript
import { useEffect, useState } from "react";

export interface AuthSession {
  user: {
    id: string;
    email: string;
    name: string;
    role: "student" | "faculty" | "admin";
  };
  accessToken: string;
  refreshToken: string;
}

export function useSession() {
  const [session, setSession] = useState<AuthSession | null>(null);

  useEffect(() => {
    // Load from localStorage
    const stored = localStorage.getItem("session");
    if (stored) {
      try {
        setSession(JSON.parse(stored));
      } catch {
        localStorage.removeItem("session");
      }
    }
  }, []);

  const saveSession = (newSession: AuthSession | null) => {
    if (newSession) {
      localStorage.setItem("session", JSON.stringify(newSession));
    } else {
      localStorage.removeItem("session");
    }
    setSession(newSession);
  };

  return { session, saveSession };
}
```

---

### Task 6: Web App - API Client Wrapper

**File**: `apps/web/lib/api.ts`

**What to Do**:
1. Create reusable API client with auth headers
2. Handle token refresh on 401 errors
3. Centralize error handling

**After Change**:
```typescript
export class ApiClient {
  private baseUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000/api";
  private session: AuthSession | null = null;

  setSession(session: AuthSession | null) {
    this.session = session;
  }

  private async request<T>(
    endpoint: string,
    options?: RequestInit
  ): Promise<T> {
    const url = `${this.baseUrl}${endpoint}`;
    const headers: Record<string, string> = {
      "Content-Type": "application/json",
      ...(options?.headers as Record<string, string>)
    };

    if (this.session?.accessToken) {
      headers["Authorization"] = `Bearer ${this.session.accessToken}`;
    }

    const response = await fetch(url, {
      ...options,
      headers
    });

    if (!response.ok) {
      if (response.status === 401) {
        // Handle token refresh
        throw new Error("Unauthorized");
      }
      throw new Error(`API Error: ${response.status}`);
    }

    const data = await response.json();
    return data.data;
  }

  async getItems(filters?: Record<string, any>) {
    const query = new URLSearchParams(filters);
    return this.request(`/items?${query}`);
  }

  async createItem(data: Partial<ItemReport>) {
    return this.request("/items", {
      method: "POST",
      body: JSON.stringify(data)
    });
  }

  async uploadFiles(files: FileList) {
    const formData = new FormData();
    for (let i = 0; i < files.length; i++) {
      formData.append("files", files[i]);
    }

    return this.request("/uploads/multiple", {
      method: "POST",
      headers: {}, // Let browser set multipart boundary
      body: formData
    });
  }
}

export const apiClient = new ApiClient();
```

---

## 📱 **Mobile App Integration**

### Task 7: Mobile - Dashboard Screen

**File**: `apps/mobile/app/(tabs)/dashboard.tsx`

**What to Do**:
1. Replace mock data with API calls
2. Add loading skeleton
3. Add error toast
4. Pull-to-refresh

---

### Task 8: Mobile - Report Form Screen

**File**: `apps/mobile/app/(tabs)/report.tsx`

**What to Do**:
1. Implement complete form UI
2. Add image picker from camera/gallery
3. Add location picker
4. Submit to API

---

### Task 9: Mobile - Messages Screen

**File**: `apps/mobile/app/(tabs)/messages.tsx`

**What to Do**:
1. Connect to Socket.IO for real-time chat
2. Show conversations list
3. Implement message input and sending

---

## 🧪 **Testing Checklist**

- [ ] Login works and stores session
- [ ] Dashboard loads real items from API
- [ ] Can create new item report
- [ ] Images upload to Cloudinary
- [ ] Can view details of an item
- [ ] Messages send in real-time
- [ ] Notifications appear when matches found
- [ ] Admin dashboard shows real statistics
- [ ] Session persists on page refresh
- [ ] Logout clears session

---

## 🔍 **Common Integration Issues & Fixes**

### CORS Errors
**Problem**: `"Access to XMLHttpRequest has been blocked by CORS policy"`

**Solution**:
- Ensure API is running on correct port
- Check `.env` has correct `CLIENT_ORIGIN`
- Verify request headers include `Authorization`

### 401 Unauthorized
**Problem**: API returns 401 after login

**Solution**:
- Check token is being sent in `Authorization: Bearer TOKEN`
- Verify token isn't expired (refresh if needed)
- Token format should be: `Authorization: Bearer eyJhbGc...`

### Image Upload Fails
**Problem**: Upload returns 503 or "Service not configured"

**Solution**:
- Set Cloudinary credentials in `.env`
- Restart API after updating `.env`
- Check API `/api/uploads/config` endpoint

### Real-time Messages Don't Work
**Problem**: Socket.IO connection fails

**Solution**:
- Ensure Socket.IO server is running
- Check client is authenticated with JWT
- Verify WebSocket port (same as HTTP port)

---

## 📊 **File Changes Summary**

| File | Changes | Impact |
|------|---------|--------|
| Dashboard | Remove mock data, add API calls | Data becomes dynamic |
| Report Form | Add submission handler | Forms persist data |
| Components | Add loading states | Better UX |
| API Client | Create wrapper | Centralized requests |
| Session | Add persistence | Auto-login on refresh |
| Upload | Add image handlers | File upload works |
| Mobile Screens | Implement functionality | App becomes usable |

---

## 🚀 **Before You Start**

1. ✅ MongoDB is set up and connected
2. ✅ API server is running (`npm run dev` in `apps/api`)
3. ✅ Swagger docs work at `http://localhost:4000/api/docs`
4. ✅ You can register/login via web frontend
5. ✅ Image upload endpoint works

## 📝 **Step-by-Step Implementation**

**Day 1**: Tasks 1-3 (Core dashboard and form)  
**Day 2**: Tasks 4-6 (Images, session, API client)  
**Day 3**: Tasks 7-9 (Mobile screens)  
**Day 4**: Testing and bug fixes

---

**Phase 2 transforms your static UI into a fully functional platform!** 🚀

