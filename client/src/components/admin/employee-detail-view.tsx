import { DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useStore } from "@/lib/store";
import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { GlassCard } from "@/components/ui/glass-card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";
import { DollarSign, Calendar, ListTodo, Trash2, Edit2, Plus, CheckCircle, Clock } from "lucide-react";
import { format } from "date-fns";
import { useForm } from "react-hook-form";
import { Dialog, DialogTrigger } from "@/components/ui/dialog";

interface EmployeeDetailProps {
  employeeId: string;
  onClose: () => void;
}

export function EmployeeDetailView({ employeeId, onClose }: EmployeeDetailProps) {
  const { employees, updateSalary, updateLeaveStatus, sendQuery, projectTasks, deleteProjectTask, updateProjectTask, addProjectTask, projects } = useStore();
  const employee = employees.find(e => e.id === employeeId);
  
  const [queryText, setQueryText] = useState("");
  const [salaryEdit, setSalaryEdit] = useState(false);
  const [tempSalary, setTempSalary] = useState(employee?.salary);
  const [isTaskAddOpen, setIsTaskAddOpen] = useState(false);

  if (!employee) return null;

  const employeeTasks = projectTasks.filter(t => t.assignedToId === employeeId);
  const completedTasks = employeeTasks.filter(t => t.status === 'completed').length;
  const completionRate = employeeTasks.length > 0 ? Math.round((completedTasks / employeeTasks.length) * 100) : 0;

  const handleSalarySave = () => {
    if (tempSalary) {
      updateSalary(employeeId, tempSalary);
      setSalaryEdit(false);
    }
  };

  const handleSendQuery = () => {
    if (queryText.trim()) {
      sendQuery(employeeId, queryText);
      setQueryText("");
    }
  };

  return (
    <DialogContent className="bg-[#0a0a10] border-white/10 text-white max-w-4xl max-h-[90vh] overflow-y-auto">
      <DialogHeader>
        <div className="flex items-center gap-4">
          <img src={employee.avatar} className="h-16 w-16 rounded-full border-2 border-primary/50" />
          <div>
            <DialogTitle className="text-2xl font-display">{employee.name}</DialogTitle>
            <p className="text-muted-foreground">{employee.role} • {employee.team}</p>
          </div>
        </div>
      </DialogHeader>

      <Tabs defaultValue="overview" className="mt-6">
        <TabsList className="bg-white/5 border border-white/10 w-full justify-start overflow-x-auto">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="tasks">Tasks</TabsTrigger>
          <TabsTrigger value="salary">Salary & Incentives</TabsTrigger>
          <TabsTrigger value="leaves">Leave Management</TabsTrigger>
          <TabsTrigger value="queries">Queries & Feedback</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4 mt-4">
          <div className="grid grid-cols-3 gap-4">
            <GlassCard className="p-4 flex flex-col items-center text-center">
              <span className="text-2xl font-bold text-primary">{completedTasks}/{employeeTasks.length}</span>
              <span className="text-xs text-muted-foreground">Tasks Completed</span>
            </GlassCard>
            <GlassCard className="p-4 flex flex-col items-center text-center">
              <span className="text-2xl font-bold text-secondary">{completionRate}%</span>
              <span className="text-xs text-muted-foreground">Completion Rate</span>
            </GlassCard>
            <GlassCard className="p-4 flex flex-col items-center text-center">
              <span className="text-2xl font-bold text-accent">{employee.leaves.filter(l => l.status === 'approved').length}</span>
              <span className="text-xs text-muted-foreground">Leaves Taken</span>
            </GlassCard>
          </div>

          <h3 className="font-bold text-lg mt-6 mb-2">Recent Activity</h3>
          {/* Placeholder for recent activity if needed, or reuse tasks/leaves summary */}
          <div className="space-y-2">
             {employee.leaves.length > 0 && (
               <div className="bg-white/5 p-3 rounded border border-white/10 flex justify-between items-center">
                 <span className="text-sm text-muted-foreground">Last Leave Request</span>
                 <span className={cn("text-xs px-2 py-0.5 rounded-full uppercase", employee.leaves[employee.leaves.length-1].status === 'pending' ? "bg-yellow-500/20 text-yellow-500" : "bg-white/10 text-white")}>
                   {employee.leaves[employee.leaves.length-1].status}
                 </span>
               </div>
             )}
             <div className="bg-white/5 p-3 rounded border border-white/10 flex justify-between items-center">
                 <span className="text-sm text-muted-foreground">Last Salary Update</span>
                 <span className="text-xs text-white">
                   {format(employee.salary.lastUpdated, 'MMM d, yyyy')}
                 </span>
             </div>
          </div>
        </TabsContent>

        <TabsContent value="tasks" className="mt-4 space-y-4">
          <div className="flex justify-between items-center">
             <h3 className="font-bold text-lg">Assigned Tasks</h3>
             <Dialog open={isTaskAddOpen} onOpenChange={setIsTaskAddOpen}>
               <DialogTrigger asChild>
                 <Button size="sm" className="bg-primary text-white gap-2">
                   <Plus className="h-4 w-4" /> Add Task
                 </Button>
               </DialogTrigger>
               <AddTaskForm 
                 employeeId={employeeId} 
                 projects={projects} 
                 onClose={() => setIsTaskAddOpen(false)} 
               />
             </Dialog>
          </div>

          <ScrollArea className="h-[350px] border border-white/10 rounded-lg p-2">
            {employeeTasks.length > 0 ? employeeTasks.map(task => (
              <div key={task.id} className="flex flex-col gap-2 p-3 hover:bg-white/5 rounded-lg border-b border-white/5 last:border-0 group">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="font-medium text-sm text-white">{task.name}</p>
                    <p className="text-xs text-muted-foreground line-clamp-1">{task.description}</p>
                  </div>
                  <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Button size="icon" variant="ghost" className="h-6 w-6 text-destructive" onClick={() => deleteProjectTask(task.id)}>
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
                
                <div className="flex items-center justify-between mt-1">
                   <select 
                      className="bg-black text-white text-[10px] border border-white/20 rounded px-2 py-1 w-24"
                      value={task.status}
                      onChange={(e) => updateProjectTask(task.id, { status: e.target.value as any })}
                   >
                     <option value="todo">To Do</option>
                     <option value="inprogress">In Progress</option>
                     <option value="completed">Completed</option>
                   </select>
                   <span className="text-xs text-muted-foreground flex items-center gap-1">
                     <Clock className="h-3 w-3" /> {format(new Date(task.deadline), 'MMM d')}
                   </span>
                </div>
              </div>
            )) : (
              <div className="text-center py-10 text-muted-foreground">
                <ListTodo className="h-8 w-8 mx-auto mb-2 opacity-20" />
                <p>No tasks assigned.</p>
              </div>
            )}
          </ScrollArea>
        </TabsContent>

        <TabsContent value="salary" className="mt-4 space-y-4">
          <GlassCard className="p-6">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-bold text-lg flex items-center gap-2">
                <DollarSign className="h-5 w-5 text-green-400" /> Salary Breakdown
              </h3>
              <Button variant="outline" size="sm" onClick={() => setSalaryEdit(!salaryEdit)}>
                {salaryEdit ? "Cancel" : "Edit Details"}
              </Button>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label>Base Salary</Label>
                <Input 
                  type="number" 
                  disabled={!salaryEdit}
                  value={salaryEdit ? tempSalary?.baseSalary : employee.salary.baseSalary}
                  onChange={(e) => setTempSalary(prev => prev ? ({ ...prev, baseSalary: Number(e.target.value) }) : undefined)}
                  className="bg-white/5 border-white/10"
                />
              </div>
              <div className="space-y-2">
                <Label>Incentives (Auto-calculated + Bonus)</Label>
                <Input 
                  type="number" 
                  disabled={!salaryEdit}
                  value={salaryEdit ? tempSalary?.incentives : employee.salary.incentives}
                  onChange={(e) => setTempSalary(prev => prev ? ({ ...prev, incentives: Number(e.target.value) }) : undefined)}
                  className="bg-white/5 border-white/10 text-green-400 font-bold"
                />
              </div>
              <div className="space-y-2">
                <Label>Deductions</Label>
                <Input 
                  type="number" 
                  disabled={!salaryEdit}
                  value={salaryEdit ? tempSalary?.deductions : employee.salary.deductions}
                  onChange={(e) => setTempSalary(prev => prev ? ({ ...prev, deductions: Number(e.target.value) }) : undefined)}
                  className="bg-white/5 border-white/10 text-red-400"
                />
              </div>
              <div className="space-y-2">
                <Label>Total Payable</Label>
                <div className="h-10 flex items-center px-3 rounded-md bg-white/10 font-bold text-xl">
                  ${(salaryEdit && tempSalary ? (tempSalary.baseSalary + tempSalary.incentives - tempSalary.deductions) : (employee.salary.baseSalary + employee.salary.incentives - employee.salary.deductions)).toFixed(2)}
                </div>
              </div>
            </div>

            {salaryEdit && (
              <Button className="w-full mt-6 bg-primary text-white" onClick={handleSalarySave}>Save Changes</Button>
            )}
          </GlassCard>
        </TabsContent>

        <TabsContent value="leaves" className="mt-4">
          <div className="space-y-4">
            {employee.leaves.length > 0 ? employee.leaves.map(leave => (
              <GlassCard key={leave.id} className="p-4 border-l-4 border-l-primary">
                <div className="flex justify-between items-start">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-bold text-white capitalize">{leave.type} Leave</span>
                      <span className={cn(
                        "text-[10px] px-2 py-0.5 rounded-full capitalize",
                        leave.status === 'approved' ? "bg-green-500/20 text-green-500" :
                        leave.status === 'rejected' ? "bg-red-500/20 text-red-500" : "bg-yellow-500/20 text-yellow-500"
                      )}>
                        {leave.status}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground">{leave.reason}</p>
                    <div className="flex items-center gap-2 mt-2 text-xs text-white/60">
                      <Calendar className="h-3 w-3" />
                      {format(new Date(leave.startDate), 'MMM d')} - {format(new Date(leave.endDate), 'MMM d')}
                    </div>
                  </div>
                  
                  {leave.status === 'pending' && (
                    <div className="flex gap-2">
                      <Button size="sm" className="bg-green-500/20 hover:bg-green-500/40 text-green-500" onClick={() => updateLeaveStatus(leave.id, 'approved')}>
                        Approve
                      </Button>
                      <Button size="sm" className="bg-red-500/20 hover:bg-red-500/40 text-red-500" onClick={() => updateLeaveStatus(leave.id, 'rejected')}>
                        Reject
                      </Button>
                    </div>
                  )}
                </div>
              </GlassCard>
            )) : (
              <div className="text-center py-10 text-muted-foreground bg-white/5 rounded-xl border border-white/10">
                No leave history found.
              </div>
            )}
          </div>
        </TabsContent>

        <TabsContent value="queries" className="mt-4">
          <div className="space-y-4">
            <div className="flex gap-2">
              <Input 
                placeholder="Ask a question or provide feedback..." 
                value={queryText}
                onChange={(e) => setQueryText(e.target.value)}
                className="bg-white/5 border-white/10"
              />
              <Button onClick={handleSendQuery} className="bg-primary hover:bg-primary/90">Send</Button>
            </div>

            <ScrollArea className="h-[300px] pr-4">
              {employee.queries.length > 0 ? [...employee.queries].reverse().map(q => (
                <div key={q.id} className="mb-4">
                  <div className="bg-primary/10 p-3 rounded-lg rounded-br-none mb-1 border border-primary/20 ml-auto max-w-[80%]">
                    <p className="text-sm text-white">{q.question}</p>
                    <span className="text-[10px] text-primary/60 block mt-1 text-right">{format(q.date, 'MMM d, h:mm a')}</span>
                  </div>
                  {q.answer && (
                    <div className="bg-white/5 p-3 rounded-lg rounded-bl-none max-w-[80%] border border-white/10">
                      <p className="text-sm text-muted-foreground">{q.answer}</p>
                    </div>
                  )}
                </div>
              )) : (
                <p className="text-center text-muted-foreground py-8">No query history.</p>
              )}
            </ScrollArea>
          </div>
        </TabsContent>
      </Tabs>
    </DialogContent>
  );
}

function AddTaskForm({ onClose, employeeId, projects }: { onClose: () => void, employeeId: string, projects: any[] }) {
  const { addProjectTask } = useStore();
  const { register, handleSubmit } = useForm();

  const onSubmit = (data: any) => {
    addProjectTask({ 
      ...data, 
      assignedToId: employeeId,
      projectId: data.projectId || projects[0]?.id // Default to first project if none selected or general
    });
    onClose();
  };

  return (
    <DialogContent className="bg-[#0a0a10] border-white/10 text-white z-[110]">
      <DialogHeader>
        <DialogTitle>Assign Task</DialogTitle>
      </DialogHeader>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 mt-4">
        <div className="space-y-2">
          <Label>Task Name</Label>
          <Input {...register("name", { required: true })} className="bg-white/5 border-white/10" />
        </div>
        
        <div className="space-y-2">
          <Label>Project</Label>
          <select {...register("projectId")} className="w-full h-10 rounded-md bg-white/5 border border-white/10 text-sm px-3 focus:outline-none focus:ring-2 focus:ring-primary/50">
             {projects.map(p => (
               <option key={p.id} value={p.id}>{p.name}</option>
             ))}
          </select>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
             <Label>Deadline</Label>
             <Input type="date" {...register("deadline", { required: true })} className="bg-white/5 border-white/10" />
          </div>
          <div className="space-y-2">
             <Label>Points</Label>
             <Input type="number" {...register("points")} defaultValue={10} className="bg-white/5 border-white/10" />
          </div>
        </div>

        <div className="space-y-2">
          <Label>Status</Label>
          <select {...register("status")} className="w-full h-10 rounded-md bg-white/5 border border-white/10 text-sm px-3 focus:outline-none focus:ring-2 focus:ring-primary/50">
            <option value="todo">To Do</option>
            <option value="inprogress">In Progress</option>
            <option value="completed">Completed</option>
          </select>
        </div>

        <div className="flex justify-end gap-2 mt-4">
           <Button type="button" variant="ghost" onClick={onClose}>Cancel</Button>
           <Button type="submit" className="bg-primary text-white">Assign</Button>
        </div>
      </form>
    </DialogContent>
  );
}
