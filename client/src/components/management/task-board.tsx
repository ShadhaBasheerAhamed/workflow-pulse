import { useStore } from "@/lib/store";
import { useState } from "react";
import { GlassCard } from "@/components/ui/glass-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Plus, ArrowLeft, MoreHorizontal, Calendar, CheckCircle2, Circle, Clock } from "lucide-react";
import { cn } from "@/lib/utils";
import { useForm } from "react-hook-form";
import { format } from "date-fns";

interface TaskBoardProps {
  projectId: string;
  onBack: () => void;
}

export function TaskBoard({ projectId, onBack }: TaskBoardProps) {
  const { projects, projectTasks, addProjectTask, updateProjectTask, deleteProjectTask, employees } = useStore();
  const [isAddOpen, setIsAddOpen] = useState(false);
  
  const project = projects.find(p => p.id === projectId);
  const tasks = projectTasks.filter(t => t.projectId === projectId);
  const projectEmployees = employees.filter(e => project?.assignedEmployeeIds.includes(e.id));

  if (!project) return null;

  const columns = [
    { id: 'todo', title: 'To Do', color: 'bg-white/5' },
    { id: 'inprogress', title: 'In Progress', color: 'bg-blue-500/5' },
    { id: 'completed', title: 'Completed', color: 'bg-green-500/5' },
  ] as const;

  return (
    <div className="space-y-6 h-full flex flex-col">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={onBack} className="hover:bg-white/10 text-white">
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <h2 className="text-xl font-display font-bold text-white">{project.name}</h2>
            <p className="text-sm text-muted-foreground">Task Board</p>
          </div>
        </div>
        <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
          <DialogTrigger asChild>
            <Button className="bg-primary hover:bg-primary/90 text-white gap-2">
              <Plus className="h-4 w-4" /> Add Task
            </Button>
          </DialogTrigger>
          <TaskForm 
            onClose={() => setIsAddOpen(false)} 
            projectId={projectId} 
            employees={projectEmployees} 
          />
        </Dialog>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 flex-1 min-h-[500px]">
        {columns.map(col => (
          <div key={col.id} className={cn("rounded-xl p-4 flex flex-col gap-3 h-full", col.color)}>
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-semibold text-white">{col.title}</h3>
              <span className="text-xs bg-white/10 px-2 py-0.5 rounded-full text-muted-foreground">
                {tasks.filter(t => t.status === col.id).length}
              </span>
            </div>
            
            <div className="space-y-3 overflow-y-auto flex-1 pr-1">
              {tasks.filter(t => t.status === col.id).map(task => {
                const assigned = employees.find(e => e.id === task.assignedToId);
                return (
                  <GlassCard 
                    key={task.id} 
                    className="p-3 hover:bg-white/10 cursor-grab active:cursor-grabbing group"
                  >
                    <div className="flex justify-between items-start mb-2">
                      <span className="text-xs font-bold text-primary bg-primary/10 px-1.5 py-0.5 rounded">
                        {task.points} pts
                      </span>
                      <div className="opacity-0 group-hover:opacity-100 transition-opacity flex gap-1">
                         <select 
                            className="bg-black text-white text-[10px] border border-white/20 rounded px-1 py-0.5"
                            value={task.status}
                            onChange={(e) => updateProjectTask(task.id, { status: e.target.value as any })}
                         >
                           <option value="todo">To Do</option>
                           <option value="inprogress">In Progress</option>
                           <option value="completed">Completed</option>
                         </select>
                         <Trash2 className="h-3 w-3 text-destructive cursor-pointer mt-1" onClick={() => deleteProjectTask(task.id)} />
                      </div>
                    </div>
                    
                    <h4 className="font-medium text-white text-sm mb-1">{task.name}</h4>
                    <p className="text-xs text-muted-foreground mb-3 line-clamp-2">{task.description}</p>
                    
                    <div className="flex items-center justify-between pt-2 border-t border-white/5">
                      <div className="flex items-center gap-1.5">
                        {assigned ? (
                          <img src={assigned.avatar} title={assigned.name} className="h-5 w-5 rounded-full" />
                        ) : (
                          <div className="h-5 w-5 rounded-full bg-white/10" />
                        )}
                        <span className="text-[10px] text-muted-foreground truncate max-w-[80px]">{assigned?.name || 'Unassigned'}</span>
                      </div>
                      <div className={cn(
                        "text-[10px] flex items-center gap-1",
                        new Date(task.deadline) < new Date() && task.status !== 'completed' ? "text-destructive" : "text-muted-foreground"
                      )}>
                        <Clock className="h-3 w-3" />
                        {format(new Date(task.deadline), 'MMM d')}
                      </div>
                    </div>
                  </GlassCard>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

import { Trash2 } from "lucide-react";

function TaskForm({ onClose, projectId, employees }: { onClose: () => void, projectId: string, employees: any[] }) {
  const { addProjectTask } = useStore();
  const { register, handleSubmit } = useForm({
    defaultValues: {
      name: '',
      description: '',
      assignedToId: '',
      points: 10,
      deadline: '',
      status: 'todo'
    }
  });

  const onSubmit = (data: any) => {
    addProjectTask({ ...data, projectId });
    onClose();
  };

  return (
    <DialogContent className="bg-[#0a0a10] border-white/10 text-white">
      <DialogHeader>
        <DialogTitle>Add New Task</DialogTitle>
      </DialogHeader>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 mt-4">
        <div className="space-y-2">
          <Label>Task Name</Label>
          <Input {...register("name", { required: true })} className="bg-white/5 border-white/10" />
        </div>
        
        <div className="space-y-2">
          <Label>Description</Label>
          <textarea 
            {...register("description")} 
            className="w-full rounded-md bg-white/5 border border-white/10 p-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-primary/50 min-h-[60px]"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label>Assign To</Label>
            <select {...register("assignedToId", { required: true })} className="w-full h-10 rounded-md bg-white/5 border border-white/10 text-sm px-3 focus:outline-none focus:ring-2 focus:ring-primary/50">
              <option value="">Select Member</option>
              {employees.map(emp => (
                <option key={emp.id} value={emp.id}>{emp.name}</option>
              ))}
            </select>
          </div>
          <div className="space-y-2">
            <Label>Points</Label>
            <Input type="number" {...register("points", { valueAsNumber: true })} className="bg-white/5 border-white/10" />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
           <div className="space-y-2">
            <Label>Deadline</Label>
            <Input type="date" {...register("deadline", { required: true })} className="bg-white/5 border-white/10" />
          </div>
          <div className="space-y-2">
            <Label>Status</Label>
            <select {...register("status")} className="w-full h-10 rounded-md bg-white/5 border border-white/10 text-sm px-3 focus:outline-none focus:ring-2 focus:ring-primary/50">
              <option value="todo">To Do</option>
              <option value="inprogress">In Progress</option>
              <option value="completed">Completed</option>
            </select>
          </div>
        </div>

        <div className="flex justify-end gap-2 mt-6">
          <Button type="button" variant="ghost" onClick={onClose} className="hover:bg-white/10 hover:text-white">Cancel</Button>
          <Button type="submit" className="bg-primary text-white hover:bg-primary/90">Create Task</Button>
        </div>
      </form>
    </DialogContent>
  );
}
