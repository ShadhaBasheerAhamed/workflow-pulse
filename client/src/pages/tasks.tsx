import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { GlassCard } from "@/components/ui/glass-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { useStore } from "@/lib/store";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Trash2, Edit2, CheckCircle2, Circle, ChevronDown, ChevronUp } from "lucide-react";
import { useForm } from "react-hook-form";
import { useState } from "react";
import { cn } from "@/lib/utils";

export default function TasksPage() {
  const { tasks, addTask, deleteTask, toggleModule } = useStore();
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [expandedTask, setExpandedTask] = useState<string | null>(null);

  return (
    <DashboardLayout>
      <header className="flex justify-between items-center mb-8">
        <div>
           <motion.h1 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-3xl font-display font-bold text-white"
          >
            My Daily Tasks
          </motion.h1>
          <p className="text-muted-foreground">Manage your personal checklist</p>
        </div>
        
        <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
          <DialogTrigger asChild>
            <Button className="bg-primary hover:bg-primary/90 text-white gap-2">
              <Plus className="h-4 w-4" /> Add Task
            </Button>
          </DialogTrigger>
          <PersonalTaskForm onClose={() => setIsAddOpen(false)} />
        </Dialog>
      </header>

      <div className="grid grid-cols-1 gap-4">
        <AnimatePresence>
          {tasks.map((task) => (
            <motion.div
              key={task.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="glass-card rounded-xl overflow-hidden border border-white/5 bg-white/5"
            >
              <div className="p-4 flex items-center justify-between">
                 <div 
                    className="flex items-center gap-3 flex-1 cursor-pointer"
                    onClick={() => setExpandedTask(expandedTask === task.id ? null : task.id)}
                 >
                  <div className={cn(
                    "h-10 w-10 rounded-full flex items-center justify-center font-bold text-lg shrink-0",
                    task.category === 'Sales' ? "bg-primary/20 text-primary" : "bg-secondary/20 text-secondary"
                  )}>
                    {task.title.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-medium text-white">{task.title}</h4>
                    <p className="text-xs text-muted-foreground">
                      {task.completedModules}/{task.totalModules} Modules • {task.category}
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center gap-2">
                  <Button 
                    size="icon" 
                    variant="ghost" 
                    className="h-8 w-8 text-destructive hover:bg-destructive/20"
                    onClick={() => deleteTask(task.id)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                  <Button 
                    size="icon" 
                    variant="ghost" 
                    className="h-8 w-8 text-muted-foreground"
                    onClick={() => setExpandedTask(expandedTask === task.id ? null : task.id)}
                  >
                    {expandedTask === task.id ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                  </Button>
                </div>
              </div>

              <AnimatePresence>
                {expandedTask === task.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="border-t border-white/5 bg-black/20"
                  >
                    <div className="p-4 space-y-3">
                      {task.modules.length > 0 ? task.modules.map((module) => (
                        <div 
                          key={module.id}
                          onClick={() => toggleModule(task.id, module.id)}
                          className="flex items-center justify-between group cursor-pointer"
                        >
                          <div className="flex items-center gap-3">
                            <motion.div
                              whileTap={{ scale: 0.8 }}
                              className={cn(
                                "transition-colors duration-300",
                                module.completed ? "text-secondary neon-shadow-secondary" : "text-muted-foreground group-hover:text-white"
                              )}
                            >
                              {module.completed ? <CheckCircle2 className="h-5 w-5" /> : <Circle className="h-5 w-5" />}
                            </motion.div>
                            <span className={cn(
                              "text-sm transition-all",
                              module.completed ? "text-muted-foreground line-through" : "text-white"
                            )}>
                              {module.title}
                            </span>
                          </div>
                          <span className="text-xs font-medium text-primary">+{module.points} pts</span>
                        </div>
                      )) : (
                        <p className="text-sm text-muted-foreground italic">No sub-modules defined.</p>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </DashboardLayout>
  );
}

function PersonalTaskForm({ onClose }: { onClose: () => void }) {
  const { addTask } = useStore();
  const { register, handleSubmit } = useForm({
    defaultValues: {
      title: '',
      category: 'General',
      module1: '',
      module2: '',
      module3: ''
    }
  });

  const onSubmit = (data: any) => {
    const modules = [];
    if (data.module1) modules.push({ id: Math.random().toString(), title: data.module1, points: 10, completed: false });
    if (data.module2) modules.push({ id: Math.random().toString(), title: data.module2, points: 10, completed: false });
    if (data.module3) modules.push({ id: Math.random().toString(), title: data.module3, points: 10, completed: false });

    addTask({
      title: data.title,
      category: data.category,
      modules: modules
    });
    onClose();
  };

  return (
    <DialogContent className="bg-[#0a0a10] border-white/10 text-white">
      <DialogHeader>
        <DialogTitle>Create Personal Task</DialogTitle>
      </DialogHeader>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 mt-4">
        <div className="space-y-2">
          <Label>Task Title</Label>
          <Input {...register("title", { required: true })} className="bg-white/5 border-white/10" placeholder="e.g. Morning Review" />
        </div>
        
        <div className="space-y-2">
          <Label>Category</Label>
          <select {...register("category")} className="w-full h-10 rounded-md bg-white/5 border border-white/10 text-sm px-3 focus:outline-none focus:ring-2 focus:ring-primary/50">
            <option value="General">General</option>
            <option value="Sales">Sales</option>
            <option value="Marketing">Marketing</option>
            <option value="Development">Development</option>
          </select>
        </div>

        <div className="space-y-2 border-t border-white/10 pt-4">
          <Label>Sub-tasks (Modules)</Label>
          <Input {...register("module1")} className="bg-white/5 border-white/10 mb-2" placeholder="Step 1..." />
          <Input {...register("module2")} className="bg-white/5 border-white/10 mb-2" placeholder="Step 2..." />
          <Input {...register("module3")} className="bg-white/5 border-white/10" placeholder="Step 3..." />
        </div>

        <div className="flex justify-end gap-2 mt-6">
          <Button type="button" variant="ghost" onClick={onClose} className="hover:bg-white/10 hover:text-white">Cancel</Button>
          <Button type="submit" className="bg-primary text-white hover:bg-primary/90">Create Task</Button>
        </div>
      </form>
    </DialogContent>
  );
}
