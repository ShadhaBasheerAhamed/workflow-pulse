import { MobileNav } from "./mobile-nav";
import { useStore } from "@/lib/store";
import { useLocation } from "wouter";
import { useEffect } from "react";
import { NotificationPopover } from "@/components/layout/notification-popover";
import { GlassCard } from "@/components/ui/glass-card";
import { Bell } from "lucide-react";
import { motion } from "framer-motion";
import { format } from "date-fns";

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
      {/* Header for Desktop (hidden on mobile/tablet, but visible on large screens if needed) */}
      <header className="hidden md:flex items-center justify-between p-4 md:p-8 max-w-7xl mx-auto w-full">
         <div className="flex items-center gap-4">
           <div className="h-10 w-10 rounded-full bg-gradient-to-tr from-primary to-secondary flex items-center justify-center shadow-[0_0_15px_rgba(99,91,255,0.3)]">
             <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-white"><path d="M12 2v4"/><path d="m16.2 7.8 2.9-2.9"/><path d="M18 12h4"/><path d="m16.2 16.2 2.9 2.9"/><path d="M12 18v4"/><path d="m4.9 19.1 2.9-2.9"/><path d="M2 12h4"/><path d="m4.9 4.9 2.9 2.9"/></svg>
           </div>
           <span className="font-display font-bold text-xl text-white">WorkFlow Pulse</span>
         </div>
         <div className="flex items-center gap-4">
           <NotificationPopover />
           <div className="flex items-center gap-3 pl-4 border-l border-white/10">
             <div className="text-right hidden sm:block">
               <p className="text-sm font-bold text-white">{currentUser.name}</p>
               <p className="text-xs text-muted-foreground">{currentUser.role}</p>
             </div>
             <img src={currentUser.avatar} className="h-10 w-10 rounded-full border border-white/10" />
           </div>
         </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto p-4 md:p-8 pt-0 md:pt-0">
        {children}
      </main>
      
      <MobileNav />
    </div>
  );
}
