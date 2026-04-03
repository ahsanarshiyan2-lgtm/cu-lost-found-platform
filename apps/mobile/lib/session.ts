import AsyncStorage from "@react-native-async-storage/async-storage";
import type { AuthResponse } from "@cu-lf/shared";

const SESSION_KEY = "cu-lost-found-mobile-auth";

export const saveSession = async (auth: AuthResponse) => {
  await AsyncStorage.setItem(SESSION_KEY, JSON.stringify(auth));
};

export const loadSession = async () => {
  const raw = await AsyncStorage.getItem(SESSION_KEY);
  return raw ? (JSON.parse(raw) as AuthResponse) : null;
};

export const clearSession = async () => {
  await AsyncStorage.removeItem(SESSION_KEY);
};
