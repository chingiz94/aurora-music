"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { LoginPanel } from "@/components/login-panel";
import { useAppStore } from "@/lib/store";

export default function AdminLoginPage() {
  const router = useRouter();
  const isAuthenticated = useAppStore((state) => state.isAuthenticated);

  useEffect(() => {
    if (isAuthenticated) router.replace("/admin/dashboard");
  }, [isAuthenticated, router]);

  return (
    <main className="grid min-h-screen place-items-center px-5 py-10">
      <LoginPanel />
    </main>
  );
}
