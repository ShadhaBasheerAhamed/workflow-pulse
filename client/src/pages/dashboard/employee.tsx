import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { GlassCard } from "@/components/ui/glass-card";
import { ProgressRing } from "@/components/dashboard/progress-ring";
import { TaskList } from "@/components/dashboard/task-list";
import { SalarySlipDialog } from "@/components/dashboard/salary-slip";
import { useStore } from "@/lib/store";
import { motion } from "framer-motion";
import { Bell, Calendar, TrendingUp, Wallet, MessageSquare, Clock } from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import { NotificationPopover } from "@/components/layout/notification-popover";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useForm } from "react-hook-form";
import { useState } from "react";

export default function EmployeeDashboard() {
  const { currentUser, employees, requestLeave, answerQuery } = useStore();
  const [isLeaveOpen, setIsLeaveOpen] = useState(false);

  // Get full employee object from store to access leaves/queries
  const fullEmployeeData = employees.find(e => e.id === 'e1'); // Mocking logged in user link
  const leaves = fullEmployeeData?.leaves || [];
  const queries = fullEmployeeData?.queries || [];
  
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
          <p className="text-muted-foreground">{format(new Date(), "EEEE, d MMMM")}</p>
        </div>
        <div className="flex gap-2">
           <Dialog open={isLeaveOpen} onOpenChange={setIsLeaveOpen}>
            <DialogTrigger asChild>
              <Button className="bg-secondary text-black hover:bg-secondary/90">Request Leave</Button>
            </DialogTrigger>
            <LeaveRequestForm onClose={() => setIsLeaveOpen(false)} employeeId={fullEmployeeData?.id || ''} />
           </Dialog>
           <div className="md:hidden">
             <NotificationPopover />
           </div>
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

        {/* Stats Card 2: Leave & Salary */}
        <div className="col-span-1 space-y-6">
           <GlassCard className="flex items-center justify-between hoverEffect">
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-full bg-yellow-500/20 flex items-center justify-center text-yellow-500">
                  <Clock className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Leave Status</p>
                  <p className="text-lg font-bold text-white">
                    {leaves.length > 0 ? leaves[leaves.length - 1].status.toUpperCase() : "No Requests"}
                  </p>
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
                  <p className="text-xl font-bold text-white">
                    ${fullEmployeeData ? (fullEmployeeData.salary.baseSalary + fullEmployeeData.salary.incentives).toFixed(0) : '0'}
                  </p>
                  <p className="text-xs text-green-400">+${fullEmployeeData?.salary.incentives} Incentives</p>
                </div>
              </div>
           </GlassCard>
        </div>

        {/* Stats Card 3: Messages from HR */}
        <GlassCard className="col-span-1 flex flex-col">
          <div className="flex items-center justify-between mb-4">
             <h3 className="font-semibold text-white flex items-center gap-2">
               <MessageSquare className="h-4 w-4 text-primary" /> HR Queries
             </h3>
             <span className="text-xs bg-white/10 px-2 py-1 rounded-full text-white">{queries.filter(q => !q.answer).length} Pending</span>
          </div>
          <div className="flex-1 overflow-y-auto space-y-3 pr-1 max-h-[150px]">
            {queries.length > 0 ? queries.map(q => (
              <div key={q.id} className="bg-white/5 p-3 rounded-lg border border-white/5">
                <p className="text-xs text-white mb-2">{q.question}</p>
                {q.answer ? (
                  <p className="text-xs text-muted-foreground bg-black/20 p-2 rounded">✓ {q.answer}</p>
                ) : (
                  <QueryReplyForm queryId={q.id} employeeId={fullEmployeeData?.id || ''} />
                )}
              </div>
            )) : (
              <p className="text-center text-muted-foreground text-xs py-4">No active queries from HR.</p>
            )}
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

function LeaveRequestForm({ onClose, employeeId }: { onClose: () => void, employeeId: string }) {
  const { requestLeave } = useStore();
  const { register, handleSubmit } = useForm();

  const onSubmit = (data: any) => {
    requestLeave(employeeId, { ...data, startDate: data.startDate, endDate: data.endDate });
    onClose();
  };

  return (
    <DialogContent className="bg-[#0a0a10] border-white/10 text-white">
      <DialogHeader>
        <DialogTitle>Request Leave</DialogTitle>
      </DialogHeader>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 mt-4">
        <div className="space-y-2">
          <Label>Leave Type</Label>
          <select {...register("type")} className="w-full h-10 rounded-md bg-white/5 border border-white/10 text-sm px-3 focus:outline-none focus:ring-2 focus:ring-primary/50">
            <option value="vacation">Vacation</option>
            <option value="sick">Sick Leave</option>
            <option value="personal">Personal</option>
            <option value="other">Other</option>
          </select>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label>Start Date</Label>
            <Input type="date" {...register("startDate")} className="bg-white/5 border-white/10" />
          </div>
          <div className="space-y-2">
            <Label>End Date</Label>
            <Input type="date" {...register("endDate")} className="bg-white/5 border-white/10" />
          </div>
        </div>
        
        <div className="space-y-2">
          <Label>Reason</Label>
          <Input {...register("reason")} className="bg-white/5 border-white/10" placeholder="Brief reason..." />
        </div>

        <div className="flex justify-end gap-2 mt-4">
           <Button type="button" variant="ghost" onClick={onClose}>Cancel</Button>
           <Button type="submit" className="bg-primary text-white">Submit Request</Button>
        </div>
      </form>
    </DialogContent>
  );
}

function QueryReplyForm({ queryId, employeeId }: { queryId: string, employeeId: string }) {
  const { answerQuery } = useStore();
  const [reply, setReply] = useState("");

  return (
    <div className="flex gap-2 mt-2">
      <Input 
        placeholder="Reply to HR..." 
        className="h-8 text-xs bg-white/5 border-white/10"
        value={reply}
        onChange={(e) => setReply(e.target.value)}
      />
      <Button 
        size="sm" 
        className="h-8 px-3 bg-primary text-white"
        onClick={() => {
          if (reply) answerQuery(employeeId, queryId, reply);
        }}
      >
        Reply
      </Button>
    </div>
  );
}
