import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { setupAuth, isAuthenticated } from "./replitAuth";
import { insertPartnerApplicationSchema } from "@shared/schema";
import { z } from "zod";
import bcrypt from "bcryptjs";
import session from "express-session";

// Admin authentication middleware
const isAdmin = (req: any, res: any, next: any) => {
  if (req.session && req.session.adminId) {
    return next();
  }
  return res.status(401).json({ message: "Unauthorized" });
};

export async function registerRoutes(app: Express): Promise<Server> {
  // Session middleware for admin
  app.use(session({
    secret: process.env.SESSION_SECRET || 'your-secret-key-change-in-production',
    resave: false,
    saveUninitialized: false,
    cookie: {
      secure: process.env.NODE_ENV === 'production',
      httpOnly: true,
      maxAge: 24 * 60 * 60 * 1000 // 24 hours
    }
  }));

  // Auth middleware
  await setupAuth(app);

  // Visitor tracking middleware
  app.use(async (req, res, next) => {
    if (req.path.startsWith('/api') || req.path.includes('.')) {
      return next();
    }
    
    try {
      await storage.trackVisitor({
        ipAddress: req.ip || req.connection.remoteAddress || null,
        userAgent: req.get('user-agent') || null,
        page: req.path,
        referrer: req.get('referrer') || null,
      });
    } catch (error) {
      console.error('Error tracking visitor:', error);
    }
    next();
  });

  // Admin routes
  app.post('/api/admin/login', async (req, res) => {
    try {
      const { username, password } = req.body;
      const admin = await storage.getAdminByUsername(username);
      
      if (!admin) {
        return res.status(401).json({ message: "Invalid credentials" });
      }

      const isValid = await bcrypt.compare(password, admin.password);
      if (!isValid) {
        return res.status(401).json({ message: "Invalid credentials" });
      }

      req.session.adminId = admin.id;
      res.json({ message: "Login successful" });
    } catch (error) {
      console.error("Error during admin login:", error);
      res.status(500).json({ message: "Login failed" });
    }
  });

  app.post('/api/admin/logout', (req, res) => {
    req.session.destroy(() => {
      res.json({ message: "Logout successful" });
    });
  });

  app.get('/api/admin/stats', isAdmin, async (req, res) => {
    try {
      const visitorStats = await storage.getVisitorStats();
      const allApplications = await storage.getAllApplications();
      const pendingApplications = allApplications.filter(app => app.status === 'pending');
      const projects = await storage.getAllProjects();

      res.json({
        totalVisitors: visitorStats.total,
        todayVisitors: visitorStats.today,
        totalApplications: allApplications.length,
        pendingApplications: pendingApplications.length,
        totalProjects: projects.length,
      });
    } catch (error) {
      console.error("Error fetching admin stats:", error);
      res.status(500).json({ message: "Failed to fetch stats" });
    }
  });

  app.get('/api/admin/applications', isAdmin, async (req, res) => {
    try {
      const applications = await storage.getAllApplications();
      res.json(applications);
    } catch (error) {
      console.error("Error fetching applications:", error);
      res.status(500).json({ message: "Failed to fetch applications" });
    }
  });

  app.patch('/api/admin/applications/:id', isAdmin, async (req, res) => {
    try {
      const { status } = req.body;
      const application = await storage.updateApplication(req.params.id, { status });
      res.json(application);
    } catch (error) {
      console.error("Error updating application:", error);
      res.status(500).json({ message: "Failed to update application" });
    }
  });

  app.get('/api/admin/projects', isAdmin, async (req, res) => {
    try {
      const projects = await storage.getAllProjects();
      res.json(projects);
    } catch (error) {
      console.error("Error fetching projects:", error);
      res.status(500).json({ message: "Failed to fetch projects" });
    }
  });

  // Project routes
  app.get('/api/projects', async (req, res) => {
    try {
      const projects = await storage.getAllProjects();
      res.json(projects);
    } catch (error) {
      console.error("Error fetching projects:", error);
      res.status(500).json({ message: "Failed to fetch projects" });
    }
  });

  app.get('/api/projects/:id', async (req, res) => {
    try {
      const project = await storage.getProject(req.params.id);
      if (!project) {
        return res.status(404).json({ message: "Project not found" });
      }
      res.json(project);
    } catch (error) {
      console.error("Error fetching project:", error);
      res.status(500).json({ message: "Failed to fetch project" });
    }
  });

  // Partners routes
  app.get('/api/partners', async (req, res) => {
    try {
      const partners = await storage.getAllPartners();
      
      // Fetch user data for each partner
      const partnersWithUsers = await Promise.all(
        partners.map(async (partner) => {
          const user = await storage.getUser(partner.userId);
          return {
            ...partner,
            user,
          };
        })
      );
      
      res.json(partnersWithUsers);
    } catch (error) {
      console.error("Error fetching partners:", error);
      res.status(500).json({ message: "Failed to fetch partners" });
    }
  });

  // Partner Application routes
  app.post('/api/applications/public', async (req, res) => {
    try {
      const { email, firstName, lastName, ...rest } = req.body;
      
      if (!email || !firstName || !lastName) {
        return res.status(400).json({ message: "Email, first name, and last name are required" });
      }

      // Check if user exists, create if not
      let user = await storage.getUserByEmail(email);
      if (!user) {
        user = await storage.upsertUser({
          id: undefined,
          email,
          firstName,
          lastName,
          profileImageUrl: null,
        });
      }

      // Validate and create application
      const validatedData = insertPartnerApplicationSchema.parse({
        ...rest,
        userId: user.id,
      });

      const application = await storage.createApplication(validatedData);
      res.status(201).json(application);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid request data", errors: error.errors });
      }
      console.error("Error creating application:", error);
      res.status(500).json({ message: "Failed to create application" });
    }
  });

  app.post('/api/applications', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      
      // Validate request body
      const validatedData = insertPartnerApplicationSchema.parse({
        ...req.body,
        userId,
      });

      const application = await storage.createApplication(validatedData);
      res.status(201).json(application);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid request data", errors: error.errors });
      }
      console.error("Error creating application:", error);
      res.status(500).json({ message: "Failed to create application" });
    }
  });

  app.get('/api/applications', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const applications = await storage.getUserApplications(userId);
      res.json(applications);
    } catch (error) {
      console.error("Error fetching applications:", error);
      res.status(500).json({ message: "Failed to fetch applications" });
    }
  });

  // Dashboard route
  app.get('/api/dashboard', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      
      // Get partner data
      const partner = await storage.getPartner(userId);
      if (!partner) {
        return res.status(404).json({ message: "Partner not found" });
      }

      // Get profits
      const profits = await storage.getPartnerProfits(partner.id);

      // Get projects assigned to this partner
      const allProjects = await storage.getAllProjects();
      const assignedProjects = allProjects.filter(p => p.assignedPartnerId === partner.id);

      // Get maintenance logs for assigned projects
      const maintenanceLogs = [];
      for (const project of assignedProjects) {
        const logs = await storage.getProjectMaintenanceLogs(project.id);
        maintenanceLogs.push(...logs);
      }

      // Sort maintenance logs by date
      maintenanceLogs.sort((a, b) => {
        const dateA = a.createdAt ? new Date(a.createdAt).getTime() : 0;
        const dateB = b.createdAt ? new Date(b.createdAt).getTime() : 0;
        return dateB - dateA;
      });

      // Get user performance stats for assigned projects
      const stats = [];
      for (const project of assignedProjects) {
        const projectStats = await storage.getProjectStats(project.id);
        if (projectStats) {
          stats.push(projectStats);
        }
      }

      res.json({
        partner,
        profits,
        maintenanceLogs,
        stats,
      });
    } catch (error) {
      console.error("Error fetching dashboard data:", error);
      res.status(500).json({ message: "Failed to fetch dashboard data" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
