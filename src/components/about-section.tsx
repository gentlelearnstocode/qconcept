'use client';

import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { Users, Rocket, Trophy } from 'lucide-react';

export default function AboutSection() {
  const t = useTranslations('About');

  const stats = [
    { label: t('stats.projects'), value: '5+', icon: Rocket },
    { label: t('stats.clients'), value: '5+', icon: Users },
    { label: t('stats.experience'), value: '3+', icon: Trophy },
  ];

  return (
    <section id='about' className='relative py-24 overflow-hidden'>
      {/* Background Decorative Element */}
      <div className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-[120px] pointer-events-none' />

      <div className='container mx-auto px-4 relative z-10'>
        <div className='max-w-4xl mx-auto'>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className='text-center mb-16'
          >
            <h2 className='text-4xl md:text-6xl font-black tracking-tighter bg-linear-to-b from-white to-white/40 bg-clip-text text-transparent mb-6'>
              {t('title')}
            </h2>
            <p className='text-xl md:text-2xl font-medium text-blue-400/80 mb-8 italic'>
              {t('mission')}
            </p>
          </motion.div>

          <div className='grid md:grid-cols-2 gap-12 items-center mb-20'>
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className='relative p-8 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl'
            >
              <div className='absolute -top-4 -left-4 w-24 h-24 bg-blue-500/20 rounded-full blur-2xl' />
              <p className='text-lg text-white/70 leading-relaxed relative z-10'>
                {t('description')}
              </p>
            </motion.div>

            <div className='grid grid-cols-1 gap-6'>
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.1 * index }}
                  className='flex items-center gap-6 p-6 rounded-xl border border-white/5 bg-white/2 hover:bg-white/5 transition-colors group'
                >
                  <div className='w-14 h-14 rounded-lg bg-blue-500/10 flex items-center justify-center border border-blue-500/20 group-hover:scale-110 transition-transform'>
                    <stat.icon className='w-7 h-7 text-blue-400' />
                  </div>
                  <div>
                    <div className='text-3xl font-black text-white italic tracking-tighter'>
                      {stat.value}
                    </div>
                    <div className='text-sm text-white/40 uppercase tracking-widest font-bold'>
                      {stat.label}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
