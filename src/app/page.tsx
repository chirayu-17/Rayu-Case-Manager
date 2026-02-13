'use client';

import { LoginForm } from "@/components/ui/login-form";

export default function LoginPage() {
  return (
    <main className="relative w-screen h-screen bg-slate-900">
      <div className="relative z-10 flex items-center justify-center w-full h-full p-4">
        <LoginForm />
      </div>
    </main>
  );
}
