'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Phone, Mail, MapPin, Facebook, Instagram, Linkedin, Github, Send } from 'lucide-react';
import { sendEmail } from '@/lib/actions';

export default function ContactSection() {
  const t = useTranslations('Contact');
  const [isPending, setIsPending] = useState(false);
  const [state, setState] = useState<{ success?: boolean; error?: string } | null>(null);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsPending(true);
    setState(null);

    const formData = new FormData(event.currentTarget);
    const result = await sendEmail(formData);

    if (result.error) {
      setState({ error: result.error });
    } else {
      setState({ success: true });
      (event.target as HTMLFormElement).reset();
    }
    setIsPending(false);
  }

  return (
    <section id='contact' className='py-24 px-4 bg-background'>
      <div className='max-w-6xl mx-auto'>
        <h2 className='text-3xl font-bold text-center mb-16'>{t('title')}</h2>

        <div className='grid grid-cols-1 lg:grid-cols-2 gap-12'>
          {/* Contact Details */}
          <div className='space-y-8'>
            <h3 className='text-2xl font-bold'>{t('formTitle')}</h3>
            <div className='space-y-6'>
              <div className='flex items-start gap-4 p-4 rounded-2xl bg-accent/20 border border-border'>
                <div className='p-3 bg-purple-500/10 rounded-full text-purple-500'>
                  <Phone size={24} />
                </div>
                <div>
                  <p className='font-bold'>{t('phone')}</p>
                  <p className='text-muted-foreground'>+84 123 456 789</p>
                </div>
              </div>

              <div className='flex items-start gap-4 p-4 rounded-2xl bg-accent/20 border border-border'>
                <div className='p-3 bg-teal-500/10 rounded-full text-teal-500'>
                  <Mail size={24} />
                </div>
                <div>
                  <p className='font-bold'>{t('email')}</p>
                  <p className='text-muted-foreground'>contact@qconcept.io</p>
                </div>
              </div>

              <div className='flex items-start gap-4 p-4 rounded-2xl bg-accent/20 border border-border'>
                <div className='p-3 bg-orange-500/10 rounded-full text-orange-500'>
                  <MapPin size={24} />
                </div>
                <div>
                  <p className='font-bold'>{t('address')}</p>
                  <p className='text-muted-foreground'>District 1, Ho Chi Minh City, VN</p>
                </div>
              </div>
            </div>

            <div className='pt-8'>
              <h4 className='font-bold mb-6'>{t('social')}</h4>
              <div className='flex gap-4'>
                <SocialLink icon={<Facebook size={20} />} href='#' />
                <SocialLink icon={<Instagram size={20} />} href='#' />
                <SocialLink icon={<Linkedin size={20} />} href='#' />
                <SocialLink icon={<Github size={20} />} href='#' />
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <Card className='border-border bg-accent/10 backdrop-blur-sm shadow-2xl shadow-purple-500/5'>
            <CardHeader>
              <CardTitle>{t('formTitle')}</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className='space-y-4'>
                <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
                  <div className='space-y-2'>
                    <label className='text-sm font-medium'>{t('name')}</label>
                    <Input
                      name='name'
                      required
                      placeholder={t('placeholderName')}
                      className='bg-background/50 border-border/50 focus:border-purple-500/50 transition-colors'
                    />
                  </div>
                  <div className='space-y-2'>
                    <label className='text-sm font-medium'>{t('email')}</label>
                    <Input
                      name='email'
                      type='email'
                      required
                      placeholder={t('placeholderEmail')}
                      className='bg-background/50 border-border/50 focus:border-purple-500/50 transition-colors'
                    />
                  </div>
                </div>
                <div className='space-y-2'>
                  <label className='text-sm font-medium'>{t('subject')}</label>
                  <Input
                    name='subject'
                    placeholder={t('placeholderSubject')}
                    className='bg-background/50 border-border/50 focus:border-purple-500/50 transition-colors'
                  />
                </div>
                <div className='space-y-2'>
                  <label className='text-sm font-medium'>{t('message')}</label>
                  <Textarea
                    name='message'
                    required
                    placeholder={t('placeholderMessage')}
                    className='min-h-[150px] bg-background/50 border-border/50 focus:border-purple-500/50 transition-colors'
                  />
                </div>

                {state?.success && (
                  <p className='text-sm font-medium text-teal-500 bg-teal-500/10 p-4 rounded-xl border border-teal-500/20'>
                    {t('success')}
                  </p>
                )}
                {state?.error && (
                  <p className='text-sm font-medium text-destructive bg-destructive/10 p-4 rounded-xl border border-destructive/20'>
                    {t('error')}
                  </p>
                )}

                <Button
                  type='submit'
                  disabled={isPending}
                  className='w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-6 rounded-xl shadow-lg shadow-purple-500/20 transition-all gap-2'
                >
                  <Send size={18} className={isPending ? 'animate-pulse' : ''} />
                  {isPending ? t('sending') : t('send')}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}

function SocialLink({ icon, href }: { icon: React.ReactNode; href: string }) {
  return (
    <a
      href={href}
      className='p-4 rounded-2xl bg-accent hover:bg-purple-500/10 hover:text-purple-500 border border-border transition-all'
    >
      {icon}
    </a>
  );
}
