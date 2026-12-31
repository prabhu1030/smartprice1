"use client";

import { AlertCircle, Eye, EyeOff, Info, Lock, Mail, User } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import { Button } from "@/components/ui/Button";
import { useAuth } from "@/lib/context/AuthContext";
import {
  validateConfirmPassword,
  validateEmail,
  validateName,
  validatePassword,
} from "@/lib/validation";

interface AuthFormProps {
  mode: "login" | "register";
}

export function AuthForm({ mode }: AuthFormProps) {
  const router = useRouter();
  const { login, register } = useAuth();
  const isRegister = mode === "register";

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (isRegister) {
      const nameCheck = validateName(name);
      if (!nameCheck.valid) {
        setError(nameCheck.error!);
        return;
      }
    }

    const emailCheck = validateEmail(email);
    if (!emailCheck.valid) {
      setError(emailCheck.error!);
      return;
    }

    if (isRegister) {
      const passCheck = validatePassword(password);
      if (!passCheck.valid) {
        setError(passCheck.error!);
        return;
      }
      const confirmCheck = validateConfirmPassword(password, confirmPassword);
      if (!confirmCheck.valid) {
        setError(confirmCheck.error!);
        return;
      }
    } else if (!password) {
      setError("Please enter your password.");
      return;
    }

    setSubmitting(true);
    try {
      const result = isRegister
        ? await register({ name, email, password })
        : await login({ email, password });

      if (!result.ok) {
        setError(result.error);
        setSubmitting(false);
        return;
      }

      router.push("/");
    } catch {
      setError("Something went wrong. Please try again.");
      setSubmitting(false);
    }
  };

  return (
    <div className="w-full max-w-md mx-auto">
      <div className="rounded-lg bg-surface-container-lowest border border-outline-variant p-gutter-lg md:p-gutter-xl shadow-card flex flex-col gap-gutter-lg">
        <div className="text-center flex flex-col gap-gutter-xs">
          <h1 className="font-headline text-headline-md text-on-surface">
            {isRegister ? "Create your account" : "Welcome back"}
          </h1>
          <p className="font-body text-body-sm text-on-surface-variant">
            {isRegister
              ? "Save wishlists and price alerts to your local SmartPrice profile."
              : "Log in to access your saved SmartPrice wishlist and alerts."}
          </p>
        </div>

        <div
          role="note"
          className="rounded-md bg-primary-container/45 border border-primary/20 px-3 py-2.5 flex items-start gap-2 text-on-primary-container"
        >
          <Info className="w-4 h-4 mt-0.5 shrink-0 text-primary" aria-hidden="true" />
          <p className="font-body text-body-sm">
            <strong>Local Demo Auth:</strong> Accounts are hashed (SHA-256) and stored
            only in your browser — no server backend yet. Please don&apos;t reuse a real password.
          </p>
        </div>

        <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-gutter-md">
          {isRegister && (
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="auth-name"
                className="font-label text-label-md text-on-surface"
              >
                Full Name
              </label>
              <div className="flex items-center gap-2 rounded-md border border-outline-variant bg-surface-container-lowest px-3 py-2.5 focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20">
                <User className="w-4 h-4 text-outline shrink-0" aria-hidden="true" />
                <input
                  id="auth-name"
                  type="text"
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Aarav Sharma"
                  className="flex-1 min-w-0 bg-transparent font-body text-body-md text-on-surface placeholder:text-outline focus:outline-none"
                />
              </div>
            </div>
          )}

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="auth-email"
              className="font-label text-label-md text-on-surface"
            >
              Email Address
            </label>
            <div className="flex items-center gap-2 rounded-md border border-outline-variant bg-surface-container-lowest px-3 py-2.5 focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20">
              <Mail className="w-4 h-4 text-outline shrink-0" aria-hidden="true" />
              <input
                id="auth-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="flex-1 min-w-0 bg-transparent font-body text-body-md text-on-surface placeholder:text-outline focus:outline-none"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="auth-password"
              className="font-label text-label-md text-on-surface"
            >
              Password
            </label>
            <div className="flex items-center gap-2 rounded-md border border-outline-variant bg-surface-container-lowest px-3 py-2.5 focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20">
              <Lock className="w-4 h-4 text-outline shrink-0" aria-hidden="true" />
              <input
                id="auth-password"
                type={showPassword ? "text" : "password"}
                autoComplete={isRegister ? "new-password" : "current-password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={isRegister ? "Minimum 8 characters" : "Enter your password"}
                className="flex-1 min-w-0 bg-transparent font-body text-body-md text-on-surface placeholder:text-outline focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="text-outline hover:text-on-surface p-0.5"
              >
                {showPassword ? (
                  <EyeOff className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <Eye className="w-4 h-4" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          {isRegister && (
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="auth-confirm-password"
                className="font-label text-label-md text-on-surface"
              >
                Confirm Password
              </label>
              <div className="flex items-center gap-2 rounded-md border border-outline-variant bg-surface-container-lowest px-3 py-2.5 focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20">
                <Lock className="w-4 h-4 text-outline shrink-0" aria-hidden="true" />
                <input
                  id="auth-confirm-password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="new-password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Re-enter your password"
                  className="flex-1 min-w-0 bg-transparent font-body text-body-md text-on-surface placeholder:text-outline focus:outline-none"
                />
              </div>
            </div>
          )}

          {error && (
            <p
              role="alert"
              className="rounded-md bg-error-container/50 border border-error/30 px-3 py-2 flex items-start gap-2 font-body text-body-sm text-on-error-container"
            >
              <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" aria-hidden="true" />
              <span>{error}</span>
            </p>
          )}

          <Button
            type="submit"
            variant="primary"
            size="lg"
            disabled={submitting}
            className="w-full py-3 mt-1"
          >
            {submitting
              ? isRegister
                ? "Creating account..."
                : "Logging in..."
              : isRegister
              ? "Create Account"
              : "Log In"}
          </Button>
        </form>

        <p className="text-center font-body text-body-sm text-on-surface-variant">
          {isRegister ? (
            <>
              Already have an account?{" "}
              <Link
                href="/login"
                className="font-label text-primary hover:underline"
              >
                Log in
              </Link>
            </>
          ) : (
            <>
              New to SmartPrice?{" "}
              <Link
                href="/register"
                className="font-label text-primary hover:underline"
              >
                Create an account
              </Link>
            </>
          )}
        </p>
      </div>
    </div>
  );
}
