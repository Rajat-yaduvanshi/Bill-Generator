"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { clearAdminSession, readAdminSession, writeAdminSession } from "./session";

type AdminSessionContextValue = {
  isAdmin: boolean;
  login: () => void;
  logout: () => void;
};

const AdminSessionContext = createContext<AdminSessionContextValue | null>(null);

const listeners = new Set<() => void>();

function emit() {
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function getServerSnapshot() {
  return false;
}

export function AdminSessionProvider({ children }: { children: ReactNode }) {
  const isAdmin = useSyncExternalStore(subscribe, readAdminSession, getServerSnapshot);

  const login = useCallback(() => {
    writeAdminSession();
    emit();
  }, []);

  const logout = useCallback(() => {
    clearAdminSession();
    emit();
  }, []);

  const value = useMemo(() => ({ isAdmin, login, logout }), [isAdmin, login, logout]);

  return <AdminSessionContext.Provider value={value}>{children}</AdminSessionContext.Provider>;
}

export function useAdminSession() {
  const ctx = useContext(AdminSessionContext);
  if (!ctx) {
    throw new Error("useAdminSession must be used within AdminSessionProvider");
  }
  return ctx;
}
