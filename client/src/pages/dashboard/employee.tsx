import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { GlassCard } from "@/components/ui/glass-card";
import { ProgressRing } from "@/components/dashboard/progress-ring";
import { TaskList } from "@/components/dashboard/task-list";
import { SalarySlipDialog } from "@/components/dashboard/salary-slip";
import { useStore } from "@/lib/store";
import { motion } from "framer-motion";
import { Bell, Calendar, TrendingUp, Wallet } from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import { NotificationPopover } from "@/components/layout/notification-popover";

export default function EmployeeDashboard() {
  const { currentUser } = useStore();

  const today = new Date();
  const dateStr = format(today, "EEEE, d MMMM");

  // Mock Attendance Data for the strip
  const attendanceHistory = ['P', 'P', 'P', 'A', 'P', 'P', 'P'];

  return (
    <DashboardLayout>
      <header className="flex items-center justify-between mb-8">
        <div>
          <motion.h1 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-3xl font-display font-bold text-white"
          >
            Hi, {currentUser?.name.split(' ')[0]} 👋
          </motion.h1>
          <p className="text-muted-foreground">{dateStr}</p>
        </div>
        <div className="md:hidden">
          <NotificationPopover />
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {/* Stats Card 1: Progress */}
        <GlassCard className="col-span-1 flex flex-col items-center justify-center relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-secondary" />
          <ProgressRing progress={75} />
          <div className="mt-4 text-center">
            <p className="text-sm text-muted-foreground">Today's Points</p>
            <p className="text-2xl font-bold text-primary">+{currentUser?.points}</p>
          </div>
        </GlassCard>

        {/* Stats Card 2: Streak & Salary */}
        <div className="col-span-1 space-y-6">
           <GlassCard className="flex items-center justify-between hoverEffect">
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-full bg-accent/20 flex items-center justify-center text-accent">
                  <TrendingUp className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Current Streak</p>
                  <p className="text-xl font-bold text-white">{currentUser?.streak} Days 🔥</p>
                </div>
              </div>
           </GlassCard>

           <GlassCard className="flex flex-col justify-between hoverEffect">
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-full bg-secondary/20 flex items-center justify-center text-secondary">
                  <Wallet className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Est. Salary</p>
                  <p className="text-xl font-bold text-white">$3,240</p>
                </div>
              </div>
              <SalarySlipDialog />
           </GlassCard>
        </div>

        {/* Stats Card 3: Attendance Strip */}
        <GlassCard className="col-span-1">
          <div className="flex items-center justify-between mb-4">
             <h3 className="font-semibold text-white flex items-center gap-2">
               <Calendar className="h-4 w-4 text-primary" /> Attendance
             </h3>
             <span className="text-xs bg-white/10 px-2 py-1 rounded-full text-white">Last 7 Days</span>
          </div>
          <div className="flex justify-between items-center">
            {attendanceHistory.map((status, i) => (
              <div key={i} className="flex flex-col items-center gap-2">
                <div className={cn(
                  "w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shadow-lg",
                  status === 'P' ? "bg-secondary text-black shadow-[0_0_10px_rgba(32,242,199,0.3)]" : "bg-destructive text-white"
                )}>
                  {status}
                </div>
                <span className="text-[10px] text-muted-foreground">
                  {format(new Date(Date.now() - (6 - i) * 24 * 60 * 60 * 1000), "dd")}
                </span>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>

      {/* Tasks Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <TaskList />
        </div>
        
        <div className="lg:col-span-1">
           <h3 className="text-lg font-display font-semibold text-white mb-4">Leaderboard Top 3</h3>
           <div className="space-y-3">
             {[1, 2, 3].map((i) => (
               <GlassCard key={i} className="p-3 flex items-center gap-3 hover:bg-white/5 transition-colors">
                 <div className={cn(
                   "w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm",
                   i === 1 ? "bg-yellow-500/20 text-yellow-500" : 
                   i === 2 ? "bg-gray-400/20 text-gray-400" : "bg-amber-700/20 text-amber-700"
                 )}>
                   #{i}
                 </div>
                 <img src={`https://i.pravatar.cc/150?img=${i + 10}`} alt="User" className="w-10 h-10 rounded-full border border-white/10" />
                 <div className="flex-1">
                   <p className="text-sm font-medium text-white">Employee {i}</p>
                   <p className="text-xs text-muted-foreground">Sales Dept</p>
                 </div>
                 <span className="font-mono text-primary font-bold">2,{400 - (i * 100)}</span>
               </GlassCard>
             ))}
           </div>
        </div>
      </div>

    </DashboardLayout>
  );
}
