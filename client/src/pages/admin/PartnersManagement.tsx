
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Users, Search, Plus, Star, Briefcase, DollarSign } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { AdminSidebar } from '@/components/AdminSidebar';
import { useState } from 'react';

export default function PartnersManagement() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [searchQuery, setSearchQuery] = useState('');

  // هنا سنقوم بجلب بيانات الشركاء لاحقاً
  const partners: any[] = [];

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
            <h1 className="text-4xl font-bold text-foreground mb-2">إدارة الشركاء</h1>
            <p className="text-muted-foreground">إدارة ومتابعة جميع الشركاء النشطين</p>
          </motion.div>

          <Card className="p-6 backdrop-blur-xl bg-card/80 border-2 border-primary/10 shadow-xl">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3 flex-1 max-w-md">
                <div className="relative flex-1">
                  <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="البحث عن شريك..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pr-10"
                  />
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Badge variant="secondary" className="text-sm px-3 py-1">
                  {partners.length} شريك نشط
                </Badge>
                <Button className="bg-gradient-to-r from-primary to-primary/80">
                  <Plus className="ml-2 h-4 w-4" />
                  إضافة شريك
                </Button>
              </div>
            </div>

            <Tabs defaultValue="all" className="w-full">
              <TabsList className="grid w-full max-w-md grid-cols-4 mb-6">
                <TabsTrigger value="all">الكل</TabsTrigger>
                <TabsTrigger value="level_3">المستوى 3</TabsTrigger>
                <TabsTrigger value="level_2">المستوى 2</TabsTrigger>
                <TabsTrigger value="level_1">المستوى 1</TabsTrigger>
              </TabsList>

              <TabsContent value="all" className="space-y-4">
                {partners.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {/* سيتم عرض الشركاء هنا */}
                  </div>
                ) : (
                  <div className="text-center py-16">
                    <Users className="h-16 w-16 text-muted-foreground/30 mx-auto mb-4" />
                    <p className="text-muted-foreground mb-2">لا يوجد شركاء حالياً</p>
                    <p className="text-sm text-muted-foreground">
                      قم بالموافقة على طلبات الشراكة لإضافة شركاء جدد
                    </p>
                  </div>
                )}
              </TabsContent>

              <TabsContent value="level_3">
                <div className="text-center py-16">
                  <Star className="h-16 w-16 text-yellow-500/30 mx-auto mb-4" />
                  <p className="text-muted-foreground">لا يوجد شركاء في المستوى 3</p>
                </div>
              </TabsContent>

              <TabsContent value="level_2">
                <div className="text-center py-16">
                  <Star className="h-16 w-16 text-blue-500/30 mx-auto mb-4" />
                  <p className="text-muted-foreground">لا يوجد شركاء في المستوى 2</p>
                </div>
              </TabsContent>

              <TabsContent value="level_1">
                <div className="text-center py-16">
                  <Star className="h-16 w-16 text-green-500/30 mx-auto mb-4" />
                  <p className="text-muted-foreground">لا يوجد شركاء في المستوى 1</p>
                </div>
              </TabsContent>
            </Tabs>
          </Card>
        </div>
      </div>
    </div>
  );
}
