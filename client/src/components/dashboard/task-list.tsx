import { useStore } from "@/lib/store";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, Circle, ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

export function TaskList() {
  const { tasks, toggleModule } = useStore();
  const [expandedTask, setExpandedTask] = useState<string | null>(tasks[0]?.id || null);

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-display font-semibold text-white mb-4">Today's Missions</h3>
      <AnimatePresence>
        {tasks.map((task) => (
          <motion.div
            key={task.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-card rounded-xl overflow-hidden border border-white/5 bg-white/5"
          >
            <div 
              className="p-4 flex items-center justify-between cursor-pointer hover:bg-white/5 transition-colors"
              onClick={() => setExpandedTask(expandedTask === task.id ? null : task.id)}
            >
              <div className="flex items-center gap-3">
                <div className={cn(
                  "h-10 w-10 rounded-full flex items-center justify-center font-bold text-lg",
                  task.category === 'Sales' ? "bg-primary/20 text-primary neon-shadow-primary" : "bg-secondary/20 text-secondary neon-shadow-secondary"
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
              {expandedTask === task.id ? <ChevronUp className="text-muted-foreground" /> : <ChevronDown className="text-muted-foreground" />}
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
                    {task.modules.map((module) => (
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
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
