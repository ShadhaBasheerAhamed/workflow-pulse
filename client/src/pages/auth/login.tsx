import { useStore } from "@/lib/store";
import { useLocation } from "wouter";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { GlassCard } from "@/components/ui/glass-card";
import { Label } from "@/components/ui/label";
import { useState } from "react";
import { cn } from "@/lib/utils";

export default function LoginPage() {
  const [, setLocation] = useLocation();
  const { login } = useStore();
  const [role, setRole] = useState<'EMPLOYEE' | 'ADMIN'>('EMPLOYEE');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Fake loading for effect
    setTimeout(() => {
      login(role);
      setLocation(role === 'ADMIN' ? '/admin' : '/dashboard');
    }, 1000);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-primary/30 rounded-full blur-[100px]" />
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-secondary/20 rounded-full blur-[100px]" />

      <GlassCard className="w-full max-w-md relative z-10 border-white/10">
        <div className="text-center mb-8">
          <motion.div 
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="inline-block mb-4"
          >
            <div className="h-16 w-16 rounded-2xl bg-gradient-to-tr from-primary to-secondary flex items-center justify-center shadow-[0_0_30px_rgba(99,91,255,0.5)]">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8 text-white"><path d="M12 2v4"/><path d="m16.2 7.8 2.9-2.9"/><path d="M18 12h4"/><path d="m16.2 16.2 2.9 2.9"/><path d="M12 18v4"/><path d="m4.9 19.1 2.9-2.9"/><path d="M2 12h4"/><path d="m4.9 4.9 2.9 2.9"/></svg>
            </div>
          </motion.div>
          <h1 className="text-3xl font-bold font-display bg-clip-text text-transparent bg-gradient-to-b from-white to-white/60">
            WorkFlow Pulse
          </h1>
          <p className="text-muted-foreground mt-2">Enter your credentials to access the system</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div className="space-y-2">
            <Label className="text-white">Email Address</Label>
            <Input 
              type="email" 
              placeholder="user@workflow.com" 
              className="bg-white/5 border-white/10 text-white placeholder:text-white/20 focus:border-primary/50 focus:ring-primary/20"
              defaultValue="sarah@company.com"
            />
          </div>
          
          <div className="space-y-2">
            <Label className="text-white">Password</Label>
            <Input 
              type="password" 
              placeholder="••••••••" 
              className="bg-white/5 border-white/10 text-white placeholder:text-white/20 focus:border-primary/50 focus:ring-primary/20"
              defaultValue="password"
            />
          </div>

          <div className="flex gap-4 p-1 bg-white/5 rounded-lg">
            <button
              type="button"
              onClick={() => setRole('EMPLOYEE')}
              className={cn(
                "flex-1 py-2 text-sm font-medium rounded-md transition-all",
                role === 'EMPLOYEE' ? "bg-primary text-white shadow-lg" : "text-muted-foreground hover:text-white"
              )}
            >
              Employee
            </button>
            <button
              type="button"
              onClick={() => setRole('ADMIN')}
              className={cn(
                "flex-1 py-2 text-sm font-medium rounded-md transition-all",
                role === 'ADMIN' ? "bg-primary text-white shadow-lg" : "text-muted-foreground hover:text-white"
              )}
            >
              Admin
            </button>
          </div>

          <Button 
            type="submit" 
            className="w-full bg-primary hover:bg-primary/90 text-white h-12 text-base shadow-[0_0_20px_rgba(99,91,255,0.3)]"
            disabled={isLoading}
          >
            {isLoading ? "Authenticating..." : "Sign In"}
          </Button>
        </form>
      </GlassCard>
    </div>
  );
}
