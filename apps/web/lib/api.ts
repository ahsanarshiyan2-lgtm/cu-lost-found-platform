import type {
  AnalyticsSnapshot,
  AppNotification,
  AuthResponse,
  ConversationPreview,
  ItemFormInput,
  ItemReport,
  MatchCandidate,
  UserProfile
} from "@cu-lf/shared";
import { mockAnalytics, mockConversations, mockMatches, mockNotifications, mockReports } from "@cu-lf/shared";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5001/api";

type RequestOptions = {
  method?: "GET" | "POST" | "PATCH";
  body?: unknown;
  token?: string;
};

export const apiRequest = async <T>(path: string, options: RequestOptions = {}): Promise<T> => {
  const response = await fetch(`${API_URL}${path}`, {
    method: options.method ?? "GET",
    headers: {
      "Content-Type": "application/json",
      ...(options.token ? { Authorization: `Bearer ${options.token}` } : {})
    },
    body: options.body ? JSON.stringify(options.body) : undefined,
    cache: "no-store"
  });

  const payload = await response.json();
  if (!response.ok) {
    throw new Error(payload.message ?? "Request failed.");
  }

  return payload.data as T;
};

export const registerUser = (input: Record<string, unknown>) =>
  apiRequest<AuthResponse>("/auth/register", {
    method: "POST",
    body: input
  });

export const loginUser = (input: Record<string, unknown>) =>
  apiRequest<AuthResponse>("/auth/login", {
    method: "POST",
    body: input
  });

export const requestOtp = (phone: string) =>
  apiRequest<{ maskedPhone: string }>("/auth/otp/request", {
    method: "POST",
    body: { phone }
  });

export const verifyOtp = (phone: string, code: string) =>
  apiRequest<{ verified: boolean }>("/auth/otp/verify", {
    method: "POST",
    body: { phone, code }
  });

export const submitReport = (token: string, input: ItemFormInput & { imageUrls: string[] }) =>
  apiRequest("/items", {
    method: "POST",
    body: input,
    token
  });

export const getAiSuggestions = (token: string, input: { itemName?: string; description?: string; imageUrls?: string[] }) =>
  apiRequest<{
    category: string;
    refinedDescription: string;
    tags: string[];
    summary: string;
    imageLabels: string[];
  }>("/items/ai/suggest", {
    method: "POST",
    body: input,
    token
  });

export const askAssistant = (token: string, question: string) =>
  apiRequest<{ answer: string }>("/support/assistant", {
    method: "POST",
    body: { question },
    token
  });

// Dashboard data fetching
export const getReports = (token: string) =>
  apiRequest<ItemReport[]>("/items", {
    method: "GET",
    token
  }).catch(() => mockReports);

export const getMatches = (token: string) =>
  apiRequest<MatchCandidate[]>("/matches", {
    method: "GET",
    token
  }).catch(() => mockMatches);

export const getNotifications = (token: string) =>
  apiRequest<AppNotification[]>("/notifications", {
    method: "GET",
    token
  }).catch(() => mockNotifications);

export const getConversations = (token: string) =>
  apiRequest<ConversationPreview[]>("/chat/conversations", {
    method: "GET",
    token
  }).catch(() => mockConversations);

// Admin functions
export const getAdminAnalytics = (token: string) =>
  apiRequest<AnalyticsSnapshot>("/admin/analytics", {
    method: "GET",
    token
  }).catch(() => mockAnalytics);

export const getPendingReports = (token: string) =>
  apiRequest<ItemReport[]>("/admin/reports/pending", {
    method: "GET",
    token
  }).catch(() => mockReports.filter((r) => r.status === "approved" || r.status === "matched"));

// User profile
export const getUserProfile = (token: string) =>
  apiRequest<UserProfile | null>("/users/me", {
    method: "GET",
    token
  }).catch(() => null);

export const updateUserProfile = (token: string, data: Record<string, unknown>) =>
  apiRequest("/users/me", {
    method: "PATCH",
    body: data,
    token
  });

export const fallbackDashboard = {
  reports: mockReports,
  matches: mockMatches,
  notifications: mockNotifications,
  conversations: mockConversations,
  analytics: mockAnalytics
};
