import { useTranslations } from 'next-intl';
import projects from '@/data/projects.json';
import { ShowcaseCard } from '@/components/showcase-card';
import ContactSection from '@/components/contact-section';
import { Badge } from '@/components/ui/badge';

export default function Home() {
  const t = useTranslations('Index');
  const s = useTranslations('Services');

  return (
    <main className='min-h-screen bg-background text-foreground transition-colors duration-300'>
      {/* Hero Section */}
      <section className='relative flex flex-col items-center justify-center pt-20 pb-32 px-4 text-center overflow-hidden'>
        {/* Decorative Gradients */}
        <div className='absolute top-0 -left-20 w-72 h-72 bg-purple-500/20 rounded-full blur-[120px]' />
        <div className='absolute bottom-10 -right-20 w-72 h-72 bg-teal-500/20 rounded-full blur-[120px]' />

        <div className='relative space-y-6 max-w-4xl mx-auto'>
          <h1 className='text-5xl md:text-7xl font-extrabold tracking-tight bg-linear-to-br from-purple-400 to-teal-400 bg-clip-text text-transparent pb-2'>
            qConcept
          </h1>
          <h2 className='text-3xl md:text-5xl font-bold'>{t('title')}</h2>
          <p className='text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed'>
            {t('description')}
          </p>
          <div className='flex flex-wrap justify-center gap-4 pt-8'>
            <button className='px-8 py-4 bg-purple-600 hover:bg-purple-700 text-white rounded-full font-semibold transition-all shadow-lg shadow-purple-500/25'>
              {t('getStarted')}
            </button>
            <button className='px-8 py-4 border border-border bg-background/50 backdrop-blur-md hover:bg-accent rounded-full font-semibold transition-all'>
              {t('downloadCv')}
            </button>
          </div>
        </div>
      </section>

      {/* Projects Showcase */}
      <section className='py-24 px-4'>
        <div className='max-w-6xl mx-auto'>
          <div className='flex flex-col md:flex-row justify-between items-end mb-16 gap-6'>
            <div className='space-y-4'>
              <Badge className='bg-purple-500/10 text-purple-500 border-purple-500/20 px-4 py-1'>
                Portfolio
              </Badge>
              <h2 className='text-4xl md:text-5xl font-bold tracking-tight'>
                {t('Projects.title')}
              </h2>
            </div>
          </div>
          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'>
            {projects.map((project) => (
              <ShowcaseCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className='py-24 px-4 bg-accent/30'>
        <div className='max-w-6xl mx-auto'>
          <h2 className='text-3xl font-bold text-center mb-16'>{s('title')}</h2>
          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8'>
            <ServiceCard
              title={s('design.title')}
              description={s('design.description')}
              icon='🎨'
            />
            <ServiceCard
              title={s('development.title')}
              description={s('development.description')}
              icon='💻'
            />
            <ServiceCard title={s('ai.title')} description={s('ai.description')} icon='🧠' />
            <ServiceCard
              title={s('hosting.title')}
              description={s('hosting.description')}
              icon='☁️'
            />
          </div>
        </div>
      </section>

      <ContactSection />
    </main>
  );
}

function ServiceCard({
  title,
  description,
  icon,
}: {
  title: string;
  description: string;
  icon: string;
}) {
  return (
    <div className='p-8 rounded-3xl border border-border bg-background/50 backdrop-blur-xl hover:border-purple-500/50 transition-all group'>
      <div className='text-4xl mb-6 group-hover:scale-110 transition-transform'>{icon}</div>
      <h3 className='text-xl font-bold mb-4'>{title}</h3>
      <p className='text-muted-foreground leading-relaxed italic'>{description}</p>
    </div>
  );
}
