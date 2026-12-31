"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { validateEmail, validateName, validatePassword } from "@/lib/validation";

const USERS_KEY = "smartprice_demo_users_v1";
const SESSION_KEY = "smartprice_demo_session_v1";

export interface DemoUser {
  id: string;
  name: string;
  email: string;
  createdAt: string;
}

interface StoredDemoUser extends DemoUser {
  saltHex: string;
  passwordHashHex: string;
}

export type AuthResult = { ok: true; user: DemoUser } | { ok: false; error: string };

interface AuthContextValue {
  user: DemoUser | null;
  isHydrated: boolean;
  register: (input: {
    name: string;
    email: string;
    password: string;
  }) => Promise<AuthResult>;
  login: (input: { email: string; password: string }) => Promise<AuthResult>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

function bytesToHex(bytes: Uint8Array): string {
  return Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function generateSaltHex(): string {
  const buf = new Uint8Array(16);
  crypto.getRandomValues(buf);
  return bytesToHex(buf);
}

async function hashPassword(password: string, saltHex: string): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode(`${saltHex}:${password}`);
  const digest = await crypto.subtle.digest("SHA-256", data);
  return bytesToHex(new Uint8Array(digest));
}

function readStoredUsers(): StoredDemoUser[] {
  try {
    const raw = window.localStorage.getItem(USERS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeStoredUsers(users: StoredDemoUser[]) {
  window.localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function toPublicUser(stored: StoredDemoUser): DemoUser {
  return {
    id: stored.id,
    name: stored.name,
    email: stored.email,
    createdAt: stored.createdAt,
  };
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<DemoUser | null>(null);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    try {
      const sessionId = window.localStorage.getItem(SESSION_KEY);
      if (sessionId) {
        const match = readStoredUsers().find((u) => u.id === sessionId);
        if (match) setUser(toPublicUser(match));
      }
    } catch {
      // Ignore storage access errors
    } finally {
      setIsHydrated(true);
    }
  }, []);

  const register: AuthContextValue["register"] = async ({ name, email, password }) => {
    const nameCheck = validateName(name);
    if (!nameCheck.valid) return { ok: false, error: nameCheck.error! };

    const emailCheck = validateEmail(email);
    if (!emailCheck.valid) return { ok: false, error: emailCheck.error! };

    const passCheck = validatePassword(password);
    if (!passCheck.valid) return { ok: false, error: passCheck.error! };

    const normalizedEmail = email.trim().toLowerCase();
    const users = readStoredUsers();

    if (users.some((u) => u.email === normalizedEmail)) {
      return {
        ok: false,
        error: "An account with this email already exists in this browser. Try logging in instead.",
      };
    }

    try {
      const saltHex = generateSaltHex();
      const passwordHashHex = await hashPassword(password, saltHex);
      const newUser: StoredDemoUser = {
        id: `usr_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
        name: name.trim(),
        email: normalizedEmail,
        createdAt: new Date().toISOString(),
        saltHex,
        passwordHashHex,
      };
      writeStoredUsers([...users, newUser]);
      window.localStorage.setItem(SESSION_KEY, newUser.id);
      const publicUser = toPublicUser(newUser);
      setUser(publicUser);
      return { ok: true, user: publicUser };
    } catch {
      return {
        ok: false,
        error: "Could not save your local account. Please check browser storage settings.",
      };
    }
  };

  const login: AuthContextValue["login"] = async ({ email, password }) => {
    const emailCheck = validateEmail(email);
    if (!emailCheck.valid) return { ok: false, error: emailCheck.error! };
    if (!password) return { ok: false, error: "Please enter your password." };

    const normalizedEmail = email.trim().toLowerCase();
    const users = readStoredUsers();
    const match = users.find((u) => u.email === normalizedEmail);

    if (!match) {
      return {
        ok: false,
        error: "No local account found for this email. Please register first.",
      };
    }

    try {
      const attemptedHash = await hashPassword(password, match.saltHex);
      if (attemptedHash !== match.passwordHashHex) {
        return {
          ok: false,
          error: "Incorrect password. Please try again.",
        };
      }
      window.localStorage.setItem(SESSION_KEY, match.id);
      const publicUser = toPublicUser(match);
      setUser(publicUser);
      return { ok: true, user: publicUser };
    } catch {
      return {
        ok: false,
        error: "Unable to verify credentials right now. Please try again.",
      };
    }
  };

  const logout = () => {
    try {
      window.localStorage.removeItem(SESSION_KEY);
    } catch {
      // Ignore storage errors
    }
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, isHydrated, register, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return ctx;
}
