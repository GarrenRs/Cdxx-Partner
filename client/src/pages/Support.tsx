import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { BookOpen, Mail, FileText, HelpCircle } from 'lucide-react';
import { useLanguage } from '@/i18n';

export default function Support() {
  const { t, dir } = useLanguage();

  const sections = [
    {
      icon: HelpCircle,
      title: t('support.faq'),
      description: t('support.faq.description'),
      items: [
        t('support.faq.item1'),
        t('support.faq.item2'),
        t('support.faq.item3'),
        t('support.faq.item4'),
      ],
    },
    {
      icon: FileText,
      title: t('support.docs'),
      description: t('support.docs.description'),
      items: [
        t('support.docs.item1'),
        t('support.docs.item2'),
        t('support.docs.item3'),
        t('support.docs.item4'),
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-background pt-32 pb-20" dir={dir}>
      <div className="max-w-5xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-4">
            {t('support.title')}
          </h1>
          <p className="text-xl text-muted-foreground">
            {t('support.subtitle')}
          </p>
        </motion.div>

        {/* Contact Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-12"
        >
          <Card className="p-8 backdrop-blur-xl bg-gradient-to-br from-primary/10 to-background border-primary/20">
            <div className="flex flex-col md:flex-row items-center gap-6">
              <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                <Mail className="h-8 w-8 text-primary" />
              </div>
              <div className="flex-1 text-center md:text-left">
                <h2 className="text-2xl font-semibold text-foreground mb-2" data-testid="text-contact-title">{t('support.contact')}</h2>
                <p className="text-muted-foreground mb-4" data-testid="text-contact-description">
                  {t('support.contact.description')}
                </p>
                <a href="mailto:support@codexx.com" className="inline-block">
                  <Button data-testid="button-contact-support">
                    <Mail className="mr-2 h-4 w-4" />
                    {t('support.email')}
                  </Button>
                </a>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Sections Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {sections.map((section, index) => {
            const Icon = section.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + index * 0.1 }}
              >
                <Card className="p-8 h-full backdrop-blur-xl bg-card/50 border-card-border hover-elevate" data-testid={`card-support-${index}`}>
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-2xl font-semibold text-foreground mb-2" data-testid={`text-section-title-${index}`}>{section.title}</h3>
                  <p className="text-muted-foreground mb-6" data-testid={`text-section-description-${index}`}>{section.description}</p>
                  <ul className="space-y-3">
                    {section.items.map((item, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-sm text-foreground" data-testid={`text-support-item-${index}-${idx}`}>
                        <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
                        {item}
                      </li>
                    ))}
                  </ul>
                  <Button variant="outline" className="w-full mt-6" data-testid={`button-${section.title.toLowerCase().replace(' ', '-')}`}>
                    <BookOpen className="mr-2 h-4 w-4" />
                    {t('common.view')} {section.title}
                  </Button>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
