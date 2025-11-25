import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type UserRole = 'ADMIN' | 'HR' | 'EMPLOYEE';
export type Team = 'Development' | 'Editing' | 'Marketing' | 'PostMaking';
export type EmployeeStatus = 'active' | 'inactive';
export type ProjectPriority = 'High' | 'Medium' | 'Low';
export type TaskStatus = 'todo' | 'inprogress' | 'completed';
export type LeaveStatus = 'pending' | 'approved' | 'rejected';
export type LeaveType = 'vacation' | 'sick' | 'personal' | 'other';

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

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  timestamp: number;
  read: boolean;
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

export interface LeaveRequest {
  id: string;
  employeeId: string;
  type: LeaveType;
  startDate: string;
  endDate: string;
  reason: string;
  status: LeaveStatus;
  adminComment?: string;
}

export interface SalaryDetails {
  baseSalary: number;
  incentives: number;
  deductions: number;
  lastUpdated: number;
}

export interface Employee {
  id: string;
  name: string;
  team: Team;
  role: string;
  email: string;
  phone: string;
  status: EmployeeStatus;
  avatar?: string;
  salary: SalaryDetails;
  leaves: LeaveRequest[];
  queries: { id: string, question: string, answer?: string, date: number }[];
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
  updateProfile: (updates: Partial<User>) => void;

  // Notifications
  notifications: Notification[];
  addNotification: (notification: Omit<Notification, 'id' | 'timestamp' | 'read'>) => void;
  markAllRead: () => void;

  // Legacy Employee Dashboard Tasks
  tasks: Task[];
  toggleModule: (taskId: string, moduleId: string) => void;
  addPoints: (amount: number) => void;
  
  // Basic CRUD for Legacy Tasks
  addTask: (task: Omit<Task, 'id' | 'completedModules' | 'totalModules'>) => void;
  deleteTask: (taskId: string) => void;

  // Management Module State
  employees: Employee[];
  projects: Project[];
  projectTasks: ProjectTask[];

  // Management Actions
  addEmployee: (employee: Omit<Employee, 'id' | 'salary' | 'leaves' | 'queries'>) => void;
  updateEmployee: (id: string, employee: Partial<Employee>) => void;
  deleteEmployee: (id: string) => void;

  addProject: (project: Omit<Project, 'id' | 'progress'>) => void;
  updateProject: (id: string, project: Partial<Project>) => void;
  deleteProject: (id: string) => void;

  addProjectTask: (task: Omit<ProjectTask, 'id'>) => void;
  updateProjectTask: (id: string, task: Partial<ProjectTask>) => void;
  deleteProjectTask: (id: string) => void;

  // HR & Admin Specific Actions
  requestLeave: (employeeId: string, leave: Omit<LeaveRequest, 'id' | 'status' | 'employeeId'>) => void;
  updateLeaveStatus: (leaveId: string, status: LeaveStatus, adminComment?: string) => void;
  updateSalary: (employeeId: string, updates: Partial<SalaryDetails>) => void;
  sendQuery: (employeeId: string, question: string) => void;
  answerQuery: (employeeId: string, queryId: string, answer: string) => void;
}

// Seed Data
const SEED_EMPLOYEES: Employee[] = [
  // Development Team
  { 
    id: 'e1', name: 'Rama', team: 'Development', role: 'Senior Developer', email: 'rama@company.com', phone: '1234567890', status: 'active', avatar: 'https://i.pravatar.cc/150?u=1',
    salary: { baseSalary: 5000, incentives: 500, deductions: 0, lastUpdated: Date.now() },
    leaves: [], queries: []
  },
  { 
    id: 'e2', name: 'Gopika', team: 'Development', role: 'Developer', email: 'gopika@company.com', phone: '1234567890', status: 'active', avatar: 'https://i.pravatar.cc/150?u=2',
    salary: { baseSalary: 4000, incentives: 300, deductions: 0, lastUpdated: Date.now() },
    leaves: [], queries: []
  },
  { 
    id: 'e3', name: 'Shadha', team: 'Development', role: 'Junior Dev', email: 'shadha@company.com', phone: '1234567890', status: 'active', avatar: 'https://i.pravatar.cc/150?u=3',
    salary: { baseSalary: 3000, incentives: 100, deductions: 0, lastUpdated: Date.now() },
    leaves: [], queries: []
  },
  { 
    id: 'e4', name: 'Haris', team: 'Development', role: 'DevOps', email: 'haris@company.com', phone: '1234567890', status: 'active', avatar: 'https://i.pravatar.cc/150?u=4',
    salary: { baseSalary: 4500, incentives: 400, deductions: 0, lastUpdated: Date.now() },
    leaves: [], queries: []
  },
  { 
    id: 'e5', name: 'Abu', team: 'Development', role: 'Frontend', email: 'abu@company.com', phone: '1234567890', status: 'active', avatar: 'https://i.pravatar.cc/150?u=5',
    salary: { baseSalary: 3500, incentives: 200, deductions: 0, lastUpdated: Date.now() },
    leaves: [], queries: []
  },
  
  // Editing / DM Team
  { 
    id: 'e6', name: 'Imitiyas', team: 'Editing', role: 'Video Editor', email: 'imitiyas@company.com', phone: '1234567890', status: 'active', avatar: 'https://i.pravatar.cc/150?u=6',
    salary: { baseSalary: 3800, incentives: 250, deductions: 0, lastUpdated: Date.now() },
    leaves: [], queries: []
  },
  { 
    id: 'e7', name: 'Ragav', team: 'Marketing', role: 'Marketing Lead', email: 'ragav@company.com', phone: '1234567890', status: 'active', avatar: 'https://i.pravatar.cc/150?u=7',
    salary: { baseSalary: 5500, incentives: 600, deductions: 0, lastUpdated: Date.now() },
    leaves: [], queries: []
  },
  { 
    id: 'e8', name: 'Kumar', team: 'PostMaking', role: 'Designer', email: 'kumar@company.com', phone: '1234567890', status: 'active', avatar: 'https://i.pravatar.cc/150?u=8',
    salary: { baseSalary: 3200, incentives: 150, deductions: 0, lastUpdated: Date.now() },
    leaves: [], queries: []
  },
  { 
    id: 'e9', name: 'Nihil', team: 'Editing', role: 'Editor', email: 'nihil@company.com', phone: '1234567890', status: 'active', avatar: 'https://i.pravatar.cc/150?u=9',
    salary: { baseSalary: 3000, incentives: 100, deductions: 0, lastUpdated: Date.now() },
    leaves: [], queries: []
  },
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

const SEED_LEGACY_TASKS: Task[] = [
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
];

export const useStore = create<AppState>((set, get) => ({
  currentUser: null,
  tasks: SEED_LEGACY_TASKS,
  employees: SEED_EMPLOYEES,
  projects: SEED_PROJECTS,
  projectTasks: SEED_TASKS,
  notifications: [],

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
  updateProfile: (updates) => set(state => ({
    currentUser: state.currentUser ? { ...state.currentUser, ...updates } : null
  })),

  // Notifications
  addNotification: (n) => set(state => ({
    notifications: [{ ...n, id: Math.random().toString(36).substr(2, 9), timestamp: Date.now(), read: false }, ...state.notifications]
  })),
  markAllRead: () => set(state => ({
    notifications: state.notifications.map(n => ({ ...n, read: true }))
  })),
  
  // Legacy Task Actions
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

    // Trigger notification
    if (!wasCompleted) {
       get().addNotification({
         title: 'Points Earned!',
         message: `You completed a module and earned points.`,
         type: 'success'
       });
    }
    
    return { 
      tasks: newTasks,
      currentUser: state.currentUser ? {
        ...state.currentUser,
        points: state.currentUser.points + (wasCompleted ? -10 : 10)
      } : null
    };
  }),

  addTask: (task) => set(state => ({
    tasks: [...state.tasks, { 
      ...task, 
      id: Math.random().toString(36).substr(2, 9),
      completedModules: 0,
      totalModules: task.modules.length
    }]
  })),

  deleteTask: (taskId) => set(state => ({
    tasks: state.tasks.filter(t => t.id !== taskId)
  })),
  
  addPoints: (amount) => set(state => ({
    currentUser: state.currentUser ? {
      ...state.currentUser,
      points: state.currentUser.points + amount
    } : null
  })),

  // --- Management Actions ---

  addEmployee: (employee) => set((state) => {
    get().addNotification({ title: 'Employee Added', message: `${employee.name} has been added to the team.`, type: 'info' });
    return {
      employees: [...state.employees, { 
        ...employee, 
        id: Math.random().toString(36).substr(2, 9),
        salary: { baseSalary: 3000, incentives: 0, deductions: 0, lastUpdated: Date.now() },
        leaves: [],
        queries: []
      }]
    };
  }),

  updateEmployee: (id, updatedEmployee) => set((state) => ({
    employees: state.employees.map(emp => emp.id === id ? { ...emp, ...updatedEmployee } : emp)
  })),

  deleteEmployee: (id) => set((state) => ({
    employees: state.employees.filter(emp => emp.id !== id)
  })),

  addProject: (project) => set((state) => {
    get().addNotification({ title: 'New Project', message: `${project.name} has been created.`, type: 'info' });
    return {
      projects: [...state.projects, { ...project, id: Math.random().toString(36).substr(2, 9), progress: 0 }]
    };
  }),

  updateProject: (id, updatedProject) => set((state) => ({
    projects: state.projects.map(proj => proj.id === id ? { ...proj, ...updatedProject } : proj)
  })),

  deleteProject: (id) => set((state) => ({
    projects: state.projects.filter(proj => proj.id !== id)
  })),

  addProjectTask: (task) => set((state) => {
    const newTaskId = Math.random().toString(36).substr(2, 9);
    const newTask = { ...task, id: newTaskId };
    const newTasks = [...state.projectTasks, newTask];
    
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
    
    const projectId = oldTask.projectId;
    const projectTasks = newTasks.filter(t => t.projectId === projectId);
    const completedTasks = projectTasks.filter(t => t.status === 'completed').length;
    const progress = projectTasks.length > 0 ? Math.round((completedTasks / projectTasks.length) * 100) : 0;

    if (updatedTask.status === 'completed' && oldTask.status !== 'completed') {
       get().addNotification({ title: 'Task Completed', message: `Task marked as completed.`, type: 'success' });
       
       // Auto-calculate incentives for simple logic
       const employee = state.employees.find(e => e.id === oldTask.assignedToId);
       if (employee) {
         get().updateSalary(employee.id, { incentives: employee.salary.incentives + 10 });
       }
    }

    return {
      projectTasks: newTasks,
      projects: state.projects.map(p => p.id === projectId ? { ...p, progress } : p)
    };
  }),

  deleteProjectTask: (id) => set((state) => {
    const task = state.projectTasks.find(t => t.id === id);
    if (!task) return {};
    
    const newTasks = state.projectTasks.filter(t => t.id !== id);
    
    const projectId = task.projectId;
    const projectTasks = newTasks.filter(t => t.projectId === projectId);
    const completedTasks = projectTasks.filter(t => t.status === 'completed').length;
    const progress = projectTasks.length > 0 ? Math.round((completedTasks / projectTasks.length) * 100) : 0;

    return {
      projectTasks: newTasks,
      projects: state.projects.map(p => p.id === projectId ? { ...p, progress } : p)
    };
  }),

  // HR Actions Implementation
  requestLeave: (employeeId, leave) => set((state) => {
    const newLeave = { ...leave, id: Math.random().toString(36).substr(2, 9), employeeId, status: 'pending' as LeaveStatus };
    get().addNotification({ title: 'Leave Requested', message: 'A new leave request needs approval.', type: 'warning' });
    
    return {
      employees: state.employees.map(emp => 
        emp.id === employeeId 
        ? { ...emp, leaves: [...emp.leaves, newLeave] }
        : emp
      )
    };
  }),

  updateLeaveStatus: (leaveId, status, adminComment) => set((state) => {
    let employeeName = '';
    const newEmployees = state.employees.map(emp => {
      const leaveIndex = emp.leaves.findIndex(l => l.id === leaveId);
      if (leaveIndex === -1) return emp;
      
      employeeName = emp.name;
      const updatedLeaves = [...emp.leaves];
      updatedLeaves[leaveIndex] = { ...updatedLeaves[leaveIndex], status, adminComment };
      return { ...emp, leaves: updatedLeaves };
    });

    get().addNotification({ 
      title: `Leave ${status === 'approved' ? 'Approved' : 'Rejected'}`, 
      message: `Leave for ${employeeName} has been processed.`, 
      type: status === 'approved' ? 'success' : 'error' 
    });

    return { employees: newEmployees };
  }),

  updateSalary: (employeeId, updates) => set((state) => ({
    employees: state.employees.map(emp => 
      emp.id === employeeId 
      ? { ...emp, salary: { ...emp.salary, ...updates, lastUpdated: Date.now() } }
      : emp
    )
  })),

  sendQuery: (employeeId, question) => set((state) => {
    get().addNotification({ title: 'Query Sent', message: 'Question sent to employee.', type: 'info' });
    return {
      employees: state.employees.map(emp => 
        emp.id === employeeId 
        ? { ...emp, queries: [...emp.queries, { id: Math.random().toString(36).substr(2, 9), question, date: Date.now() }] }
        : emp
      )
    };
  }),

  answerQuery: (employeeId, queryId, answer) => set((state) => ({
    employees: state.employees.map(emp => 
      emp.id === employeeId 
      ? { 
          ...emp, 
          queries: emp.queries.map(q => q.id === queryId ? { ...q, answer } : q)
        }
      : emp
    )
  })),

}));
