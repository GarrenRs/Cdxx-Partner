import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Users, Briefcase, TrendingUp } from 'lucide-react';
import { useLanguage } from '@/i18n';
import type { Partner, User } from '@shared/schema';
import { format } from 'date-fns';

type PartnerWithUser = Partner & { user: User };

export default function Partners() {
  const { t, dir } = useLanguage();

  const { data: partners, isLoading } = useQuery<PartnerWithUser[]>({
    queryKey: ['/api/partners'],
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: { opacity: 1, scale: 1 },
  };

  const getLevelBadgeColor = (level: string) => {
    switch (level) {
      case 'level_3':
        return 'bg-primary/20 text-primary border-primary/30';
      case 'level_2':
        return 'bg-blue-500/20 text-blue-500 border-blue-500/30';
      case 'level_1':
        return 'bg-green-500/20 text-green-500 border-green-500/30';
      default:
        return 'bg-muted/20 text-muted-foreground border-muted/30';
    }
  };

  const getLevelLabel = (level: string) => {
    return level.replace('level_', 'Level ');
  };

  return (
    <div className="min-h-screen bg-background pt-32 pb-20" dir={dir}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-4">
            {t('partners.title')}
          </h1>
          <p className="text-xl text-muted-foreground">
            {t('partners.subtitle')}
          </p>
        </motion.div>

        {/* Partners Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <Card key={i} className="p-6 animate-pulse">
                <div className="flex flex-col items-center">
                  <div className="w-24 h-24 rounded-full bg-muted mb-4"></div>
                  <div className="h-5 bg-muted rounded w-3/4 mb-2"></div>
                  <div className="h-4 bg-muted rounded w-1/2"></div>
                </div>
              </Card>
            ))}
          </div>
        ) : partners && partners.length > 0 ? (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {partners.map((partner) => {
              const fullName = [partner.user.firstName, partner.user.lastName].filter(Boolean).join(' ') || 'Partner';
              const initials = fullName.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);

              return (
                <motion.div key={partner.id} variants={itemVariants}>
                  <Card className="p-6 h-full flex flex-col items-center text-center backdrop-blur-xl bg-card/50 border-card-border hover-elevate transition-all duration-300">
                    {/* Avatar */}
                    <div className="relative mb-4">
                      <Avatar className="w-24 h-24 border-2 border-primary" data-testid={`avatar-partner-${partner.id}`}>
                        <AvatarImage src={partner.user.profileImageUrl || undefined} className="object-cover" />
                        <AvatarFallback className="text-2xl font-semibold bg-primary/10 text-primary">
                          {initials}
                        </AvatarFallback>
                      </Avatar>
                      {/* Level Badge */}
                      <div className="absolute -bottom-2 -right-2">
                        <Badge className={getLevelBadgeColor(partner.level)} data-testid={`badge-level-${partner.id}`}>
                          {getLevelLabel(partner.level)}
                        </Badge>
                      </div>
                    </div>

                    {/* Name */}
                    <h3 className="text-lg font-semibold text-foreground mb-1" data-testid={`text-partner-name-${partner.id}`}>
                      {fullName}
                    </h3>

                    {/* Company */}
                    {partner.companyName && (
                      <p className="text-sm text-muted-foreground mb-4" data-testid={`text-company-${partner.id}`}>
                        {partner.companyName}
                      </p>
                    )}

                    {/* Stats */}
                    <div className="w-full space-y-2 mt-auto pt-4 border-t border-border">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground flex items-center gap-1">
                          <Briefcase className="h-3.5 w-3.5" />
                          {t('partners.activeProjects')}
                        </span>
                        <span className="font-semibold text-foreground" data-testid={`text-active-projects-${partner.id}`}>
                          {partner.activeProjects}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground flex items-center gap-1">
                          <TrendingUp className="h-3.5 w-3.5" />
                          {t('partners.joinedDate')}
                        </span>
                        <span className="font-semibold text-foreground" data-testid={`text-joined-date-${partner.id}`}>
                          {partner.joinedAt ? format(new Date(partner.joinedAt), 'MMM yyyy') : 'N/A'}
                        </span>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              );
            })}
          </motion.div>
        ) : (
          <div className="text-center py-20">
            <Users className="h-20 w-20 text-muted-foreground/20 mx-auto mb-4" />
            <p className="text-xl text-muted-foreground" data-testid="text-no-partners">
              {t('partners.empty')}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
