"use client";

import { ADMIN_SESSION_STORAGE_KEY } from "./admin-config";

export function readAdminSession(): boolean {
  if (typeof window === "undefined") return false;
  return sessionStorage.getItem(ADMIN_SESSION_STORAGE_KEY) === "1";
}

export function writeAdminSession(): void {
  sessionStorage.setItem(ADMIN_SESSION_STORAGE_KEY, "1");
}

export function clearAdminSession(): void {
  sessionStorage.removeItem(ADMIN_SESSION_STORAGE_KEY);
}
