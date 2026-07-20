"use client";

import { useState } from "react";
import { AdminSidebar } from "./sidebar";
import { AdminHeader } from "./header";
import { Toaster } from "sonner";

interface AdminShellProps {
  children: React.ReactNode;
  user?: {
    name?: string | null;
    email?: string | null;
    role?: string;
  };
}

export function AdminShell({ children, user }: AdminShellProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen overflow-hidden bg-[#0A0A0A]">
      <AdminSidebar
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />
      <div className="flex flex-1 flex-col min-w-0 overflow-hidden">
        <AdminHeader
          onMenuClick={() => setSidebarOpen((o) => !o)}
          user={user}
        />
        <main className="flex-1 overflow-y-auto">
          <div className="mx-auto max-w-[1400px] p-6">
            {children}
          </div>
        </main>
      </div>
      <Toaster
        position="bottom-right"
        theme="dark"
        toastOptions={{
          style: {
            background: "#1C1C1C",
            border: "1px solid rgba(255,255,255,0.08)",
            color: "#F8F8F8",
          },
        }}
      />
    </div>
  );
}
