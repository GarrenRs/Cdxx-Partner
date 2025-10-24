import {
  users,
  partners,
  projects,
  partnerApplications,
  profits,
  maintenanceLogs,
  userPerformanceStats,
  admins,
  visitorAnalytics,
  type User,
  type UpsertUser,
  type Partner,
  type InsertPartner,
  type Project,
  type InsertProject,
  type PartnerApplication,
  type InsertPartnerApplication,
  type Profit,
  type InsertProfit,
  type MaintenanceLog,
  type InsertMaintenanceLog,
  type UserPerformanceStat,
  type InsertUserPerformanceStat,
  type Admin,
  type InsertAdmin,
  type VisitorAnalytic,
  type InsertVisitorAnalytic,
} from "@shared/schema";
import { db } from "./db";
import { eq, desc, and } from "drizzle-orm";

export interface IStorage {
  // User operations (required for Replit Auth)
  getUser(id: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;

  // Partner operations
  getPartner(userId: string): Promise<Partner | undefined>;
  getPartnerById(id: string): Promise<Partner | undefined>;
  getAllPartners(): Promise<Partner[]>;
  createPartner(partner: InsertPartner): Promise<Partner>;
  updatePartner(id: string, updates: Partial<Partner>): Promise<Partner | undefined>;

  // Project operations
  getProject(id: string): Promise<Project | undefined>;
  getAllProjects(): Promise<Project[]>;
  createProject(project: InsertProject): Promise<Project>;
  updateProject(id: string, updates: Partial<Project>): Promise<Project | undefined>;

  // Partner Application operations
  getApplication(id: string): Promise<PartnerApplication | undefined>;
  getUserApplications(userId: string): Promise<PartnerApplication[]>;
  getAllApplications(): Promise<PartnerApplication[]>;
  createApplication(application: InsertPartnerApplication): Promise<PartnerApplication>;
  updateApplication(id: string, updates: Partial<PartnerApplication>): Promise<PartnerApplication | undefined>;

  // Profit operations
  getPartnerProfits(partnerId: string): Promise<Profit[]>;
  createProfit(profit: InsertProfit): Promise<Profit>;

  // Maintenance Log operations
  getProjectMaintenanceLogs(projectId: string): Promise<MaintenanceLog[]>;
  createMaintenanceLog(log: InsertMaintenanceLog): Promise<MaintenanceLog>;

  // User Performance Stats operations
  getProjectStats(projectId: string): Promise<UserPerformanceStat | undefined>;
  upsertProjectStats(stats: InsertUserPerformanceStat): Promise<UserPerformanceStat>;

  // Admin operations
  getAdminByUsername(username: string): Promise<Admin | undefined>;
  createAdmin(admin: InsertAdmin): Promise<Admin>;

  // Visitor Analytics operations
  trackVisitor(visitor: InsertVisitorAnalytic): Promise<VisitorAnalytic>;
  getVisitorStats(): Promise<{ total: number; today: number }>;
}

export class DatabaseStorage implements IStorage {
  // User operations
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.email, email));
    return user;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({
        target: users.id,
        set: {
          ...userData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }

  // Partner operations
  async getPartner(userId: string): Promise<Partner | undefined> {
    const [partner] = await db.select().from(partners).where(eq(partners.userId, userId));
    return partner;
  }

  async getPartnerById(id: string): Promise<Partner | undefined> {
    const [partner] = await db.select().from(partners).where(eq(partners.id, id));
    return partner;
  }

  async getAllPartners(): Promise<Partner[]> {
    return await db.select().from(partners).orderBy(desc(partners.joinedAt));
  }

  async createPartner(partnerData: InsertPartner): Promise<Partner> {
    const [partner] = await db
      .insert(partners)
      .values(partnerData)
      .returning();
    return partner;
  }

  async updatePartner(id: string, updates: Partial<Partner>): Promise<Partner | undefined> {
    const [partner] = await db
      .update(partners)
      .set(updates)
      .where(eq(partners.id, id))
      .returning();
    return partner;
  }

  // Project operations
  async getProject(id: string): Promise<Project | undefined> {
    const [project] = await db.select().from(projects).where(eq(projects.id, id));
    return project;
  }

  async getAllProjects(): Promise<Project[]> {
    return await db.select().from(projects).orderBy(desc(projects.createdAt));
  }

  async createProject(projectData: InsertProject): Promise<Project> {
    const [project] = await db
      .insert(projects)
      .values(projectData)
      .returning();
    return project;
  }

  async updateProject(id: string, updates: Partial<Project>): Promise<Project | undefined> {
    const [project] = await db
      .update(projects)
      .set({
        ...updates,
        updatedAt: new Date(),
      })
      .where(eq(projects.id, id))
      .returning();
    return project;
  }

  // Partner Application operations
  async getApplication(id: string): Promise<PartnerApplication | undefined> {
    const [application] = await db.select().from(partnerApplications).where(eq(partnerApplications.id, id));
    return application;
  }

  async getUserApplications(userId: string): Promise<PartnerApplication[]> {
    return await db
      .select()
      .from(partnerApplications)
      .where(eq(partnerApplications.userId, userId))
      .orderBy(desc(partnerApplications.submittedAt));
  }

  async getAllApplications(): Promise<PartnerApplication[]> {
    return await db
      .select()
      .from(partnerApplications)
      .orderBy(desc(partnerApplications.submittedAt));
  }

  async createApplication(applicationData: InsertPartnerApplication): Promise<PartnerApplication> {
    const [application] = await db
      .insert(partnerApplications)
      .values(applicationData)
      .returning();
    return application;
  }

  async updateApplication(id: string, updates: Partial<PartnerApplication>): Promise<PartnerApplication | undefined> {
    const [application] = await db
      .update(partnerApplications)
      .set(updates)
      .where(eq(partnerApplications.id, id))
      .returning();
    return application;
  }

  // Profit operations
  async getPartnerProfits(partnerId: string): Promise<Profit[]> {
    return await db
      .select()
      .from(profits)
      .where(eq(profits.partnerId, partnerId))
      .orderBy(desc(profits.createdAt));
  }

  async createProfit(profitData: InsertProfit): Promise<Profit> {
    const [profit] = await db
      .insert(profits)
      .values(profitData)
      .returning();
    return profit;
  }

  // Maintenance Log operations
  async getProjectMaintenanceLogs(projectId: string): Promise<MaintenanceLog[]> {
    return await db
      .select()
      .from(maintenanceLogs)
      .where(eq(maintenanceLogs.projectId, projectId))
      .orderBy(desc(maintenanceLogs.createdAt));
  }

  async createMaintenanceLog(logData: InsertMaintenanceLog): Promise<MaintenanceLog> {
    const [log] = await db
      .insert(maintenanceLogs)
      .values(logData)
      .returning();
    return log;
  }

  // User Performance Stats operations
  async getProjectStats(projectId: string): Promise<UserPerformanceStat | undefined> {
    const [stats] = await db
      .select()
      .from(userPerformanceStats)
      .where(eq(userPerformanceStats.projectId, projectId));
    return stats;
  }

  async upsertProjectStats(statsData: InsertUserPerformanceStat): Promise<UserPerformanceStat> {
    const existing = await this.getProjectStats(statsData.projectId!);
    
    if (existing) {
      const [updated] = await db
        .update(userPerformanceStats)
        .set({
          ...statsData,
          updatedAt: new Date(),
        })
        .where(eq(userPerformanceStats.projectId, statsData.projectId!))
        .returning();
      return updated;
    } else {
      const [created] = await db
        .insert(userPerformanceStats)
        .values(statsData)
        .returning();
      return created;
    }
  }

  // Admin operations
  async getAdminByUsername(username: string): Promise<Admin | undefined> {
    const [admin] = await db.select().from(admins).where(eq(admins.username, username));
    return admin;
  }

  async createAdmin(adminData: InsertAdmin): Promise<Admin> {
    const [admin] = await db
      .insert(admins)
      .values(adminData)
      .returning();
    return admin;
  }

  // Visitor Analytics operations
  async trackVisitor(visitorData: InsertVisitorAnalytic): Promise<VisitorAnalytic> {
    const [visitor] = await db
      .insert(visitorAnalytics)
      .values(visitorData)
      .returning();
    return visitor;
  }

  async getVisitorStats(): Promise<{ total: number; today: number }> {
    const allVisitors = await db.select().from(visitorAnalytics);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const todayVisitors = allVisitors.filter(v => {
      const visitDate = new Date(v.visitDate!);
      return visitDate >= today;
    });

    return {
      total: allVisitors.length,
      today: todayVisitors.length,
    };
  }
}

export const storage = new DatabaseStorage();
