import type { AuthResponse } from "@cu-lf/shared";
import { mockMatches, mockMessages, mockReports, mockUsers } from "@cu-lf/shared";

const API_URL = process.env.EXPO_PUBLIC_API_URL ?? "http://localhost:4000/api";

type RequestOptions = {
  method?: "GET" | "POST" | "PATCH";
  body?: unknown;
  token?: string;
};

const request = async <T>(path: string, options: RequestOptions = {}): Promise<T> => {
  const response = await fetch(`${API_URL}${path}`, {
    method: options.method ?? "GET",
    headers: {
      "Content-Type": "application/json",
      ...(options.token ? { Authorization: `Bearer ${options.token}` } : {})
    },
    body: options.body ? JSON.stringify(options.body) : undefined
  });

  const payload = await response.json();
  if (!response.ok) {
    throw new Error(payload.message ?? "Request failed");
  }

  return payload.data as T;
};

export const mobileApi = {
  login: (identity: string, password: string) =>
    request<AuthResponse>("/auth/login", {
      method: "POST",
      body: { identity, password }
    }),
  register: (payload: Record<string, unknown>) =>
    request<AuthResponse>("/auth/register", {
      method: "POST",
      body: payload
    }),
  requestOtp: (phone: string) =>
    request<{ maskedPhone: string }>("/auth/otp/request", {
      method: "POST",
      body: { phone }
    }),
  verifyOtp: (phone: string, code: string) =>
    request<{ verified: boolean }>("/auth/otp/verify", {
      method: "POST",
      body: { phone, code }
    }),
  askAi: (token: string, payload: { itemName?: string; description?: string; imageUrls?: string[] }) =>
    request<{
      category: string;
      refinedDescription: string;
      tags: string[];
      summary: string;
      imageLabels: string[];
    }>("/items/ai/suggest", {
      method: "POST",
      body: payload,
      token
    }),
  submitReport: (token: string, payload: Record<string, unknown>) =>
    request<Record<string, unknown>>("/items", {
      method: "POST",
      body: payload,
      token
    }),
  askAssistant: (token: string, question: string) =>
    request<{ answer: string }>("/support/assistant", {
      method: "POST",
      body: { question },
      token
    }),
  fallback: {
    reports: mockReports,
    matches: mockMatches,
    messages: mockMessages,
    user: mockUsers[0]
  }
};
