
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { FileText, Clock, CheckCircle, XCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { apiRequest } from '@/lib/queryClient';
import { AdminSidebar } from '@/components/AdminSidebar';
import type { PartnerApplication } from '@shared/schema';

export default function ApplicationsManagement() {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: applications } = useQuery<PartnerApplication[]>({
    queryKey: ['/api/admin/applications'],
  });

  const updateApplicationMutation = useMutation({
    mutationFn: async ({ id, status }: { id: string; status: string }) => {
      await apiRequest('PATCH', `/api/admin/applications/${id}`, { status });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/admin/applications'] });
      queryClient.invalidateQueries({ queryKey: ['/api/admin/stats'] });
      toast({
        title: 'تم التحديث بنجاح',
        description: 'تم تحديث حالة الطلب',
      });
    },
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5" dir="rtl">
      <AdminSidebar />
      
      <div className="md:mr-72">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <h1 className="text-4xl font-bold text-foreground mb-2">طلبات الشراكة</h1>
            <p className="text-muted-foreground">مراجعة والموافقة على طلبات الانضمام للشراكة</p>
          </motion.div>

          <Card className="p-6 backdrop-blur-xl bg-card/80 border-2 border-primary/10 shadow-xl">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-foreground">جميع الطلبات</h2>
              <Badge variant="secondary" className="text-sm px-3 py-1">
                {applications?.length || 0} طلب
              </Badge>
            </div>

            <Tabs defaultValue="all" className="w-full">
              <TabsList className="grid w-full max-w-md grid-cols-4 mb-6">
                <TabsTrigger value="all">
                  الكل ({applications?.length || 0})
                </TabsTrigger>
                <TabsTrigger value="pending">
                  قيد الانتظار ({applications?.filter(a => a.status === 'pending').length || 0})
                </TabsTrigger>
                <TabsTrigger value="approved">
                  موافق ({applications?.filter(a => a.status === 'approved').length || 0})
                </TabsTrigger>
                <TabsTrigger value="rejected">
                  مرفوض ({applications?.filter(a => a.status === 'rejected').length || 0})
                </TabsTrigger>
              </TabsList>

              <TabsContent value="all" className="space-y-4">
                {applications && applications.length > 0 ? (
                  applications.map((app, index) => (
                    <motion.div
                      key={app.id}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="flex items-center justify-between p-5 border-2 border-border/50 rounded-xl hover:border-primary/30 transition-all bg-gradient-to-r from-card to-card/50 hover:shadow-lg"
                    >
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center text-primary-foreground font-bold">
                            {app.phoneNumber.charAt(0)}
                          </div>
                          <div>
                            <div className="font-semibold text-foreground">
                              {app.phoneNumber}
                            </div>
                            <div className="text-xs text-muted-foreground">
                              خبرة: {app.experienceYears} سنوات
                              {app.companyName && ` • ${app.companyName}`}
                            </div>
                          </div>
                        </div>
                        {(app.messageAr || app.messageEn) && (
                          <div className="text-sm text-muted-foreground bg-muted/50 p-3 rounded-lg mt-3">
                            {app.messageAr || app.messageEn}
                          </div>
                        )}
                      </div>
                      <div className="flex items-center gap-2 mr-4">
                        <Badge variant={
                          app.status === 'pending' ? 'secondary' :
                          app.status === 'approved' ? 'default' : 'destructive'
                        } className="flex items-center gap-1">
                          {app.status === 'pending' && <Clock className="h-3 w-3" />}
                          {app.status === 'approved' && <CheckCircle className="h-3 w-3" />}
                          {app.status === 'rejected' && <XCircle className="h-3 w-3" />}
                          {app.status === 'pending' ? 'قيد الانتظار' :
                           app.status === 'approved' ? 'موافق عليه' : 'مرفوض'}
                        </Badge>
                        {app.status === 'pending' && (
                          <>
                            <Button
                              size="sm"
                              onClick={() => updateApplicationMutation.mutate({
                                id: app.id,
                                status: 'approved'
                              })}
                              className="bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600"
                            >
                              <CheckCircle className="ml-1 h-4 w-4" />
                              قبول
                            </Button>
                            <Button
                              size="sm"
                              variant="destructive"
                              onClick={() => updateApplicationMutation.mutate({
                                id: app.id,
                                status: 'rejected'
                              })}
                            >
                              <XCircle className="ml-1 h-4 w-4" />
                              رفض
                            </Button>
                          </>
                        )}
                      </div>
                    </motion.div>
                  ))
                ) : (
                  <div className="text-center py-16">
                    <FileText className="h-16 w-16 text-muted-foreground/30 mx-auto mb-4" />
                    <p className="text-muted-foreground">لا توجد طلبات</p>
                  </div>
                )}
              </TabsContent>

              <TabsContent value="pending" className="space-y-4">
                {applications && applications.filter(a => a.status === 'pending').length > 0 ? (
                  applications.filter(a => a.status === 'pending').map((app, index) => (
                    <motion.div
                      key={app.id}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="flex items-center justify-between p-5 border-2 border-yellow-500/20 rounded-xl hover:border-yellow-500/40 transition-all bg-gradient-to-r from-card to-card/50 hover:shadow-lg"
                    >
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-yellow-500 to-yellow-600 flex items-center justify-center text-primary-foreground font-bold">
                            {app.phoneNumber.charAt(0)}
                          </div>
                          <div>
                            <div className="font-semibold text-foreground">
                              {app.phoneNumber}
                            </div>
                            <div className="text-xs text-muted-foreground">
                              خبرة: {app.experienceYears} سنوات
                              {app.companyName && ` • ${app.companyName}`}
                            </div>
                          </div>
                        </div>
                        {(app.messageAr || app.messageEn) && (
                          <div className="text-sm text-muted-foreground bg-muted/50 p-3 rounded-lg mt-3">
                            {app.messageAr || app.messageEn}
                          </div>
                        )}
                      </div>
                      <div className="flex items-center gap-2 mr-4">
                        <Button
                          size="sm"
                          onClick={() => updateApplicationMutation.mutate({
                            id: app.id,
                            status: 'approved'
                          })}
                          className="bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600"
                        >
                          <CheckCircle className="ml-1 h-4 w-4" />
                          قبول
                        </Button>
                        <Button
                          size="sm"
                          variant="destructive"
                          onClick={() => updateApplicationMutation.mutate({
                            id: app.id,
                            status: 'rejected'
                          })}
                        >
                          <XCircle className="ml-1 h-4 w-4" />
                          رفض
                        </Button>
                      </div>
                    </motion.div>
                  ))
                ) : (
                  <div className="text-center py-16">
                    <Clock className="h-16 w-16 text-muted-foreground/30 mx-auto mb-4" />
                    <p className="text-muted-foreground">لا توجد طلبات قيد الانتظار</p>
                  </div>
                )}
              </TabsContent>

              <TabsContent value="approved" className="space-y-4">
                {applications && applications.filter(a => a.status === 'approved').length > 0 ? (
                  applications.filter(a => a.status === 'approved').map((app, index) => (
                    <motion.div
                      key={app.id}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="flex items-center justify-between p-5 border-2 border-green-500/20 rounded-xl bg-gradient-to-r from-card to-card/50"
                    >
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center text-primary-foreground">
                            <CheckCircle className="h-5 w-5" />
                          </div>
                          <div>
                            <div className="font-semibold text-foreground">
                              {app.phoneNumber}
                            </div>
                            <div className="text-xs text-muted-foreground">
                              خبرة: {app.experienceYears} سنوات
                              {app.companyName && ` • ${app.companyName}`}
                            </div>
                          </div>
                        </div>
                      </div>
                      <Badge variant="default" className="flex items-center gap-1">
                        <CheckCircle className="h-3 w-3" />
                        موافق عليه
                      </Badge>
                    </motion.div>
                  ))
                ) : (
                  <div className="text-center py-16">
                    <CheckCircle className="h-16 w-16 text-muted-foreground/30 mx-auto mb-4" />
                    <p className="text-muted-foreground">لا توجد طلبات موافق عليها</p>
                  </div>
                )}
              </TabsContent>

              <TabsContent value="rejected" className="space-y-4">
                {applications && applications.filter(a => a.status === 'rejected').length > 0 ? (
                  applications.filter(a => a.status === 'rejected').map((app, index) => (
                    <motion.div
                      key={app.id}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="flex items-center justify-between p-5 border-2 border-red-500/20 rounded-xl bg-gradient-to-r from-card to-card/50"
                    >
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-red-500 to-red-600 flex items-center justify-center text-primary-foreground">
                            <XCircle className="h-5 w-5" />
                          </div>
                          <div>
                            <div className="font-semibold text-foreground">
                              {app.phoneNumber}
                            </div>
                            <div className="text-xs text-muted-foreground">
                              خبرة: {app.experienceYears} سنوات
                              {app.companyName && ` • ${app.companyName}`}
                            </div>
                          </div>
                        </div>
                      </div>
                      <Badge variant="destructive" className="flex items-center gap-1">
                        <XCircle className="h-3 w-3" />
                        مرفوض
                      </Badge>
                    </motion.div>
                  ))
                ) : (
                  <div className="text-center py-16">
                    <XCircle className="h-16 w-16 text-muted-foreground/30 mx-auto mb-4" />
                    <p className="text-muted-foreground">لا توجد طلبات مرفوضة</p>
                  </div>
                )}
              </TabsContent>
            </Tabs>
          </Card>
        </div>
      </div>
    </div>
  );
}
