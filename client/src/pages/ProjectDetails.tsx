import { useQuery } from '@tanstack/react-query';
import { useRoute, Link } from 'wouter';
import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Layers } from 'lucide-react';
import { useLanguage } from '@/i18n';
import { useAuth } from '@/hooks/useAuth';
import { PartnerApplicationForm } from '@/components/PartnerApplicationForm';
import type { Project } from '@shared/schema';
import { useState } from 'react';

export default function ProjectDetails() {
  const [, params] = useRoute('/projects/:id');
  const { t, language, dir } = useLanguage();
  const { isAuthenticated } = useAuth();
  const [showApplicationForm, setShowApplicationForm] = useState(false);

  const { data: project, isLoading } = useQuery<Project>({
    queryKey: ['/api/projects', params?.id],
    enabled: !!params?.id,
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background pt-32 pb-20">
        <div className="max-w-5xl mx-auto px-6 lg:px-8">
          <div className="animate-pulse">
            <div className="h-10 bg-muted rounded w-1/3 mb-8"></div>
            <div className="h-64 bg-muted rounded mb-8"></div>
            <div className="h-6 bg-muted rounded w-1/2 mb-4"></div>
            <div className="h-4 bg-muted rounded w-full mb-2"></div>
            <div className="h-4 bg-muted rounded w-3/4"></div>
          </div>
        </div>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="min-h-screen bg-background pt-32 pb-20">
        <div className="max-w-5xl mx-auto px-6 lg:px-8 text-center">
          <Layers className="h-20 w-20 text-muted-foreground/20 mx-auto mb-4" />
          <p className="text-xl text-muted-foreground">Project not found</p>
          <Link href="/projects">
            <Button variant="outline" className="mt-6" data-testid="button-back-to-projects">
              <ArrowLeft className="mr-2 h-4 w-4" />
              {t('project.backToProjects')}
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pt-32 pb-20" dir={dir}>
      <div className="max-w-5xl mx-auto px-6 lg:px-8">
        {/* Back Button */}
        <Link href="/projects">
          <Button variant="ghost" className="mb-8 hover-elevate" data-testid="button-back">
            <ArrowLeft className="mr-2 h-4 w-4" />
            {t('project.backToProjects')}
          </Button>
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* Header */}
          <div className="mb-12">
            <div className="flex items-start justify-between gap-4 mb-4">
              <h1 className="text-4xl md:text-5xl font-bold text-foreground" data-testid="text-project-title">
                {language === 'ar' ? project.nameAr : project.nameEn}
              </h1>
              <Badge className={project.status === 'available' ? 'bg-green-500/10 text-green-500' : 'bg-muted'} data-testid="badge-project-status">
                {t(`projects.status.${project.status}`)}
              </Badge>
            </div>
          </div>

          {/* Main Content */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column - Details */}
            <div className="lg:col-span-2 space-y-8">
              {/* Description */}
              <Card className="p-8 backdrop-blur-xl bg-card/50 border-card-border">
                <h2 className="text-2xl font-semibold text-foreground mb-4">{t('project.description')}</h2>
                <p className="text-muted-foreground leading-relaxed whitespace-pre-line" data-testid="text-project-description">
                  {language === 'ar' ? project.descriptionAr : project.descriptionEn}
                </p>
              </Card>

              {/* Requirements */}
              <Card className="p-8 backdrop-blur-xl bg-card/50 border-card-border">
                <h2 className="text-2xl font-semibold text-foreground mb-4">{t('project.requirements')}</h2>
                <div className="text-muted-foreground leading-relaxed whitespace-pre-line" data-testid="text-project-requirements">
                  {language === 'ar' ? project.requirementsAr : project.requirementsEn}
                </div>
              </Card>
            </div>

            {/* Right Column - Tech Stack & CTA */}
            <div className="space-y-6">
              {/* Tech Stack */}
              <Card className="p-6 backdrop-blur-xl bg-card/50 border-card-border sticky top-28">
                <h3 className="text-lg font-semibold text-foreground mb-4">{t('project.techStack')}</h3>
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.techStack.map((tech, index) => (
                    <Badge key={index} variant="secondary" data-testid={`badge-tech-${index}`}>
                      {tech}
                    </Badge>
                  ))}
                </div>

                {/* CTA */}
                {project.status === 'available' && (
                  <Button
                    className="w-full"
                    onClick={() => setShowApplicationForm(true)}
                    data-testid="button-apply-partnership"
                  >
                    {t('project.apply')}
                  </Button>
                )}
              </Card>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Application Form Modal */}
      {showApplicationForm && (
        <PartnerApplicationForm
          projectId={project.id}
          onClose={() => setShowApplicationForm(false)}
        />
      )}
    </div>
  );
}
