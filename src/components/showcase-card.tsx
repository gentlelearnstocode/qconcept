'use client';

import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { AspectRatio } from '@/components/ui/aspect-ratio';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from '@/i18n/routing';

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

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -10 }}
      transition={{ duration: 0.4 }}
    >
      <Card className='overflow-hidden border-border bg-accent/10 backdrop-blur-md group hover:shadow-2xl hover:shadow-purple-500/10 transition-all'>
        <div className='relative'>
          <AspectRatio ratio={16 / 9} className='overflow-hidden'>
            <Image
              src={project.image}
              alt={t(project.titleKey)}
              fill
              className='object-cover transition-transform duration-500 group-hover:scale-110'
            />
          </AspectRatio>
          <div className='absolute top-4 left-4 flex gap-2'>
            <Badge className='bg-background/80 backdrop-blur-md text-foreground border-border'>
              {project.category}
            </Badge>
          </div>
        </div>
        <CardContent className='p-6 space-y-4'>
          <h3 className='text-xl font-bold group-hover:text-purple-400 transition-colors'>
            {t(project.titleKey)}
          </h3>
          <p className='text-muted-foreground text-sm line-clamp-2 leading-relaxed'>
            {t(project.descriptionKey)}
          </p>
          <div className='flex flex-wrap gap-2'>
            {project.tags.map((tag) => (
              <Badge key={tag} variant='secondary' className='text-[10px] uppercase tracking-wider'>
                {tag}
              </Badge>
            ))}
          </div>
        </CardContent>
        <CardFooter className='p-6 pt-0'>
          <Link href={project.link} className='w-full'>
            <Button variant='outline' className='w-full group/btn gap-2 py-6 rounded-xl'>
              {t('Index.Projects.viewProject')}
              <ArrowRight
                size={16}
                className='group-hover/btn:translate-x-1 transition-transform'
              />
            </Button>
          </Link>
        </CardFooter>
      </Card>
    </motion.div>
  );
}
