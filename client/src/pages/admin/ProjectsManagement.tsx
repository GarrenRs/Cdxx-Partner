
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Eye, Briefcase, Plus, Edit, Trash2, Search } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { AdminSidebar } from '@/components/AdminSidebar';
import type { Project } from '@shared/schema';
import { useState } from 'react';

export default function ProjectsManagement() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [searchQuery, setSearchQuery] = useState('');
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);

  const { data: projects } = useQuery<Project[]>({
    queryKey: ['/api/admin/projects'],
  });

  const filteredProjects = projects?.filter(p => 
    p.nameAr.includes(searchQuery) || p.nameEn.includes(searchQuery)
  );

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
            <h1 className="text-4xl font-bold text-foreground mb-2">إدارة المشاريع</h1>
            <p className="text-muted-foreground">إدارة وتتبع جميع المشاريع المتاحة</p>
          </motion.div>

          <Card className="p-6 backdrop-blur-xl bg-card/80 border-2 border-primary/10 shadow-xl">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3 flex-1 max-w-md">
                <div className="relative flex-1">
                  <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="البحث عن مشروع..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pr-10"
                  />
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Badge variant="secondary" className="text-sm px-3 py-1">
                  {projects?.length || 0} مشروع
                </Badge>
                <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
                  <DialogTrigger asChild>
                    <Button className="bg-gradient-to-r from-primary to-primary/80">
                      <Plus className="ml-2 h-4 w-4" />
                      إضافة مشروع جديد
                    </Button>
                  </DialogTrigger>
                  <DialogContent dir="rtl">
                    <DialogHeader>
                      <DialogTitle>إضافة مشروع جديد</DialogTitle>
                    </DialogHeader>
                    <div className="space-y-4">
                      <p className="text-sm text-muted-foreground">قريباً...</p>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredProjects && filteredProjects.length > 0 ? (
                filteredProjects.map((project, index) => (
                  <motion.div
                    key={project.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <Card className="p-5 backdrop-blur-xl bg-gradient-to-br from-card to-card/50 border-2 border-border/50 hover:border-primary/30 transition-all hover:shadow-xl h-full">
                      <div className="flex items-start justify-between mb-3">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center">
                          <Briefcase className="h-6 w-6 text-primary-foreground" />
                        </div>
                        <Badge variant={project.status === 'available' ? 'default' : project.status === 'assigned' ? 'secondary' : 'outline'}>
                          {project.status === 'available' ? 'متاح' : project.status === 'assigned' ? 'مُسند' : 'مؤرشف'}
                        </Badge>
                      </div>
                      <h3 className="font-bold text-foreground mb-2 text-lg">
                        {project.nameAr}
                      </h3>
                      <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
                        {project.descriptionAr}
                      </p>
                      <div className="flex flex-wrap gap-1 mb-4">
                        {project.techStack.slice(0, 3).map((tech, idx) => (
                          <Badge key={idx} variant="outline" className="text-xs">
                            {tech}
                          </Badge>
                        ))}
                        {project.techStack.length > 3 && (
                          <Badge variant="outline" className="text-xs">
                            +{project.techStack.length - 3}
                          </Badge>
                        )}
                      </div>
                      <div className="flex gap-2 mt-auto pt-3 border-t border-border/50">
                        <Button variant="outline" size="sm" className="flex-1">
                          <Eye className="ml-1 h-3 w-3" />
                          عرض
                        </Button>
                        <Button variant="outline" size="sm" className="flex-1">
                          <Edit className="ml-1 h-3 w-3" />
                          تعديل
                        </Button>
                        <Button variant="outline" size="sm">
                          <Trash2 className="h-3 w-3" />
                        </Button>
                      </div>
                    </Card>
                  </motion.div>
                ))
              ) : (
                <div className="text-center py-16 col-span-full">
                  <Briefcase className="h-16 w-16 text-muted-foreground/30 mx-auto mb-4" />
                  <p className="text-muted-foreground">
                    {searchQuery ? 'لا توجد نتائج للبحث' : 'لا توجد مشاريع'}
                  </p>
                </div>
              )}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
