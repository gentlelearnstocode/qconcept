'use client';

import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { AspectRatio } from '@/components/ui/aspect-ratio';
import { ArrowRight } from 'lucide-react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Link } from '@/i18n/routing';
import { useRef } from 'react';

interface Project {
  id: string;
  titleKey: string;
  descriptionKey: string;
  image: string;
  tags: string[];
  link: string;
  category: string;
}

export function ShowcaseCard({ project }: { project: Project }) {
  const t = useTranslations();
  const cardRef = useRef<HTMLDivElement>(null);

  // Mouse position relative to card
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Smooth springs for rotation
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [10, -10]), {
    stiffness: 300,
    damping: 30,
  });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-10, 10]), {
    stiffness: 300,
    damping: 30,
  });

  // Glare effect movement
  const glareX = useSpring(useTransform(x, [-0.5, 0.5], [0, 100]), { stiffness: 300, damping: 30 });
  const glareY = useSpring(useTransform(y, [-0.5, 0.5], [0, 100]), { stiffness: 300, damping: 30 });
  const glareOpacity = useSpring(0, { stiffness: 300, damping: 30 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    // Center coordinates (-0.5 to 0.5)
    x.set(mouseX / width - 0.5);
    y.set(mouseY / height - 0.5);
    glareOpacity.set(0.6);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    glareOpacity.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        perspective: 1000,
        rotateX,
        rotateY,
      }}
      className='group relative h-full'
    >
      <Card className='overflow-hidden border-white/10 bg-white/5 backdrop-blur-xl group hover:border-purple-500/50 transition-colors duration-500 shadow-2xl relative h-full flex flex-col'>
        {/* Holographic Glare Overlay */}
        <motion.div
          className='absolute inset-0 pointer-events-none z-20 overflow-hidden'
          style={{
            background: useTransform(
              [glareX, glareY],
              ([gx, gy]) =>
                `radial-gradient(circle at ${gx}% ${gy}%, rgba(255,255,255,0.15) 0%, transparent 80%)`,
            ),
            opacity: glareOpacity,
          }}
        />

        {/* Project Image */}
        <div className='relative overflow-hidden'>
          <AspectRatio ratio={16 / 9} className='overflow-hidden'>
            <Image
              src={project.image}
              alt={t(project.titleKey)}
              fill
              className='object-cover transition-transform duration-700 group-hover:scale-110'
            />
          </AspectRatio>

          {/* Overlay Gradient */}
          <div className='absolute inset-0 bg-linear-to-t from-[#05060a] via-transparent to-transparent opacity-60' />

          <div className='absolute top-4 left-4 flex gap-2'>
            <Badge className='bg-purple-500/20 backdrop-blur-md text-white border-purple-500/30 text-[10px] uppercase font-bold tracking-tighter'>
              {project.category}
            </Badge>
          </div>
        </div>

        <CardContent className='p-8 space-y-4 relative z-10 flex-1'>
          <h3 className='text-2xl font-black bg-linear-to-r from-white to-white/60 bg-clip-text text-transparent group-hover:to-purple-400 transition-all duration-500'>
            {t(project.titleKey)}
          </h3>
          <p className='text-white/50 text-base line-clamp-2 leading-relaxed font-light'>
            {t(project.descriptionKey)}
          </p>
          <div className='flex flex-wrap gap-2 pt-2'>
            {project.tags.map((tag) => (
              <Badge
                key={tag}
                variant='outline'
                className='text-[10px] uppercase tracking-widest bg-white/5 border-white/10 text-white/70'
              >
                {tag}
              </Badge>
            ))}
          </div>
        </CardContent>

        <CardFooter className='p-8 pt-0 relative z-10'>
          <Link href={project.link} className='w-full'>
            <Button className='w-full group/btn gap-3 py-7 rounded-2xl bg-white text-black hover:bg-purple-500 hover:text-white transition-all duration-500 font-bold'>
              {t('Index.Projects.viewProject')}
              <motion.span
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                <ArrowRight size={20} />
              </motion.span>
            </Button>
          </Link>
        </CardFooter>
      </Card>

      {/* Outer Glow Effect */}
      <div className='absolute -inset-1 bg-purple-500/20 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10' />
    </motion.div>
  );
}
