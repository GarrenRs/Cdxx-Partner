
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';
import { useLanguage } from '@/i18n';
import { apiRequest } from '@/lib/queryClient';

interface PartnerApplicationFormProps {
  projectId?: string;
  onClose: () => void;
}

export function PartnerApplicationForm({ projectId, onClose }: PartnerApplicationFormProps) {
  const { t, language } = useLanguage();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const formSchema = z.object({
    email: z.string().email(t('application.email.invalid')),
    firstName: z.string().min(1, t('application.required')),
    lastName: z.string().min(1, t('application.required')),
    companyName: z.string().optional(),
    phoneNumber: z.string().min(1, t('application.required')),
    experienceYears: z.coerce.number().min(0, t('application.required')),
    message: z.string().optional(),
  });

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: '',
      firstName: '',
      lastName: '',
      companyName: '',
      phoneNumber: '',
      experienceYears: 0,
      message: '',
    },
  });

  const mutation = useMutation({
    mutationFn: async (data: z.infer<typeof formSchema>) => {
      const payload = {
        ...data,
        projectId: projectId || null,
        messageEn: language === 'en' ? data.message : null,
        messageAr: language === 'ar' ? data.message : null,
      };
      await apiRequest('POST', '/api/applications/public', payload);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/applications'] });
      toast({
        title: t('application.success'),
        description: t('application.success.description'),
      });
      onClose();
    },
    onError: (error: Error) => {
      toast({
        title: t('application.error'),
        description: t('application.error.description'),
        variant: 'destructive',
      });
    },
  });

  const onSubmit = (data: z.infer<typeof formSchema>) => {
    mutation.mutate(data);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="w-full max-w-2xl max-h-[90vh] overflow-auto"
        >
          <Card className="p-8 backdrop-blur-xl bg-card border-card-border shadow-2xl">
            {/* Header */}
            <div className="flex items-start justify-between mb-6">
              <div>
                <h2 className="text-3xl font-bold text-foreground mb-2">{t('application.title')}</h2>
                <p className="text-muted-foreground">{t('application.subtitle')}</p>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={onClose}
                className="hover-elevate"
                data-testid="button-close-form"
              >
                <X className="h-5 w-5" />
              </Button>
            </div>

            {/* Form */}
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                {/* Email */}
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t('application.email')} *</FormLabel>
                      <FormControl>
                        <Input
                          type="email"
                          placeholder={t('application.email.placeholder')}
                          {...field}
                          data-testid="input-email"
                          className="h-12"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Name Fields */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="firstName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{t('application.firstName')} *</FormLabel>
                        <FormControl>
                          <Input
                            placeholder={t('application.firstName.placeholder')}
                            {...field}
                            data-testid="input-first-name"
                            className="h-12"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="lastName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{t('application.lastName')} *</FormLabel>
                        <FormControl>
                          <Input
                            placeholder={t('application.lastName.placeholder')}
                            {...field}
                            data-testid="input-last-name"
                            className="h-12"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                {/* Company Name */}
                <FormField
                  control={form.control}
                  name="companyName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t('application.companyName')}</FormLabel>
                      <FormControl>
                        <Input
                          placeholder={t('application.companyName.placeholder')}
                          {...field}
                          data-testid="input-company-name"
                          className="h-12"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Phone Number */}
                <FormField
                  control={form.control}
                  name="phoneNumber"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t('application.phoneNumber')} *</FormLabel>
                      <FormControl>
                        <Input
                          placeholder={t('application.phoneNumber.placeholder')}
                          {...field}
                          data-testid="input-phone-number"
                          className="h-12"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Experience Years */}
                <FormField
                  control={form.control}
                  name="experienceYears"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t('application.experienceYears')} *</FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          placeholder={t('application.experienceYears.placeholder')}
                          {...field}
                          data-testid="input-experience-years"
                          className="h-12"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Message */}
                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t('application.message')}</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder={t('application.message.placeholder')}
                          rows={4}
                          {...field}
                          data-testid="textarea-message"
                          className="resize-none"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Submit */}
                <div className="flex gap-3 pt-4">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={onClose}
                    className="flex-1"
                    disabled={mutation.isPending}
                    data-testid="button-cancel"
                  >
                    {t('common.cancel')}
                  </Button>
                  <Button
                    type="submit"
                    className="flex-1"
                    disabled={mutation.isPending}
                    data-testid="button-submit-application"
                  >
                    {mutation.isPending ? t('application.submitting') : t('application.submit')}
                  </Button>
                </div>
              </form>
            </Form>
          </Card>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
