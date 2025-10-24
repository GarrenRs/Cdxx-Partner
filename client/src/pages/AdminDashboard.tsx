import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Eye,
  Users,
  Briefcase,
  FileText,
  TrendingUp,
  CheckCircle,
  XCircle,
  Clock,
  Activity,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useLocation } from "wouter";
import { apiRequest } from "@/lib/queryClient";
import { AdminSidebar } from "@/components/AdminSidebar";
import type { PartnerApplication, Project } from "@shared/schema";

type AdminStats = {
  totalVisitors: number;
  todayVisitors: number;
  totalApplications: number;
  pendingApplications: number;
  totalProjects: number;
};

export default function AdminDashboard() {
  const { toast } = useToast();
  const [location] = useLocation();
  const queryClient = useQueryClient();

  const { data: stats } = useQuery<AdminStats>({
    queryKey: ["/api/admin/stats"],
  });

  const { data: applications } = useQuery<PartnerApplication[]>({
    queryKey: ["/api/admin/applications"],
  });

  const { data: projects } = useQuery<Project[]>({
    queryKey: ["/api/admin/projects"],
  });

  const updateApplicationMutation = useMutation({
    mutationFn: async ({ id, status }: { id: string; status: string }) => {
      await apiRequest("PATCH", `/api/admin/applications/${id}`, { status });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/applications"] });
      queryClient.invalidateQueries({ queryKey: ["/api/admin/stats"] });
      toast({
        title: "تم التحديث بنجاح",
        description: "تم تحديث حالة الطلب",
      });
    },
  });

  const statsCards = [
    {
      icon: Eye,
      label: "إجمالي الزوار",
      value: stats?.totalVisitors || 0,
      subValue: `${stats?.todayVisitors || 0} اليوم`,
      gradient: "from-blue-500 to-cyan-500",
      bgGradient: "from-blue-500/10 to-cyan-500/10",
    },
    {
      icon: FileText,
      label: "طلبات الشراكة",
      value: stats?.totalApplications || 0,
      subValue: `${stats?.pendingApplications || 0} قيد الانتظار`,
      gradient: "from-yellow-500 to-orange-500",
      bgGradient: "from-yellow-500/10 to-orange-500/10",
    },
    {
      icon: Briefcase,
      label: "المشاريع",
      value: stats?.totalProjects || 0,
      subValue: "مشروع نشط",
      gradient: "from-green-500 to-emerald-500",
      bgGradient: "from-green-500/10 to-emerald-500/10",
    },
    {
      icon: Users,
      label: "الشركاء",
      value: 0,
      subValue: "شريك نشط",
      gradient: "from-purple-500 to-pink-500",
      bgGradient: "from-purple-500/10 to-pink-500/10",
    },
  ];

  return (
    <div
      className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5"
      dir="rtl"
    >
      <AdminSidebar />
      <div className="md:mr-72">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-8"
            >
              <h1 className="text-4xl font-bold text-foreground mb-2">
                مرحباً بك 👋
              </h1>
              <p className="text-muted-foreground">
                نظرة عامة على منصة CODEXX للشراكات
              </p>
            </motion.div>

            {/* الإحصائيات */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {statsCards.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Card
                      className={`p-6 backdrop-blur-xl bg-gradient-to-br ${stat.bgGradient} border-2 border-primary/10 hover:border-primary/30 transition-all duration-300 hover:shadow-xl`}
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div
                          className={`w-14 h-14 rounded-xl bg-gradient-to-br ${stat.gradient} flex items-center justify-center shadow-lg`}
                        >
                          <Icon className="h-7 w-7 text-white" />
                        </div>
                        <TrendingUp className="h-5 w-5 text-green-500" />
                      </div>
                      <div className="text-4xl font-bold text-foreground mb-2">
                        {stat.value.toLocaleString()}
                      </div>
                      <div className="text-sm font-semibold text-foreground/80 mb-1">
                        {stat.label}
                      </div>
                      <div className="text-xs text-muted-foreground flex items-center gap-1">
                        <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                        {stat.subValue}
                      </div>
                    </Card>
                  </motion.div>
                );
              })}
            </div>

            {/* آخر النشاطات */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
              <Card className="p-6 backdrop-blur-xl bg-card/80 border-2 border-primary/10">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-bold text-foreground flex items-center gap-2">
                    <Activity className="h-5 w-5 text-primary" />
                    آخر الطلبات
                  </h2>
                  <Badge variant="secondary">{applications?.length || 0}</Badge>
                </div>
                <div className="space-y-3">
                  {applications?.slice(0, 5).map((app) => (
                    <div
                      key={app.id}
                      className="flex items-center justify-between p-3 border border-border/50 rounded-lg hover:bg-muted/50 transition-colors"
                    >
                      <div>
                        <div className="font-medium text-foreground">
                          {app.phoneNumber}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          {app.experienceYears} سنوات خبرة
                        </div>
                      </div>
                      <Badge
                        variant={
                          app.status === "pending"
                            ? "secondary"
                            : app.status === "approved"
                              ? "default"
                              : "destructive"
                        }
                      >
                        {app.status === "pending"
                          ? "قيد الانتظار"
                          : app.status === "approved"
                            ? "موافق"
                            : "مرفوض"}
                      </Badge>
                    </div>
                  ))}
                </div>
              </Card>

              <Card className="p-6 backdrop-blur-xl bg-card/80 border-2 border-primary/10">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-bold text-foreground flex items-center gap-2">
                    <Briefcase className="h-5 w-5 text-primary" />
                    آخر المشاريع
                  </h2>
                  <Badge variant="secondary">{projects?.length || 0}</Badge>
                </div>
                <div className="space-y-3">
                  {projects?.slice(0, 5).map((project) => (
                    <div
                      key={project.id}
                      className="flex items-center justify-between p-3 border border-border/50 rounded-lg hover:bg-muted/50 transition-colors"
                    >
                      <div>
                        <div className="font-medium text-foreground">
                          {project.nameAr}
                        </div>
                        <div className="text-xs text-muted-foreground line-clamp-1">
                          {project.descriptionAr}
                        </div>
                      </div>
                      <Badge
                        variant={
                          project.status === "available"
                            ? "default"
                            : "secondary"
                        }
                      >
                        {project.status === "available"
                          ? "متاح"
                          : project.status}
                      </Badge>
                    </div>
                  ))}
                </div>
              </Card>
            </div>

            {/* طلبات الشراكة */}
            <div className="space-y-6 mb-8">
              <Card className="p-6 backdrop-blur-xl bg-card/80 border-2 border-primary/10 shadow-xl">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-foreground">
                    طلبات الشراكة
                  </h2>
                  <Badge variant="secondary" className="text-sm px-3 py-1">
                    {applications?.length || 0} طلب
                  </Badge>
                </div>
                <Tabs defaultValue="all" className="w-full">
                  <TabsList className="grid w-full max-w-md grid-cols-4 mb-6">
                    <TabsTrigger value="all">الكل</TabsTrigger>
                    <TabsTrigger value="pending">قيد الانتظار</TabsTrigger>
                    <TabsTrigger value="approved">موافق</TabsTrigger>
                    <TabsTrigger value="rejected">مرفوض</TabsTrigger>
                  </TabsList>

                  <TabsContent value="all">{/* محتوى الطلبات */}</TabsContent>
                </Tabs>
              </Card>
            </div>

            {/* إدارة المشاريع */}
            <div className="space-y-6 mb-8">
              <Card className="p-6 backdrop-blur-xl bg-card/80 border-2 border-primary/10 shadow-xl">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-foreground">
                    إدارة المشاريع
                  </h2>
                  <div className="flex items-center gap-3">
                    <Badge variant="secondary" className="text-sm px-3 py-1">
                      {projects?.length || 0} مشروع
                    </Badge>
                    <Button className="bg-gradient-to-r from-primary to-primary/80">
                      <Briefcase className="ml-2 h-4 w-4" />
                      إضافة مشروع جديد
                    </Button>
                  </div>
                </div>
              </Card>
            </div>

            {/* إدارة الشركاء */}
            <div className="space-y-6">
              <Card className="p-6 backdrop-blur-xl bg-card/80 border-2 border-primary/10 shadow-xl">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-foreground">
                    إدارة الشركاء
                  </h2>
                  <div className="flex items-center gap-3">
                    <Badge variant="secondary" className="text-sm px-3 py-1">
                      0 شريك نشط
                    </Badge>
                    <Button className="bg-gradient-to-r from-primary to-primary/80">
                      <Users className="ml-2 h-4 w-4" />
                      إضافة شريك
                    </Button>
                  </div>
                </div>
              </Card>
            </div>
          </>
        </div>
      </div>
    </div>
  );
}
