import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ArrowRight, ArrowLeft, Users, Briefcase, TrendingUp, Shield, Zap, Globe } from 'lucide-react';
import { useLanguage } from '@/i18n';
import { Link } from 'wouter';

export default function Landing() {
  const { t, language, dir } = useLanguage();

  const stats = [
    { value: '150+', label: t('hero.stats.partners'), icon: Users },
    { value: '300+', label: t('hero.stats.projects'), icon: Briefcase },
    { value: '45%', label: t('hero.stats.growth'), icon: TrendingUp },
  ];

  const features = [
    {
      icon: Shield,
      title: t('landing.features.secure.title'),
      desc: t('landing.features.secure.desc'),
    },
    {
      icon: Zap,
      title: t('landing.features.realtime.title'),
      desc: t('landing.features.realtime.desc'),
    },
    {
      icon: Globe,
      title: t('landing.features.global.title'),
      desc: t('landing.features.global.desc'),
    },
  ];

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

  const ArrowIcon = dir === 'rtl' ? ArrowLeft : ArrowRight;

  return (
    <div className="min-h-screen bg-background" dir={dir}>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-primary/5"></div>
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse delay-700"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-32">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            {/* Title */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-5xl md:text-7xl font-bold text-foreground mb-6"
            >
              {t('hero.title')}
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-2xl md:text-3xl font-semibold bg-gradient-to-r from-primary via-primary to-primary/80 bg-clip-text text-transparent mb-6"
            >
              {t('hero.subtitle')}
            </motion.p>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-12"
            >
              {t('hero.description')}
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20"
            >
              <Link href="/projects">
                <Button size="lg" className="text-lg px-8 h-14" data-testid="button-start-partnership">
                  {t('hero.cta.primary')}
                  <ArrowIcon className={`${dir === 'rtl' ? 'mr-2' : 'ml-2'} h-5 w-5`} />
                </Button>
              </Link>
              <Link href="/projects">
                <Button variant="outline" size="lg" className="text-lg px-8 h-14" data-testid="button-view-projects">
                  {t('hero.cta.secondary')}
                </Button>
              </Link>
            </motion.div>

            {/* Stats */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-4xl mx-auto"
            >
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <motion.div key={index} variants={itemVariants}>
                    <Card className="p-6 backdrop-blur-xl bg-card/50 border-card-border hover-elevate" data-testid={`card-stat-${index}`}>
                      <div className="flex items-center justify-center mb-3">
                        <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                          <Icon className="h-6 w-6 text-primary" />
                        </div>
                      </div>
                      <div className="text-3xl md:text-4xl font-bold text-foreground mb-2" data-testid={`text-stat-value-${index}`}>{stat.value}</div>
                      <div className="text-sm text-muted-foreground" data-testid={`text-stat-label-${index}`}>{stat.label}</div>
                    </Card>
                  </motion.div>
                );
              })}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-32 bg-background relative">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4" data-testid="text-features-title">
              {t('landing.features.title')}
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto" data-testid="text-features-subtitle">
              {t('landing.features.subtitle')}
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {features.map((feature, index) => {
              const Icon = feature.icon;
              
              return (
                <motion.div key={index} variants={itemVariants}>
                  <Card className="p-8 h-full backdrop-blur-xl bg-card/50 border-card-border hover-elevate transition-all duration-300" data-testid={`card-feature-${index}`}>
                    <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
                      <Icon className="h-7 w-7 text-primary" />
                    </div>
                    <h3 className="text-2xl font-semibold text-foreground mb-4" data-testid={`text-feature-title-${index}`}>{feature.title}</h3>
                    <p className="text-muted-foreground leading-relaxed" data-testid={`text-feature-desc-${index}`}>{feature.desc}</p>
                  </Card>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 bg-gradient-to-br from-primary/5 via-background to-background relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary rounded-full blur-3xl"></div>
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6" data-testid="text-cta-title">
              {t('landing.cta.title')}
            </h2>
            <p className="text-lg text-muted-foreground mb-12 max-w-2xl mx-auto" data-testid="text-cta-subtitle">
              {t('landing.cta.subtitle')}
            </p>
            <Link href="/projects">
              <Button size="lg" className="text-lg px-10 h-14" data-testid="button-cta-explore">
                {t('landing.cta.explore')}
                <ArrowIcon className={`${dir === 'rtl' ? 'mr-2' : 'ml-2'} h-5 w-5`} />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
