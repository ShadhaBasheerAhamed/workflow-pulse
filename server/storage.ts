import { db } from "./db";
import { eq, and, desc } from "drizzle-orm";
import type { 
  User, InsertUser,
  Employee, InsertEmployee,
  Project, InsertProject,
  Task, InsertTask,
  Leave, InsertLeave,
  Query, InsertQuery,
  Notification, InsertNotification
} from "@shared/schema";
import * as schema from "@shared/schema";

export interface IStorage {
  // Users
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Employees
  getAllEmployees(): Promise<Employee[]>;
  getEmployee(id: string): Promise<Employee | undefined>;
  createEmployee(employee: InsertEmployee): Promise<Employee>;
  updateEmployee(id: string, employee: Partial<InsertEmployee>): Promise<Employee | undefined>;
  updateEmployeeSalary(id: string, baseSalary: number, incentives: number, deductions: number): Promise<Employee | undefined>;
  
  // Projects
  getAllProjects(): Promise<Project[]>;
  getProject(id: string): Promise<Project | undefined>;
  createProject(project: InsertProject): Promise<Project>;
  updateProject(id: string, project: Partial<InsertProject>): Promise<Project | undefined>;
  deleteProject(id: string): Promise<void>;
  
  // Tasks
  getAllTasks(): Promise<Task[]>;
  getTasksByEmployee(employeeId: string): Promise<Task[]>;
  getTasksByProject(projectId: string): Promise<Task[]>;
  getTask(id: string): Promise<Task | undefined>;
  createTask(task: InsertTask): Promise<Task>;
  updateTask(id: string, task: Partial<InsertTask>): Promise<Task | undefined>;
  deleteTask(id: string): Promise<void>;
  
  // Leaves
  getAllLeaves(): Promise<Leave[]>;
  getLeavesByEmployee(employeeId: string): Promise<Leave[]>;
  getPendingLeaves(): Promise<Leave[]>;
  createLeave(leave: InsertLeave): Promise<Leave>;
  updateLeaveStatus(id: string, status: string): Promise<Leave | undefined>;
  
  // Queries
  getAllQueries(): Promise<Query[]>;
  getQueriesByEmployee(employeeId: string): Promise<Query[]>;
  createQuery(query: InsertQuery): Promise<Query>;
  answerQuery(id: string, answer: string): Promise<Query | undefined>;
  
  // Notifications
  getAllNotifications(): Promise<Notification[]>;
  getNotificationsByEmployee(employeeId: string): Promise<Notification[]>;
  createNotification(notification: InsertNotification): Promise<Notification>;
  markNotificationAsRead(id: string): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  // Users
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(schema.users).where(eq(schema.users.id, id));
    return user;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(schema.users).where(eq(schema.users.username, username));
    return user;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db.insert(schema.users).values(insertUser).returning();
    return user;
  }

  // Employees
  async getAllEmployees(): Promise<Employee[]> {
    return await db.select().from(schema.employees).orderBy(schema.employees.name);
  }

  async getEmployee(id: string): Promise<Employee | undefined> {
    const [employee] = await db.select().from(schema.employees).where(eq(schema.employees.id, id));
    return employee;
  }

  async createEmployee(insertEmployee: InsertEmployee): Promise<Employee> {
    const [employee] = await db.insert(schema.employees).values(insertEmployee).returning();
    return employee;
  }

  async updateEmployee(id: string, employeeData: Partial<InsertEmployee>): Promise<Employee | undefined> {
    const [employee] = await db.update(schema.employees)
      .set(employeeData)
      .where(eq(schema.employees.id, id))
      .returning();
    return employee;
  }

  async updateEmployeeSalary(id: string, baseSalary: number, incentives: number, deductions: number): Promise<Employee | undefined> {
    const [employee] = await db.update(schema.employees)
      .set({ 
        baseSalary, 
        incentives, 
        deductions,
        salaryLastUpdated: new Date()
      })
      .where(eq(schema.employees.id, id))
      .returning();
    return employee;
  }

  // Projects
  async getAllProjects(): Promise<Project[]> {
    return await db.select().from(schema.projects).orderBy(desc(schema.projects.createdAt));
  }

  async getProject(id: string): Promise<Project | undefined> {
    const [project] = await db.select().from(schema.projects).where(eq(schema.projects.id, id));
    return project;
  }

  async createProject(insertProject: InsertProject): Promise<Project> {
    const [project] = await db.insert(schema.projects).values(insertProject).returning();
    return project;
  }

  async updateProject(id: string, projectData: Partial<InsertProject>): Promise<Project | undefined> {
    const [project] = await db.update(schema.projects)
      .set(projectData)
      .where(eq(schema.projects.id, id))
      .returning();
    return project;
  }

  async deleteProject(id: string): Promise<void> {
    await db.delete(schema.projects).where(eq(schema.projects.id, id));
  }

  // Tasks
  async getAllTasks(): Promise<Task[]> {
    return await db.select().from(schema.tasks).orderBy(schema.tasks.deadline);
  }

  async getTasksByEmployee(employeeId: string): Promise<Task[]> {
    return await db.select().from(schema.tasks)
      .where(eq(schema.tasks.assignedToId, employeeId))
      .orderBy(schema.tasks.deadline);
  }

  async getTasksByProject(projectId: string): Promise<Task[]> {
    return await db.select().from(schema.tasks)
      .where(eq(schema.tasks.projectId, projectId))
      .orderBy(schema.tasks.deadline);
  }

  async getTask(id: string): Promise<Task | undefined> {
    const [task] = await db.select().from(schema.tasks).where(eq(schema.tasks.id, id));
    return task;
  }

  async createTask(insertTask: InsertTask): Promise<Task> {
    const [task] = await db.insert(schema.tasks).values(insertTask).returning();
    return task;
  }

  async updateTask(id: string, taskData: Partial<InsertTask>): Promise<Task | undefined> {
    const [task] = await db.update(schema.tasks)
      .set(taskData)
      .where(eq(schema.tasks.id, id))
      .returning();
    return task;
  }

  async deleteTask(id: string): Promise<void> {
    await db.delete(schema.tasks).where(eq(schema.tasks.id, id));
  }

  // Leaves
  async getAllLeaves(): Promise<Leave[]> {
    return await db.select().from(schema.leaves).orderBy(desc(schema.leaves.createdAt));
  }

  async getLeavesByEmployee(employeeId: string): Promise<Leave[]> {
    return await db.select().from(schema.leaves)
      .where(eq(schema.leaves.employeeId, employeeId))
      .orderBy(desc(schema.leaves.createdAt));
  }

  async getPendingLeaves(): Promise<Leave[]> {
    return await db.select().from(schema.leaves)
      .where(eq(schema.leaves.status, 'pending'))
      .orderBy(desc(schema.leaves.createdAt));
  }

  async createLeave(insertLeave: InsertLeave): Promise<Leave> {
    const [leave] = await db.insert(schema.leaves).values(insertLeave).returning();
    return leave;
  }

  async updateLeaveStatus(id: string, status: string): Promise<Leave | undefined> {
    const [leave] = await db.update(schema.leaves)
      .set({ status })
      .where(eq(schema.leaves.id, id))
      .returning();
    return leave;
  }

  // Queries
  async getAllQueries(): Promise<Query[]> {
    return await db.select().from(schema.queries).orderBy(desc(schema.queries.date));
  }

  async getQueriesByEmployee(employeeId: string): Promise<Query[]> {
    return await db.select().from(schema.queries)
      .where(eq(schema.queries.employeeId, employeeId))
      .orderBy(desc(schema.queries.date));
  }

  async createQuery(insertQuery: InsertQuery): Promise<Query> {
    const [query] = await db.insert(schema.queries).values(insertQuery).returning();
    return query;
  }

  async answerQuery(id: string, answer: string): Promise<Query | undefined> {
    const [query] = await db.update(schema.queries)
      .set({ answer, answered: true })
      .where(eq(schema.queries.id, id))
      .returning();
    return query;
  }

  // Notifications
  async getAllNotifications(): Promise<Notification[]> {
    return await db.select().from(schema.notifications).orderBy(desc(schema.notifications.timestamp));
  }

  async getNotificationsByEmployee(employeeId: string): Promise<Notification[]> {
    return await db.select().from(schema.notifications)
      .where(eq(schema.notifications.employeeId, employeeId))
      .orderBy(desc(schema.notifications.timestamp));
  }

  async createNotification(insertNotification: InsertNotification): Promise<Notification> {
    const [notification] = await db.insert(schema.notifications).values(insertNotification).returning();
    return notification;
  }

  async markNotificationAsRead(id: string): Promise<void> {
    await db.update(schema.notifications)
      .set({ read: true })
      .where(eq(schema.notifications.id, id));
  }
}

export const storage = new DatabaseStorage();
