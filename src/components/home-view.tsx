'use client';

import { useTranslations } from 'next-intl';
import projects from '@/data/projects.json';
import { ShowcaseCard } from '@/components/showcase-card';
import ContactSection from '@/components/contact-section';
import { Badge } from '@/components/ui/badge';
import { HeroSection } from '@/components/hero-section';
import { motion, Variants } from 'framer-motion';
import { Paintbrush, Code2, BrainCircuit, Cloud } from 'lucide-react';
import React from 'react';
import AboutSection from '@/components/about-section';

const sectionVariants: Variants = {
  initial: { opacity: 0, y: 50 },
  whileInView: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1],
      staggerChildren: 0.1,
    },
  },
};

const itemVariants: Variants = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
};

export default function HomeView() {
  const t = useTranslations('Index');
  const s = useTranslations('Services');

  return (
    <main className='min-h-screen bg-transparent text-white'>
      {/* Hero Section */}
      <HeroSection />

      {/* Projects Showcase */}
      <motion.section
        initial='initial'
        whileInView='whileInView'
        viewport={{ once: true, margin: '-100px' }}
        variants={sectionVariants}
        id='projects'
        className='py-24 px-4 relative'
      >
        <div className='max-w-6xl mx-auto'>
          <div className='flex flex-col md:flex-row justify-between items-end mb-20 gap-6'>
            <motion.div variants={itemVariants} className='space-y-4'>
              <Badge className='bg-purple-500/10 text-purple-400 border-purple-500/20 px-4 py-1.5 uppercase font-black tracking-widest text-[10px]'>
                Selected Works
              </Badge>
              <h2 className='text-5xl md:text-7xl font-black tracking-tighter italic bg-linear-to-b from-white to-white/20 bg-clip-text text-transparent py-8 px-4 -ml-4'>
                {t('Projects.title')}
              </h2>
            </motion.div>
          </div>
          <motion.div
            variants={sectionVariants}
            className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10'
          >
            {projects.map((project) => (
              <motion.div key={project.id} variants={itemVariants}>
                <ShowcaseCard project={project} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      {/* Services Grid */}
      <motion.section
        initial='initial'
        whileInView='whileInView'
        viewport={{ once: true, margin: '-100px' }}
        variants={sectionVariants}
        className='py-32 px-4 relative overflow-hidden'
      >
        {/* Background Nebula Blur */}
        <div className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-purple-900/10 blur-[150px] -z-10 rounded-full' />

        <div className='max-w-6xl mx-auto'>
          <motion.div variants={itemVariants} className='text-center space-y-4 mb-20'>
            <h2 className='text-4xl md:text-6xl font-black tracking-tighter bg-linear-to-b from-white to-white/40 bg-clip-text text-transparent pb-2'>
              {s('title')}
            </h2>
            <p className='text-white/40 max-w-2xl mx-auto text-lg font-light leading-relaxed'>
              Elevating brands through futuristic design and high-performance technology.
            </p>
          </motion.div>

          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8'>
            <ServiceCard
              title={s('design.title')}
              description={s('design.description')}
              icon={<Paintbrush className='w-8 h-8 text-purple-400' />}
              delay={0}
            />
            <ServiceCard
              title={s('development.title')}
              description={s('development.description')}
              icon={<Code2 className='w-8 h-8 text-blue-400' />}
              delay={0.1}
            />
            <ServiceCard
              title={s('ai.title')}
              description={s('ai.description')}
              icon={<BrainCircuit className='w-8 h-8 text-cyan-400' />}
              delay={0.2}
            />
            <ServiceCard
              title={s('hosting.title')}
              description={s('hosting.description')}
              icon={<Cloud className='w-8 h-8 text-indigo-400' />}
              delay={0.3}
            />
          </div>
        </div>
      </motion.section>

      <AboutSection />
      <ContactSection />
    </main>
  );
}

function ServiceCard({
  title,
  description,
  icon,
  delay,
}: {
  title: string;
  description: string;
  icon: React.ReactNode;
  delay: number;
}) {
  return (
    <motion.div
      variants={itemVariants}
      transition={{ delay }}
      whileHover={{ y: -10 }}
      className='p-10 rounded-[32px] border border-white/5 bg-white/3 backdrop-blur-2xl hover:border-purple-500/30 hover:bg-white/5 transition-all duration-500 group relative'
    >
      <div className='absolute inset-0 bg-linear-to-br from-purple-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-[32px]' />

      <div className='w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center mb-8 border border-white/10 group-hover:scale-110 group-hover:border-purple-500/30 transition-all duration-500 relative z-10'>
        {icon}
      </div>

      <div className='relative z-10'>
        <h3 className='text-xl font-bold mb-4 text-white group-hover:text-purple-400 transition-colors duration-300'>
          {title}
        </h3>
        <p className='text-white/40 leading-relaxed font-light text-sm italic'>{description}</p>
      </div>

      <div className='absolute top-4 right-4 w-2 h-2 rounded-full bg-white/10 group-hover:bg-purple-500/50 transition-colors' />
    </motion.div>
  );
}
