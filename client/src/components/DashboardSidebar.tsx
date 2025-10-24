
import { Link, useRoute } from 'wouter';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useAuth } from '@/hooks/useAuth';
import { useLanguage } from '@/i18n';
import {
  LayoutDashboard,
  Briefcase,
  DollarSign,
  FileText,
  Settings,
  LogOut,
  Menu,
  X
} from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/lib/utils';

export function DashboardSidebar() {
  const { t, language } = useLanguage();
  const { user } = useAuth();
  const [, params] = useRoute('/dashboard/:section?');
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const fullName = user ? [user.firstName, user.lastName].filter(Boolean).join(' ') || 'Partner' : 'Partner';
  const initials = fullName.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);

  const menuItems = [
    { icon: LayoutDashboard, label: t('dashboard.menu.overview'), href: '/dashboard', section: undefined },
    { icon: Briefcase, label: t('dashboard.menu.projects'), href: '/dashboard/projects', section: 'projects' },
    { icon: DollarSign, label: t('dashboard.menu.profits'), href: '/dashboard/profits', section: 'profits' },
    { icon: FileText, label: t('dashboard.menu.applications'), href: '/dashboard/applications', section: 'applications' },
    { icon: Settings, label: t('dashboard.menu.settings'), href: '/dashboard/settings', section: 'settings' },
  ];

  const currentSection = params?.section;

  const SidebarContent = () => (
    <>
      {/* Profile Section */}
      <div className="p-6 border-b border-border">
        <div className="flex items-center gap-3">
          <Avatar className="w-12 h-12 border-2 border-primary">
            <AvatarImage src={user?.profileImageUrl || undefined} />
            <AvatarFallback className="bg-primary/10 text-primary font-semibold">
              {initials}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <p className="font-semibold text-foreground truncate">{fullName}</p>
            <p className="text-xs text-muted-foreground truncate">{user?.email}</p>
          </div>
        </div>
      </div>

      {/* Navigation Menu */}
      <nav className="flex-1 p-4 space-y-1">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentSection === item.section;
          
          return (
            <Link key={item.href} href={item.href}>
              <motion.div
                whileHover={{ x: 4 }}
                whileTap={{ scale: 0.98 }}
              >
                <Button
                  variant={isActive ? 'default' : 'ghost'}
                  className={cn(
                    'w-full justify-start gap-3 h-11',
                    isActive && 'bg-primary text-primary-foreground'
                  )}
                  onClick={() => setIsMobileOpen(false)}
                >
                  <Icon className="h-5 w-5" />
                  <span>{item.label}</span>
                </Button>
              </motion.div>
            </Link>
          );
        })}
      </nav>

      {/* Logout Button */}
      <div className="p-4 border-t border-border">
        <Button
          variant="ghost"
          className="w-full justify-start gap-3 h-11 text-destructive hover:text-destructive hover:bg-destructive/10"
          onClick={() => window.location.href = '/api/logout'}
        >
          <LogOut className="h-5 w-5" />
          <span>{t('nav.logout')}</span>
        </Button>
      </div>
    </>
  );

  return (
    <>
      {/* Mobile Toggle */}
      <Button
        variant="ghost"
        size="icon"
        className="fixed top-20 left-4 z-50 md:hidden bg-card border border-border"
        onClick={() => setIsMobileOpen(!isMobileOpen)}
      >
        {isMobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </Button>

      {/* Mobile Sidebar */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 bg-background/80 backdrop-blur-sm z-40 md:hidden"
          onClick={() => setIsMobileOpen(false)}
        >
          <motion.aside
            initial={{ x: -300 }}
            animate={{ x: 0 }}
            exit={{ x: -300 }}
            className="fixed left-0 top-0 h-full w-72 bg-card border-r border-border flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <SidebarContent />
          </motion.aside>
        </div>
      )}

      {/* Desktop Sidebar */}
      <aside className="hidden md:flex fixed left-0 top-0 h-full w-72 bg-card border-r border-border flex-col z-30">
        <div className="h-20 flex items-center px-6 border-b border-border">
          <Link href="/">
            <h2 className="text-xl font-bold text-primary">CODEXX Partners</h2>
          </Link>
        </div>
        <SidebarContent />
      </aside>
    </>
  );
}
