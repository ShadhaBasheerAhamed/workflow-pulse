import { useStore } from "@/lib/store";
import { useState } from "react";
import { GlassCard } from "@/components/ui/glass-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Plus, Calendar, MoreVertical, Trash2, Edit2, ListTodo } from "lucide-react";
import { cn } from "@/lib/utils";
import { useForm } from "react-hook-form";
import { TaskBoard } from "./task-board";
import { format } from "date-fns";

export function ProjectManagement() {
  const { projects, addProject, updateProject, deleteProject, employees } = useStore();
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);

  if (selectedProjectId) {
    return <TaskBoard projectId={selectedProjectId} onBack={() => setSelectedProjectId(null)} />;
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-display font-bold text-white">Projects & Campaigns</h2>
        <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
          <DialogTrigger asChild>
            <Button className="bg-secondary text-black hover:bg-secondary/90 gap-2">
              <Plus className="h-4 w-4" /> New Project
            </Button>
          </DialogTrigger>
          <ProjectForm onClose={() => setIsAddOpen(false)} employees={employees} />
        </Dialog>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map(project => (
          <GlassCard key={project.id} className="p-0 overflow-hidden group flex flex-col h-full">
            <div className="p-6 flex-1">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className={cn(
                      "w-2 h-2 rounded-full",
                      project.priority === 'High' ? "bg-destructive" : 
                      project.priority === 'Medium' ? "bg-yellow-500" : "bg-green-500"
                    )} />
                    <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">{project.priority} Priority</span>
                  </div>
                  <h3 className="text-xl font-bold text-white leading-tight">{project.name}</h3>
                </div>
                <div className="flex gap-1">
                   <Button size="icon" variant="ghost" className="h-8 w-8 text-muted-foreground hover:text-white" onClick={() => setEditingId(project.id)}>
                    <Edit2 className="h-4 w-4" />
                  </Button>
                  <Button size="icon" variant="ghost" className="h-8 w-8 text-destructive hover:text-destructive" onClick={() => deleteProject(project.id)}>
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
              
              <p className="text-sm text-muted-foreground mb-6 line-clamp-2">{project.description}</p>
              
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-xs mb-1.5">
                    <span className="text-white">Progress</span>
                    <span className="text-secondary font-bold">{project.progress}%</span>
                  </div>
                  <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-primary to-secondary transition-all duration-1000"
                      style={{ width: `${project.progress}%` }}
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center -space-x-2">
                    {project.assignedEmployeeIds.slice(0, 3).map(id => {
                      const emp = employees.find(e => e.id === id);
                      if (!emp) return null;
                      return (
                        <div key={id} className="h-8 w-8 rounded-full border-2 border-[#0a0a10] bg-white/10 overflow-hidden" title={emp.name}>
                           <img src={emp.avatar} alt={emp.name} className="h-full w-full object-cover" />
                        </div>
                      );
                    })}
                    {project.assignedEmployeeIds.length > 3 && (
                      <div className="h-8 w-8 rounded-full border-2 border-[#0a0a10] bg-white/10 flex items-center justify-center text-[10px] text-white">
                        +{project.assignedEmployeeIds.length - 3}
                      </div>
                    )}
                  </div>
                  <div className="flex items-center gap-1.5 text-muted-foreground">
                    <Calendar className="h-3.5 w-3.5" />
                    <span className="text-xs">{format(new Date(project.deadline), 'MMM d')}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-4 border-t border-white/5 bg-white/5">
              <Button 
                className="w-full bg-white/5 hover:bg-white/10 text-white border border-white/5"
                onClick={() => setSelectedProjectId(project.id)}
              >
                <ListTodo className="mr-2 h-4 w-4" /> Manage Tasks
              </Button>
            </div>

            {/* Edit Modal */}
            <Dialog open={editingId === project.id} onOpenChange={(open) => !open && setEditingId(null)}>
              <ProjectForm 
                defaultValues={project} 
                onClose={() => setEditingId(null)} 
                employees={employees}
                isEdit 
              />
            </Dialog>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}

function ProjectForm({ onClose, employees, defaultValues, isEdit = false }: { onClose: () => void, employees: any[], defaultValues?: any, isEdit?: boolean }) {
  const { addProject, updateProject } = useStore();
  const { register, handleSubmit, watch, setValue } = useForm({
    defaultValues: defaultValues || {
      name: '',
      description: '',
      deadline: '',
      team: 'Development',
      priority: 'Medium',
      assignedEmployeeIds: []
    }
  });

  const selectedTeam = watch('team');
  const teamEmployees = employees.filter(e => e.team === selectedTeam);
  const assignedIds = watch('assignedEmployeeIds') || [];

  const toggleEmployee = (id: string) => {
    if (assignedIds.includes(id)) {
      setValue('assignedEmployeeIds', assignedIds.filter((eid: string) => eid !== id));
    } else {
      setValue('assignedEmployeeIds', [...assignedIds, id]);
    }
  };

  const onSubmit = (data: any) => {
    if (isEdit && defaultValues?.id) {
      updateProject(defaultValues.id, data);
    } else {
      addProject(data);
    }
    onClose();
  };

  return (
    <DialogContent className="bg-[#0a0a10] border-white/10 text-white max-w-lg">
      <DialogHeader>
        <DialogTitle>{isEdit ? 'Edit Project' : 'Create New Project'}</DialogTitle>
      </DialogHeader>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 mt-4">
        <div className="space-y-2">
          <Label>Project Name</Label>
          <Input {...register("name", { required: true })} className="bg-white/5 border-white/10" placeholder="e.g. Website Redesign" />
        </div>
        
        <div className="space-y-2">
          <Label>Description</Label>
          <textarea 
            {...register("description")} 
            className="w-full rounded-md bg-white/5 border border-white/10 p-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-primary/50 min-h-[80px]"
            placeholder="Briefly describe the goals..."
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
           <div className="space-y-2">
            <Label>Deadline</Label>
            <Input type="date" {...register("deadline", { required: true })} className="bg-white/5 border-white/10" />
          </div>
          <div className="space-y-2">
            <Label>Priority</Label>
            <select {...register("priority")} className="w-full h-10 rounded-md bg-white/5 border border-white/10 text-sm px-3 focus:outline-none focus:ring-2 focus:ring-primary/50">
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>
          </div>
        </div>

        <div className="space-y-2">
          <Label>Assigned Team</Label>
          <select {...register("team")} className="w-full h-10 rounded-md bg-white/5 border border-white/10 text-sm px-3 focus:outline-none focus:ring-2 focus:ring-primary/50">
            <option value="Development">Development</option>
            <option value="Editing">Editing</option>
            <option value="Marketing">Marketing</option>
            <option value="PostMaking">Post Creation</option>
          </select>
        </div>

        <div className="space-y-2">
          <Label>Assign Members (from {selectedTeam})</Label>
          <div className="grid grid-cols-2 gap-2 max-h-32 overflow-y-auto p-1">
            {teamEmployees.length > 0 ? teamEmployees.map(emp => (
              <div 
                key={emp.id}
                onClick={() => toggleEmployee(emp.id)}
                className={cn(
                  "flex items-center gap-2 p-2 rounded-md cursor-pointer transition-colors border",
                  assignedIds.includes(emp.id) ? "bg-primary/20 border-primary/50" : "bg-white/5 border-transparent hover:bg-white/10"
                )}
              >
                <div className={cn("h-3 w-3 rounded-full border", assignedIds.includes(emp.id) ? "bg-primary border-primary" : "border-muted-foreground")} />
                <span className="text-xs">{emp.name}</span>
              </div>
            )) : (
              <p className="text-xs text-muted-foreground col-span-2">No employees found in this team.</p>
            )}
          </div>
        </div>

        <div className="flex justify-end gap-2 mt-6">
          <Button type="button" variant="ghost" onClick={onClose} className="hover:bg-white/10 hover:text-white">Cancel</Button>
          <Button type="submit" className="bg-primary text-white hover:bg-primary/90">{isEdit ? 'Save Changes' : 'Create Project'}</Button>
        </div>
      </form>
    </DialogContent>
  );
}
