"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useAppStore } from "@/lib/store";

export function AuthGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const isAuthenticated = useAppStore((state) => state.isAuthenticated);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready && !isAuthenticated) router.replace("/admin");
  }, [isAuthenticated, ready, router]);

  if (!ready || !isAuthenticated) {
    return (
      <div className="flex min-h-screen items-center justify-center px-5">
        <div className="glass rounded-[28px] p-8 text-center">
          <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-white/15 border-t-ember-400" />
          <p className="mt-4 text-zinc-300">Загрузка панели...</p>
        </div>
      </div>
    );
  }

  return children;
}
