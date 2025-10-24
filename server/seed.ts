import { db } from "./db";
import { projects, partners, profits, maintenanceLogs, userPerformanceStats } from "@shared/schema";

async function seed() {
  console.log("Seeding database...");

  // Create sample projects
  const sampleProjects = [
    {
      nameEn: "E-Commerce Platform",
      nameAr: "منصة التجارة الإلكترونية",
      descriptionEn: "A modern e-commerce platform with advanced features including real-time inventory management, integrated payment processing, and comprehensive analytics dashboard. Built for scale with microservices architecture.",
      descriptionAr: "منصة تجارة إلكترونية حديثة مع ميزات متقدمة تشمل إدارة المخزون في الوقت الفعلي ومعالجة الدفع المتكاملة ولوحة تحليلات شاملة. مصممة للتوسع مع بنية الخدمات الصغيرة.",
      techStack: ["React", "Node.js", "PostgreSQL", "Redis", "Stripe"],
      requirementsEn: "• 5+ years of e-commerce experience\n• Strong knowledge of payment integration\n• Experience with high-traffic applications\n• Team management skills",
      requirementsAr: "• خبرة أكثر من 5 سنوات في التجارة الإلكترونية\n• معرفة قوية بتكامل الدفع\n• خبرة في تطبيقات حركة المرور العالية\n• مهارات إدارة الفريق",
      status: "available" as const,
    },
    {
      nameEn: "Mobile Fitness App",
      nameAr: "تطبيق اللياقة البدنية المحمول",
      descriptionEn: "Cross-platform mobile application for fitness tracking, workout planning, and nutrition management. Features include AI-powered workout recommendations, social features, and integration with wearable devices.",
      descriptionAr: "تطبيق محمول متعدد المنصات لتتبع اللياقة البدنية وتخطيط التمارين وإدارة التغذية. تشمل الميزات توصيات التمارين المدعومة بالذكاء الاصطناعي والميزات الاجتماعية والتكامل مع الأجهزة القابلة للارتداء.",
      techStack: ["React Native", "TypeScript", "Firebase", "TensorFlow"],
      requirementsEn: "• Mobile app development expertise\n• Experience with health/fitness apps\n• Understanding of wearable device integration\n• UI/UX design skills",
      requirementsAr: "• خبرة في تطوير تطبيقات الهاتف المحمول\n• خبرة في تطبيقات الصحة واللياقة\n• فهم تكامل الأجهزة القابلة للارتداء\n• مهارات تصميم واجهة/تجربة المستخدم",
      status: "available" as const,
    },
    {
      nameEn: "SaaS Analytics Platform",
      nameAr: "منصة تحليلات SaaS",
      descriptionEn: "Enterprise-grade analytics platform providing real-time insights, custom reporting, and data visualization. Supports multiple data sources with advanced security features and role-based access control.",
      descriptionAr: "منصة تحليلات على مستوى المؤسسات توفر رؤى في الوقت الفعلي وتقارير مخصصة وتصور البيانات. تدعم مصادر بيانات متعددة مع ميزات أمان متقدمة والتحكم في الوصول على أساس الدور.",
      techStack: ["Vue.js", "Python", "MongoDB", "Apache Kafka", "Docker"],
      requirementsEn: "• Data engineering background\n• Experience with analytics platforms\n• Knowledge of data visualization\n• DevOps experience preferred",
      requirementsAr: "• خلفية هندسة البيانات\n• خبرة في منصات التحليلات\n• معرفة تصور البيانات\n• خبرة DevOps مفضلة",
      status: "available" as const,
    },
    {
      nameEn: "Real Estate Marketplace",
      nameAr: "سوق العقارات",
      descriptionEn: "Comprehensive real estate platform connecting buyers, sellers, and agents. Features include virtual tours, mortgage calculators, AI-powered property recommendations, and integrated CRM system.",
      descriptionAr: "منصة عقارية شاملة تربط بين المشترين والبائعين والوكلاء. تشمل الميزات الجولات الافتراضية وحاسبات الرهن العقاري وتوصيات العقارات المدعومة بالذكاء الاصطناعي ونظام CRM متكامل.",
      techStack: ["Next.js", "GraphQL", "PostgreSQL", "AWS", "Mapbox"],
      requirementsEn: "• Real estate domain knowledge\n• Experience with location-based services\n• Strong database design skills\n• API integration expertise",
      requirementsAr: "• معرفة مجال العقارات\n• خبرة في الخدمات القائمة على الموقع\n• مهارات قوية في تصميم قاعدة البيانات\n• خبرة تكامل API",
      status: "available" as const,
    },
    {
      nameEn: "Education Learning Management System",
      nameAr: "نظام إدارة التعليم",
      descriptionEn: "Complete LMS solution for online education with live classes, interactive assignments, progress tracking, and certification. Supports multiple languages and accessibility standards.",
      descriptionAr: "حل LMS كامل للتعليم عبر الإنترنت مع فصول مباشرة ومهام تفاعلية وتتبع التقدم والشهادات. يدعم لغات متعددة ومعايير إمكانية الوصول.",
      techStack: ["Angular", "Java Spring Boot", "MySQL", "WebRTC", "S3"],
      requirementsEn: "• EdTech experience\n• Video streaming knowledge\n• Understanding of accessibility standards\n• Experience with content management",
      requirementsAr: "• خبرة في تكنولوجيا التعليم\n• معرفة بث الفيديو\n• فهم معايير إمكانية الوصول\n• خبرة في إدارة المحتوى",
      status: "available" as const,
    },
    {
      nameEn: "Healthcare Telemedicine Platform",
      nameAr: "منصة الرعاية الصحية عن بعد",
      descriptionEn: "HIPAA-compliant telemedicine platform enabling virtual consultations, prescription management, and electronic health records. Includes appointment scheduling and secure messaging.",
      descriptionAr: "منصة طبية عن بعد متوافقة مع HIPAA تتيح الاستشارات الافتراضية وإدارة الوصفات الطبية والسجلات الصحية الإلكترونية. تشمل جدولة المواعيد والمراسلة الآمنة.",
      techStack: ["React", "Node.js", "PostgreSQL", "WebRTC", "AWS Healthcare"],
      requirementsEn: "• Healthcare compliance knowledge\n• Security and privacy expertise\n• Experience with video conferencing\n• Understanding of HIPAA regulations",
      requirementsAr: "• معرفة بالامتثال الصحي\n• خبرة في الأمان والخصوصية\n• خبرة في مؤتمرات الفيديو\n• فهم لوائح HIPAA",
      status: "assigned" as const,
    },
  ];

  try {
    // Insert projects
    for (const project of sampleProjects) {
      await db.insert(projects).values(project);
    }
    console.log(`✓ Created ${sampleProjects.length} sample projects`);

    // Create sample maintenance logs
    const allProjects = await db.select().from(projects);
    for (const project of allProjects.slice(0, 3)) {
      await db.insert(maintenanceLogs).values([
        {
          projectId: project.id,
          titleEn: "Security Update",
          titleAr: "تحديث أمني",
          descriptionEn: "Applied latest security patches and updated dependencies to address potential vulnerabilities.",
          descriptionAr: "تم تطبيق أحدث تصحيحات الأمان وتحديث التبعيات لمعالجة الثغرات الأمنية المحتملة.",
          type: "security",
          performedBy: "CODEXX Team",
        },
        {
          projectId: project.id,
          titleEn: "Performance Optimization",
          titleAr: "تحسين الأداء",
          descriptionEn: "Optimized database queries and implemented caching strategies to improve response times by 40%.",
          descriptionAr: "تم تحسين استعلامات قاعدة البيانات وتنفيذ استراتيجيات التخزين المؤقت لتحسين أوقات الاستجابة بنسبة 40٪.",
          type: "performance",
          performedBy: "CODEXX Team",
        },
      ]);
    }
    console.log("✓ Created sample maintenance logs");

    // Create sample performance stats
    for (const project of allProjects.slice(0, 3)) {
      await db.insert(userPerformanceStats).values({
        projectId: project.id,
        totalUsers: Math.floor(Math.random() * 5000) + 1000,
        activeUsers: Math.floor(Math.random() * 2000) + 500,
        newUsersThisMonth: Math.floor(Math.random() * 300) + 50,
        monthlyGrowthPercentage: (Math.random() * 20 + 5).toFixed(2),
      });
    }
    console.log("✓ Created sample performance stats");

    console.log("✅ Database seeded successfully!");
  } catch (error) {
    console.error("❌ Error seeding database:", error);
    throw error;
  }
}

seed().catch(console.error);
