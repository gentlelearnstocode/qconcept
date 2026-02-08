import { LocaleSwitcher } from './locale-switcher';
import { Link } from '@/i18n/routing';
import Logo from './logo';
import { useTranslations } from 'next-intl';
import config from '@/data/config.json';

export default function Header() {
  const t = useTranslations('Index');

  return (
    <header className='sticky top-0 z-50 w-full border-b border-border bg-background/60 backdrop-blur-md px-6 py-3 flex items-center justify-between'>
      <Link href='/'>
        <Logo />
      </Link>

      <div className='flex items-center gap-4'>
        <LocaleSwitcher />
        <a href={`mailto:${config.site.email}`}>
          <button className='hidden sm:block px-4 py-2 bg-foreground text-background rounded-full text-sm font-medium hover:opacity-90 transition-opacity'>
            {t('contactButton')}
          </button>
        </a>
      </div>
    </header>
  );
}
