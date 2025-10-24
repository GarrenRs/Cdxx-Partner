import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ArrowRight, Layers } from 'lucide-react';
import { useLanguage } from '@/i18n';
import { Link } from 'wouter';
import type { Project } from '@shared/schema';

export default function Projects() {
  const { t, language, dir } = useLanguage();

  const { data: projects, isLoading } = useQuery<Project[]>({
    queryKey: ['/api/projects'],
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'available':
        return 'bg-green-500/10 text-green-500 border-green-500/20';
      case 'assigned':
        return 'bg-blue-500/10 text-blue-500 border-blue-500/20';
      case 'archived':
        return 'bg-gray-500/10 text-gray-500 border-gray-500/20';
      default:
        return 'bg-muted/10 text-muted-foreground border-muted/20';
    }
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
            {t('projects.title')}
          </h1>
          <p className="text-xl text-muted-foreground">
            {t('projects.subtitle')}
          </p>
        </motion.div>

        {/* Projects Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[...Array(6)].map((_, i) => (
              <Card key={i} className="p-6 animate-pulse">
                <div className="h-48 bg-muted rounded-md mb-4"></div>
                <div className="h-6 bg-muted rounded w-3/4 mb-3"></div>
                <div className="h-4 bg-muted rounded w-full mb-2"></div>
                <div className="h-4 bg-muted rounded w-2/3"></div>
              </Card>
            ))}
          </div>
        ) : projects && projects.length > 0 ? (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {projects.map((project) => (
              <motion.div key={project.id} variants={itemVariants}>
                <Card className="group h-full flex flex-col backdrop-blur-xl bg-card/50 border-card-border hover-elevate transition-all duration-300 overflow-hidden">
                  {/* Project Thumbnail */}
                  <div className="relative h-48 bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-t from-card/90 to-transparent"></div>
                    <Layers className="h-16 w-16 text-primary/40" />
                    {project.status === 'available' && (
                      <div className="absolute top-4 right-4">
                        <Badge className={getStatusColor(project.status)} data-testid={`badge-status-${project.id}`}>
                          {t(`projects.status.${project.status}`)}
                        </Badge>
                      </div>
                    )}
                  </div>

                  {/* Content */}
                  <div className="flex flex-col flex-1 p-6">
                    <h3 className="text-2xl font-semibold text-foreground mb-3 line-clamp-2" data-testid={`text-project-name-${project.id}`}>
                      {language === 'ar' ? project.nameAr : project.nameEn}
                    </h3>
                    <p className="text-muted-foreground mb-4 line-clamp-2 flex-1" data-testid={`text-project-description-${project.id}`}>
                      {language === 'ar' ? project.descriptionAr : project.descriptionEn}
                    </p>

                    {/* Tech Stack */}
                    <div className="mb-4">
                      <p className="text-xs font-medium text-muted-foreground mb-2">{t('projects.card.techStack')}</p>
                      <div className="flex flex-wrap gap-2">
                        {project.techStack.slice(0, 3).map((tech, index) => (
                          <Badge key={index} variant="secondary" className="text-xs" data-testid={`badge-tech-${project.id}-${index}`}>
                            {tech}
                          </Badge>
                        ))}
                        {project.techStack.length > 3 && (
                          <Badge variant="secondary" className="text-xs">
                            +{project.techStack.length - 3}
                          </Badge>
                        )}
                      </div>
                    </div>

                    {/* Learn More Button */}
                    <Link href={`/projects/${project.id}`}>
                      <Button variant="outline" className="w-full" data-testid={`button-learn-more-${project.id}`}>
                        {t('projects.card.learnMore')}
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </Link>
                  </div>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <div className="text-center py-20">
            <Layers className="h-20 w-20 text-muted-foreground/20 mx-auto mb-4" />
            <p className="text-xl text-muted-foreground" data-testid="text-no-projects">
              {t('projects.empty')}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
