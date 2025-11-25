import { create } from 'zustand';

export type UserRole = 'ADMIN' | 'HR' | 'EMPLOYEE';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  department?: string;
  points: number;
  streak: number;
}

export interface TaskModule {
  id: string;
  title: string;
  points: number;
  completed: boolean;
}

export interface Task {
  id: string;
  title: string;
  category: string;
  modules: TaskModule[];
  completedModules: number;
  totalModules: number;
}

interface AppState {
  currentUser: User | null;
  login: (role: UserRole) => void;
  logout: () => void;
  tasks: Task[];
  toggleModule: (taskId: string, moduleId: string) => void;
  addPoints: (amount: number) => void;
}

export const useStore = create<AppState>((set) => ({
  currentUser: null,
  tasks: [
    {
      id: '1',
      title: 'Daily Sales Report',
      category: 'Sales',
      totalModules: 3,
      completedModules: 0,
      modules: [
        { id: 'm1', title: 'Compile Lead Data', points: 10, completed: false },
        { id: 'm2', title: 'Update CRM', points: 15, completed: false },
        { id: 'm3', title: 'Send Summary Email', points: 5, completed: false },
      ]
    },
    {
      id: '2',
      title: 'Client Outreach',
      category: 'Marketing',
      totalModules: 2,
      completedModules: 0,
      modules: [
        { id: 'm4', title: 'Follow up emails (5)', points: 20, completed: false },
        { id: 'm5', title: 'LinkedIn Engagement', points: 10, completed: false },
      ]
    }
  ],
  login: (role) => set({
    currentUser: {
      id: 'u1',
      name: role === 'ADMIN' ? 'Alex Admin' : 'Sarah Employee',
      email: role === 'ADMIN' ? 'admin@company.com' : 'sarah@company.com',
      role: role,
      department: 'Sales',
      points: 1250,
      streak: 12,
      avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026704d'
    }
  }),
  logout: () => set({ currentUser: null }),
  toggleModule: (taskId, moduleId) => set((state) => {
    const newTasks = state.tasks.map(task => {
      if (task.id !== taskId) return task;
      
      const newModules = task.modules.map(mod => {
        if (mod.id !== moduleId) return mod;
        return { ...mod, completed: !mod.completed };
      });

      const completedCount = newModules.filter(m => m.completed).length;
      return { ...task, modules: newModules, completedModules: completedCount };
    });
    
    // Calculate points difference
    // In a real app, this would be robust. Here we just add points on check
    const task = state.tasks.find(t => t.id === taskId);
    const module = task?.modules.find(m => m.id === moduleId);
    const wasCompleted = module?.completed;
    
    return { 
      tasks: newTasks,
      currentUser: state.currentUser ? {
        ...state.currentUser,
        points: state.currentUser.points + (wasCompleted ? -10 : 10) // Simplified point logic
      } : null
    };
  }),
  addPoints: (amount) => set(state => ({
    currentUser: state.currentUser ? {
      ...state.currentUser,
      points: state.currentUser.points + amount
    } : null
  }))
}));
