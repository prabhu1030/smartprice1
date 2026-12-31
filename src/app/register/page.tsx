import React from "react";
import { AuthForm } from "@/components/auth/AuthForm";
import { Header } from "@/components/layout/Header";

export default function RegisterPage() {
  return (
    <>
      <Header />
      <main className="flex-1 flex items-center justify-center px-gutter-md py-gutter-xl md:py-section">
        <AuthForm mode="register" />
      </main>
    </>
  );
}
