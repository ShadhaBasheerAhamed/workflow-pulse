import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { GlassCard } from "@/components/ui/glass-card";
import { useStore } from "@/lib/store";
import { motion, AnimatePresence } from "framer-motion";
import { Users, CheckCircle, AlertTriangle, Search, Filter, MoreVertical, Clock, Activity, Bell } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { Dialog, DialogTrigger } from "@/components/ui/dialog";
import { EmployeeDetailView } from "@/components/admin/employee-detail-view";
import { cn } from "@/lib/utils";
import { formatDistanceToNow } from "date-fns";

export default function AdminDashboard() {
  const { employees, notifications } = useStore();
  const [search, setSearch] = useState("");
  const [selectedEmployeeId, setSelectedEmployeeId] = useState<string | null>(null);

  // Live feed from notifications
  const liveFeed = notifications.slice(0, 6);

  const pendingLeaves = employees.reduce((acc, emp) => acc + emp.leaves.filter(l => l.status === 'pending').length, 0);
  const activeEmployees = employees.filter(e => e.status === 'active').length;

  const filteredEmployees = employees.filter(emp => 
    emp.name.toLowerCase().includes(search.toLowerCase()) ||
    emp.team.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <DashboardLayout>
      {/* Header Section */}
      <GlassCard className="mb-8 p-6 relative overflow-hidden border-white/10">
        <div className="absolute top-0 left-0 w-1 h-full bg-primary" />
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
          <div>
             <h1 className="text-4xl font-display font-bold text-white tracking-tight mb-1">Admin Console</h1>
             <p className="text-muted-foreground flex items-center gap-2">
               <span className="w-2 h-2 rounded-full bg-green-500 inline-block animate-pulse" />
               System Online • Monitoring {employees.length} Employees
             </p>
          </div>
          
          <div className="flex gap-3">
             <div className="bg-white/5 rounded-xl p-4 flex flex-col items-center min-w-[100px] border border-white/10">
               <span className="text-2xl font-bold text-yellow-500">{pendingLeaves}</span>
               <span className="text-[10px] text-muted-foreground uppercase tracking-wider">Pending Leaves</span>
             </div>
             <div className="bg-white/5 rounded-xl p-4 flex flex-col items-center min-w-[100px] border border-white/10">
               <span className="text-2xl font-bold text-primary">{activeEmployees}</span>
               <span className="text-[10px] text-muted-foreground uppercase tracking-wider">Active Staff</span>
             </div>
          </div>
        </div>
      </GlassCard>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Live Activity Feed */}
        <GlassCard className="lg:col-span-1 h-[600px] flex flex-col p-0 overflow-hidden border-white/10">
          <div className="p-5 border-b border-white/10 flex justify-between items-center bg-white/5">
            <h3 className="font-bold text-white flex items-center gap-2">
              <Activity className="h-4 w-4 text-primary" /> Live Activity
            </h3>
            <span className="text-xs text-muted-foreground">Real-time</span>
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-[#0a0a10]/50">
            <AnimatePresence mode="popLayout">
              {liveFeed.length > 0 ? liveFeed.map((item) => (
                <motion.div 
                  key={item.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  layout
                  className="relative pl-4 border-l-2 border-white/10 py-1"
                >
                   <div className={cn(
                     "absolute -left-[5px] top-2 h-2.5 w-2.5 rounded-full border-2 border-[#0a0a10]",
                     item.type === 'success' ? "bg-green-500" :
                     item.type === 'warning' ? "bg-yellow-500" : "bg-primary"
                   )} />
                   <p className="text-sm text-white font-medium">{item.title}</p>
                   <p className="text-xs text-muted-foreground mb-1">{item.message}</p>
                   <span className="text-[10px] text-white/40 flex items-center gap-1">
                     {formatDistanceToNow(item.timestamp, { addSuffix: true })}
                   </span>
                </motion.div>
              )) : (
                <div className="text-center text-muted-foreground py-10 opacity-50">
                  <Bell className="h-8 w-8 mx-auto mb-2" />
                  <p className="text-sm">No recent alerts</p>
                </div>
              )}
            </AnimatePresence>
          </div>
        </GlassCard>

        {/* Employee Monitoring Grid */}
        <div className="lg:col-span-2 flex flex-col gap-6">
           {/* Search & Filter */}
           <div className="flex gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input 
                placeholder="Find employee..." 
                className="pl-9 bg-white/5 border-white/10 text-white h-12"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <Button className="h-12 px-6 bg-white/5 border border-white/10 hover:bg-white/10 text-white">
              <Filter className="h-4 w-4 mr-2" /> Filter
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 h-full overflow-y-auto content-start">
            {filteredEmployees.map(employee => (
              <Dialog key={employee.id} open={selectedEmployeeId === employee.id} onOpenChange={(open) => !open && setSelectedEmployeeId(null)}>
                <DialogTrigger asChild>
                  <GlassCard 
                    className="p-5 cursor-pointer hover:bg-white/10 transition-all group border-white/10 hover:border-primary/30"
                    onClick={() => setSelectedEmployeeId(employee.id)}
                  >
                    <div className="flex items-start gap-4">
                      <div className="relative">
                        <img src={employee.avatar} alt={employee.name} className="h-12 w-12 rounded-full border-2 border-white/10 group-hover:border-primary transition-colors" />
                        <span className={cn(
                          "absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-[#0a0a10]",
                          employee.status === 'active' ? "bg-green-500" : "bg-red-500"
                        )} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-start">
                           <h3 className="font-bold text-white truncate">{employee.name}</h3>
                           {employee.leaves.some(l => l.status === 'pending') && (
                             <span className="bg-yellow-500/20 text-yellow-500 text-[10px] px-2 py-0.5 rounded-full animate-pulse">
                               Action Req
                             </span>
                           )}
                        </div>
                        <p className="text-sm text-primary truncate">{employee.role}</p>
                        <p className="text-xs text-muted-foreground">{employee.team}</p>
                      </div>
                    </div>
                    
                    <div className="mt-4 flex items-center justify-between text-xs bg-black/20 rounded-lg p-2">
                      <div className="text-center px-2">
                         <span className="block text-white font-bold">${employee.salary.baseSalary + employee.salary.incentives}</span>
                         <span className="text-muted-foreground">Salary</span>
                      </div>
                      <div className="w-px h-8 bg-white/10" />
                      <div className="text-center px-2">
                         <span className="block text-green-400 font-bold">+${employee.salary.incentives}</span>
                         <span className="text-muted-foreground">Bonus</span>
                      </div>
                    </div>
                  </GlassCard>
                </DialogTrigger>
                <EmployeeDetailView employeeId={employee.id} onClose={() => setSelectedEmployeeId(null)} />
              </Dialog>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
