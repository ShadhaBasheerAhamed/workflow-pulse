import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { GlassCard } from "@/components/ui/glass-card";
import { useStore } from "@/lib/store";
import { motion } from "framer-motion";
import { Users, CheckCircle, AlertTriangle, Search, Filter, MoreVertical } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { Dialog, DialogTrigger } from "@/components/ui/dialog";
import { EmployeeDetailView } from "@/components/admin/employee-detail-view";
import { cn } from "@/lib/utils";

export default function AdminDashboard() {
  const { employees, notifications } = useStore();
  const [search, setSearch] = useState("");
  const [selectedEmployeeId, setSelectedEmployeeId] = useState<string | null>(null);

  const pendingLeaves = employees.reduce((acc, emp) => acc + emp.leaves.filter(l => l.status === 'pending').length, 0);
  const activeEmployees = employees.filter(e => e.status === 'active').length;

  const filteredEmployees = employees.filter(emp => 
    emp.name.toLowerCase().includes(search.toLowerCase()) ||
    emp.team.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <DashboardLayout>
      <header className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-display font-bold text-white">HR & Admin Console</h1>
          <p className="text-muted-foreground">Manage employees, leaves, and payroll.</p>
        </div>
        
        <div className="flex gap-4">
           <div className="bg-white/5 rounded-lg p-3 flex items-center gap-3 border border-white/10">
             <div className="h-10 w-10 rounded-full bg-yellow-500/20 flex items-center justify-center text-yellow-500">
               <AlertTriangle className="h-5 w-5" />
             </div>
             <div>
               <p className="text-xl font-bold text-white leading-none">{pendingLeaves}</p>
               <p className="text-[10px] text-muted-foreground uppercase">Pending Leaves</p>
             </div>
           </div>
           <div className="bg-white/5 rounded-lg p-3 flex items-center gap-3 border border-white/10">
             <div className="h-10 w-10 rounded-full bg-primary/20 flex items-center justify-center text-primary">
               <Users className="h-5 w-5" />
             </div>
             <div>
               <p className="text-xl font-bold text-white leading-none">{activeEmployees}</p>
               <p className="text-[10px] text-muted-foreground uppercase">Active Staff</p>
             </div>
           </div>
        </div>
      </header>

      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Search employee by name or team..." 
            className="pl-9 bg-white/5 border-white/10 text-white"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <Button variant="outline" className="border-white/10 text-white hover:bg-white/5">
          <Filter className="h-4 w-4 mr-2" /> Filter
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredEmployees.map(employee => (
          <Dialog key={employee.id} open={selectedEmployeeId === employee.id} onOpenChange={(open) => !open && setSelectedEmployeeId(null)}>
            <DialogTrigger asChild>
              <GlassCard 
                className="p-4 cursor-pointer hover:bg-white/10 transition-all group"
                onClick={() => setSelectedEmployeeId(employee.id)}
              >
                <div className="flex items-start gap-4">
                  <div className="relative">
                    <img src={employee.avatar} alt={employee.name} className="h-14 w-14 rounded-full border-2 border-white/10 group-hover:border-primary/50 transition-colors" />
                    <span className={cn(
                      "absolute bottom-0 right-0 h-3.5 w-3.5 rounded-full border-2 border-[#0a0a10]",
                      employee.status === 'active' ? "bg-green-500" : "bg-red-500"
                    )} />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-white text-lg">{employee.name}</h3>
                    <p className="text-sm text-primary">{employee.role}</p>
                    <p className="text-xs text-muted-foreground mt-1">{employee.team}</p>
                  </div>
                  <div className="text-right">
                     <span className={cn(
                       "text-xs px-2 py-0.5 rounded-full font-medium",
                       employee.leaves.some(l => l.status === 'pending') ? "bg-yellow-500/20 text-yellow-500 animate-pulse" : "bg-white/5 text-muted-foreground"
                     )}>
                       {employee.leaves.some(l => l.status === 'pending') ? 'Action Req' : 'Clear'}
                     </span>
                  </div>
                </div>
                
                <div className="mt-4 pt-4 border-t border-white/5 flex justify-between text-sm">
                  <div className="text-center">
                    <p className="text-xs text-muted-foreground">Salary</p>
                    <p className="font-bold text-white">${employee.salary.baseSalary + employee.salary.incentives}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-xs text-muted-foreground">Incentives</p>
                    <p className="font-bold text-green-400">+${employee.salary.incentives}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-xs text-muted-foreground">Performance</p>
                    <p className="font-bold text-accent">High</p>
                  </div>
                </div>
              </GlassCard>
            </DialogTrigger>
            <EmployeeDetailView employeeId={employee.id} onClose={() => setSelectedEmployeeId(null)} />
          </Dialog>
        ))}
      </div>
    </DashboardLayout>
  );
}
