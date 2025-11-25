import { create } from 'zustand';

export type UserRole = 'ADMIN' | 'HR' | 'EMPLOYEE';
export type Team = 'Development' | 'Editing' | 'Marketing' | 'PostMaking';
export type EmployeeStatus = 'active' | 'inactive';
export type ProjectPriority = 'High' | 'Medium' | 'Low';
export type TaskStatus = 'todo' | 'inprogress' | 'completed';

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

// Original Task types for the Employee Dashboard (keeping for compatibility)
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

// --- New Management Module Types ---

export interface Employee {
  id: string;
  name: string;
  team: Team;
  role: string;
  email: string;
  phone: string;
  status: EmployeeStatus;
  avatar?: string;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  deadline: string; // ISO date string
  team: Team;
  assignedEmployeeIds: string[];
  priority: ProjectPriority;
  progress: number; // 0-100
}

export interface ProjectTask {
  id: string;
  name: string;
  description: string;
  projectId: string;
  assignedToId: string;
  status: TaskStatus;
  points: number;
  deadline: string; // ISO date string
}

interface AppState {
  // Auth
  currentUser: User | null;
  login: (role: UserRole) => void;
  logout: () => void;

  // Legacy Employee Dashboard Tasks
  tasks: Task[];
  toggleModule: (taskId: string, moduleId: string) => void;
  addPoints: (amount: number) => void;

  // Management Module State
  employees: Employee[];
  projects: Project[];
  projectTasks: ProjectTask[];

  // Management Actions
  addEmployee: (employee: Omit<Employee, 'id'>) => void;
  updateEmployee: (id: string, employee: Partial<Employee>) => void;
  deleteEmployee: (id: string) => void;

  addProject: (project: Omit<Project, 'id' | 'progress'>) => void;
  updateProject: (id: string, project: Partial<Project>) => void;
  deleteProject: (id: string) => void;

  addProjectTask: (task: Omit<ProjectTask, 'id'>) => void;
  updateProjectTask: (id: string, task: Partial<ProjectTask>) => void;
  deleteProjectTask: (id: string) => void;
}

// Seed Data
const SEED_EMPLOYEES: Employee[] = [
  // Development Team
  { id: 'e1', name: 'Rama', team: 'Development', role: 'Senior Developer', email: 'rama@company.com', phone: '1234567890', status: 'active', avatar: 'https://i.pravatar.cc/150?u=1' },
  { id: 'e2', name: 'Gopika', team: 'Development', role: 'Developer', email: 'gopika@company.com', phone: '1234567890', status: 'active', avatar: 'https://i.pravatar.cc/150?u=2' },
  { id: 'e3', name: 'Shadha', team: 'Development', role: 'Junior Dev', email: 'shadha@company.com', phone: '1234567890', status: 'active', avatar: 'https://i.pravatar.cc/150?u=3' },
  { id: 'e4', name: 'Haris', team: 'Development', role: 'DevOps', email: 'haris@company.com', phone: '1234567890', status: 'active', avatar: 'https://i.pravatar.cc/150?u=4' },
  { id: 'e5', name: 'Abu', team: 'Development', role: 'Frontend', email: 'abu@company.com', phone: '1234567890', status: 'active', avatar: 'https://i.pravatar.cc/150?u=5' },
  
  // Editing / DM Team
  { id: 'e6', name: 'Imitiyas', team: 'Editing', role: 'Video Editor', email: 'imitiyas@company.com', phone: '1234567890', status: 'active', avatar: 'https://i.pravatar.cc/150?u=6' },
  { id: 'e7', name: 'Ragav', team: 'Marketing', role: 'Marketing Lead', email: 'ragav@company.com', phone: '1234567890', status: 'active', avatar: 'https://i.pravatar.cc/150?u=7' },
  { id: 'e8', name: 'Kumar', team: 'PostMaking', role: 'Designer', email: 'kumar@company.com', phone: '1234567890', status: 'active', avatar: 'https://i.pravatar.cc/150?u=8' },
  { id: 'e9', name: 'Nihil', team: 'Editing', role: 'Editor', email: 'nihil@company.com', phone: '1234567890', status: 'active', avatar: 'https://i.pravatar.cc/150?u=9' },
];

const SEED_PROJECTS: Project[] = [
  { id: 'p1', name: 'Website Redesign', description: 'Revamp the company website with new branding.', deadline: '2025-12-01', team: 'Development', assignedEmployeeIds: ['e1', 'e2', 'e5'], priority: 'High', progress: 33 },
  { id: 'p2', name: 'Q1 Marketing Campaign', description: 'Launch social media ads for Q1.', deadline: '2025-11-30', team: 'Marketing', assignedEmployeeIds: ['e7'], priority: 'Medium', progress: 0 },
];

const SEED_TASKS: ProjectTask[] = [
  { id: 't1', name: 'Setup Next.js', description: 'Initialize repo and setup tailwind.', projectId: 'p1', assignedToId: 'e1', status: 'completed', points: 50, deadline: '2025-11-20' },
  { id: 't2', name: 'Create Components', description: 'Build reusable UI components.', projectId: 'p1', assignedToId: 'e2', status: 'inprogress', points: 30, deadline: '2025-11-25' },
  { id: 't3', name: 'Homepage Layout', description: 'Implement the homepage design.', projectId: 'p1', assignedToId: 'e5', status: 'todo', points: 40, deadline: '2025-11-28' },
];

export const useStore = create<AppState>((set, get) => ({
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
  
  // Seed Data
  employees: SEED_EMPLOYEES,
  projects: SEED_PROJECTS,
  projectTasks: SEED_TASKS,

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
    
    const task = state.tasks.find(t => t.id === taskId);
    const module = task?.modules.find(m => m.id === moduleId);
    const wasCompleted = module?.completed;
    
    return { 
      tasks: newTasks,
      currentUser: state.currentUser ? {
        ...state.currentUser,
        points: state.currentUser.points + (wasCompleted ? -10 : 10)
      } : null
    };
  }),
  
  addPoints: (amount) => set(state => ({
    currentUser: state.currentUser ? {
      ...state.currentUser,
      points: state.currentUser.points + amount
    } : null
  })),

  // --- Management Actions ---

  addEmployee: (employee) => set((state) => ({
    employees: [...state.employees, { ...employee, id: Math.random().toString(36).substr(2, 9) }]
  })),

  updateEmployee: (id, updatedEmployee) => set((state) => ({
    employees: state.employees.map(emp => emp.id === id ? { ...emp, ...updatedEmployee } : emp)
  })),

  deleteEmployee: (id) => set((state) => ({
    employees: state.employees.filter(emp => emp.id !== id)
  })),

  addProject: (project) => set((state) => ({
    projects: [...state.projects, { ...project, id: Math.random().toString(36).substr(2, 9), progress: 0 }]
  })),

  updateProject: (id, updatedProject) => set((state) => ({
    projects: state.projects.map(proj => proj.id === id ? { ...proj, ...updatedProject } : proj)
  })),

  deleteProject: (id) => set((state) => ({
    projects: state.projects.filter(proj => proj.id !== id)
  })),

  addProjectTask: (task) => set((state) => {
    // Logic: Add task, then recalculate project progress
    const newTaskId = Math.random().toString(36).substr(2, 9);
    const newTask = { ...task, id: newTaskId };
    const newTasks = [...state.projectTasks, newTask];
    
    // Recalculate progress for this project
    const projectTasks = newTasks.filter(t => t.projectId === task.projectId);
    const completedTasks = projectTasks.filter(t => t.status === 'completed').length;
    const progress = projectTasks.length > 0 ? Math.round((completedTasks / projectTasks.length) * 100) : 0;

    return {
      projectTasks: newTasks,
      projects: state.projects.map(p => p.id === task.projectId ? { ...p, progress } : p)
    };
  }),

  updateProjectTask: (id, updatedTask) => set((state) => {
    const oldTask = state.projectTasks.find(t => t.id === id);
    if (!oldTask) return {};

    const newTasks = state.projectTasks.map(t => t.id === id ? { ...t, ...updatedTask } : t);
    
    // Logic: If status changed to completed, add points to assigned employee (simulated by just updating points logic if needed, but here we focus on project progress)
    
    // Recalculate progress
    const projectId = oldTask.projectId; // Assuming project ID doesn't change often, but if it does, this logic needs to be more complex. For now assume simple update.
    const projectTasks = newTasks.filter(t => t.projectId === projectId);
    const completedTasks = projectTasks.filter(t => t.status === 'completed').length;
    const progress = projectTasks.length > 0 ? Math.round((completedTasks / projectTasks.length) * 100) : 0;

    return {
      projectTasks: newTasks,
      projects: state.projects.map(p => p.id === projectId ? { ...p, progress } : p)
    };
  }),

  deleteProjectTask: (id) => set((state) => {
    const task = state.projectTasks.find(t => t.id === id);
    if (!task) return {};
    
    const newTasks = state.projectTasks.filter(t => t.id !== id);
    
    // Recalculate progress
    const projectId = task.projectId;
    const projectTasks = newTasks.filter(t => t.projectId === projectId);
    const completedTasks = projectTasks.filter(t => t.status === 'completed').length;
    const progress = projectTasks.length > 0 ? Math.round((completedTasks / projectTasks.length) * 100) : 0;

    return {
      projectTasks: newTasks,
      projects: state.projects.map(p => p.id === projectId ? { ...p, progress } : p)
    };
  }),

}));
