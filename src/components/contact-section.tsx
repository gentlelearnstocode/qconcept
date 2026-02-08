'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent } from '@/components/ui/card';
import {
  Phone,
  Mail,
  MapPin,
  Facebook,
  Instagram,
  Linkedin,
  Github,
  Send,
  Terminal,
} from 'lucide-react';
import { sendEmail } from '@/lib/actions';
import { motion, AnimatePresence } from 'framer-motion';
import config from '@/data/config.json';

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

  const contactInfo = [
    {
      icon: Phone,
      title: t('phone'),
      value: config.contact.phone,
      link: `tel:${config.contact.phone.replace(/\s+/g, '')}`,
      color: 'text-purple-400',
      bgColor: 'bg-purple-400/10',
    },
    {
      icon: Mail,
      title: t('email'),
      value: config.site.email,
      link: `mailto:${config.site.email}`,
      color: 'text-blue-400',
      bgColor: 'bg-blue-400/10',
    },
    {
      icon: MapPin,
      title: t('address'),
      value: config.contact.address,
      link: `https://maps.google.com/?q=${encodeURIComponent(config.contact.address)}`,
      color: 'text-cyan-400',
      bgColor: 'bg-cyan-400/10',
    },
  ];

  const socialLinks = [
    { icon: Facebook, link: config.contact.social.facebook },
    { icon: Linkedin, link: config.contact.social.linkedin },
  ];

  return (
    <section id='contact' className='py-32 px-4 relative overflow-hidden'>
      {/* Background Glow */}
      <div className='absolute top-0 right-0 w-[500px] h-[500px] bg-purple-500/5 blur-[120px] rounded-full -z-10' />

      <div className='max-w-6xl mx-auto relative'>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className='text-center mb-20 space-y-4'
        >
          <h2 className='text-5xl md:text-7xl font-black tracking-tighter italic bg-linear-to-b from-white to-white/20 bg-clip-text text-transparent'>
            {t('title')}
          </h2>
          <div className='h-1 w-20 bg-purple-500 mx-auto rounded-full' />
        </motion.div>

        <div className='grid grid-cols-1 lg:grid-cols-2 gap-16 items-start'>
          {/* Contact Details */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className='space-y-10'
          >
            <div className='space-y-2'>
              <h3 className='text-3xl font-black tracking-tight text-white'>{t('formTitle')}</h3>
              <p className='text-white/40 font-light'>
                Available for global collaborations and high-impact projects.
              </p>
            </div>

            <div className='space-y-6'>
              {contactInfo.map((item, index) => (
                <ContactInfoItem
                  key={index}
                  icon={<item.icon size={20} />}
                  label={item.title}
                  value={item.value}
                  color={item.color}
                  bgColor={item.bgColor}
                />
              ))}
            </div>

            <div className='pt-10 border-t border-white/5'>
              <h4 className='font-bold mb-6 text-white uppercase tracking-widest text-xs'>
                {t('social')}
              </h4>
              <div className='flex gap-4'>
                {socialLinks.map((social, index) => (
                  <SocialLink key={index} icon={<social.icon size={18} />} href={social.link} />
                ))}
              </div>
            </div>
          </motion.div>

          {/* Contact Form - Terminal Style */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className='relative'
          >
            <Card className='border-white/10 bg-[#0a0c10]/80 backdrop-blur-3xl shadow-2xl overflow-hidden rounded-[32px]'>
              {/* Terminal Header */}
              <div className='h-12 bg-white/5 border-b border-white/10 flex items-center px-6 justify-between'>
                <div className='flex gap-2'>
                  <div className='w-3 h-3 rounded-full bg-red-500/50' />
                  <div className='w-3 h-3 rounded-full bg-yellow-500/50' />
                  <div className='w-3 h-3 rounded-full bg-green-500/50' />
                </div>
                <div className='flex items-center gap-2 text-[10px] font-mono text-white/30 tracking-widest uppercase'>
                  <Terminal size={12} />
                  <span>qconcept-terminal-v1.0</span>
                </div>
              </div>

              <CardContent className='p-10 relative'>
                {/* Scanline Effect */}
                <div className='absolute inset-0 pointer-events-none bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.1)_50%),linear-gradient(90deg,rgba(255,0,0,0.02),rgba(0,255,0,0.01),rgba(0,0,255,0.02))] bg-size-[100%_4px,3px_100%] z-20 opacity-30' />

                <form onSubmit={handleSubmit} className='space-y-8 relative z-10'>
                  <div className='grid grid-cols-1 sm:grid-cols-2 gap-8 font-mono'>
                    <div className='space-y-3 group'>
                      <label className='text-[10px] font-bold text-white/40 uppercase tracking-widest group-focus-within:text-purple-400 transition-colors'>
                        {`> ${t('name').toUpperCase()}_`}
                      </label>
                      <Input
                        name='name'
                        required
                        placeholder={t('placeholderName')}
                        className='bg-white/5 border border-white/10 rounded-2xl px-6 py-4 h-auto focus-visible:ring-0 focus-visible:border-purple-500 text-white placeholder:text-white/10 transition-all font-mono text-sm'
                      />
                    </div>
                    <div className='space-y-3 group'>
                      <label className='text-[10px] font-bold text-white/40 uppercase tracking-widest group-focus-within:text-purple-400 transition-colors'>
                        {`> ${t('email').toUpperCase()}_`}
                      </label>
                      <Input
                        name='email'
                        type='email'
                        required
                        placeholder={t('placeholderEmail')}
                        className='bg-white/5 border border-white/10 rounded-2xl px-6 py-4 h-auto focus-visible:ring-0 focus-visible:border-purple-500 text-white placeholder:text-white/10 transition-all font-mono text-sm'
                      />
                    </div>
                  </div>

                  <div className='space-y-3 group font-mono'>
                    <label className='text-[10px] font-bold text-white/40 uppercase tracking-widest group-focus-within:text-purple-400 transition-colors'>
                      {`> ${t('subject').toUpperCase()}_`}
                    </label>
                    <Input
                      name='subject'
                      placeholder={t('placeholderSubject')}
                      className='bg-white/5 border border-white/10 rounded-2xl px-6 py-4 h-auto focus-visible:ring-0 focus-visible:border-purple-500 text-white placeholder:text-white/10 transition-all font-mono text-sm'
                    />
                  </div>

                  <div className='space-y-3 group font-mono'>
                    <label className='text-[10px] font-bold text-white/40 uppercase tracking-widest group-focus-within:text-purple-400 transition-colors'>
                      {`> ${t('message').toUpperCase()}_`}
                    </label>
                    <Textarea
                      name='message'
                      required
                      placeholder={t('placeholderMessage')}
                      className='min-h-[120px] bg-white/5 border-white/10 rounded-2xl p-6 focus-visible:ring-0 focus-visible:border-purple-500 text-white placeholder:text-white/10 transition-all font-mono text-sm resize-none'
                    />
                  </div>

                  <AnimatePresence>
                    {state?.success && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className='text-[10px] font-mono text-green-400 bg-green-400/5 p-4 rounded-xl border border-green-400/20 uppercase tracking-widest'
                      >
                        [SUCCESS]: {t('success').toUpperCase()}
                      </motion.div>
                    )}
                    {state?.error && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className='text-[10px] font-mono text-red-500 bg-red-500/5 p-4 rounded-xl border border-red-500/20 uppercase tracking-widest'
                      >
                        [ERROR]: {t('error').toUpperCase()}: {state.error}
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <Button
                    type='submit'
                    disabled={isPending}
                    className='w-full bg-white text-black hover:bg-purple-500 hover:text-white font-black py-8 rounded-[20px] shadow-2xl transition-all duration-500 gap-3 group/btn uppercase tracking-widest text-xs relative overflow-hidden'
                  >
                    <motion.div
                      animate={isPending ? { scale: [1, 1.1, 1], opacity: [0.5, 1, 0.5] } : {}}
                      transition={{ duration: 1, repeat: Infinity }}
                      className='absolute inset-0 bg-linear-to-r from-purple-500/20 to-transparent pointer-events-none opacity-0 group-hover/btn:opacity-100 transition-opacity'
                    />
                    {isPending ? (
                      <span className='flex items-center gap-2'>
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                        >
                          <Terminal size={16} />
                        </motion.div>
                        {t('sending').toUpperCase()}
                      </span>
                    ) : (
                      <span className='flex items-center gap-2 relative z-10'>
                        {t('send')}
                        <Send
                          size={16}
                          className='group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform'
                        />
                      </span>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Decorative Grid Behind Form */}
            <div className='absolute -inset-10 bg-purple-500/5 blur-3xl rounded-full -z-10' />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function ContactInfoItem({
  icon,
  label,
  value,
  color,
  bgColor,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  color: string;
  bgColor: string;
}) {
  return (
    <div className='flex items-center gap-6 group cursor-default'>
      <div
        className={`p-5 ${bgColor} rounded-[20px] ${color} group-hover:scale-110 transition-transform duration-500 border border-white/5`}
      >
        {icon}
      </div>
      <div>
        <p className='text-[10px] font-bold text-white/30 uppercase tracking-widest mb-1'>
          {label}
        </p>
        <p className='text-lg font-bold text-white group-hover:text-purple-400 transition-colors'>
          {value}
        </p>
      </div>
    </div>
  );
}

function SocialLink({ icon, href }: { icon: React.ReactNode; href: string }) {
  return (
    <motion.a
      href={href}
      whileHover={{ y: -5, backgroundColor: 'rgba(168, 85, 247, 0.2)', color: '#a855f7' }}
      className='p-5 rounded-[20px] bg-white/5 text-white/60 border border-white/5 transition-all flex items-center justify-center'
    >
      {icon}
    </motion.a>
  );
}
