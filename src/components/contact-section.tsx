'use client';

import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Phone, Mail, MapPin, Facebook, Instagram, Linkedin, Github } from 'lucide-react';

export default function ContactSection() {
  const t = useTranslations('Contact');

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
                  <p className='font-bold'>Email</p>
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
          <Card className='border-border bg-accent/10 backdrop-blur-sm'>
            <CardHeader>
              <CardTitle>Send a Message</CardTitle>
            </CardHeader>
            <CardContent className='space-y-4'>
              <div className='grid grid-cols-2 gap-4'>
                <div className='space-y-2'>
                  <label className='text-sm font-medium'>Name</label>
                  <Input placeholder='John Doe' className='bg-background/50' />
                </div>
                <div className='space-y-2'>
                  <label className='text-sm font-medium'>Email</label>
                  <Input type='email' placeholder='john@example.com' className='bg-background/50' />
                </div>
              </div>
              <div className='space-y-2'>
                <label className='text-sm font-medium'>Subject</label>
                <Input placeholder='Project Inquiry' className='bg-background/50' />
              </div>
              <div className='space-y-2'>
                <label className='text-sm font-medium'>Message</label>
                <Textarea
                  placeholder='Tell us about your project...'
                  className='min-h-[150px] bg-background/50'
                />
              </div>
              <Button className='w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-6 rounded-xl shadow-lg shadow-purple-500/20 transition-all'>
                Send Message
              </Button>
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
