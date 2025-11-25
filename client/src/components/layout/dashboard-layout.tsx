import { MobileNav } from "./mobile-nav";
import { useStore } from "@/lib/store";
import { useLocation } from "wouter";
import { useEffect } from "react";

export function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { currentUser } = useStore();
  const [, setLocation] = useLocation();

  useEffect(() => {
    if (!currentUser) {
      setLocation("/");
    }
  }, [currentUser, setLocation]);

  if (!currentUser) return null;

  return (
    <div className="min-h-screen pb-20 md:pb-0 bg-background text-foreground">
      {/* Desktop Sidebar could go here */}
      <main className="max-w-7xl mx-auto p-4 md:p-8">
        {children}
      </main>
      <MobileNav />
    </div>
  );
}
