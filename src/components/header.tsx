import { ModeToggle } from './mode-toggle';
import { LocaleSwitcher } from './locale-switcher';
import { Link } from '@/i18n/routing';

export default function Header() {
  return (
    <header className='sticky top-0 z-50 w-full border-b border-border bg-background/60 backdrop-blur-md px-6 py-3 flex items-center justify-between'>
      <Link
        href='/'
        className='text-xl font-bold tracking-tighter hover:opacity-80 transition-opacity'
      >
        qConcept
      </Link>

      <div className='flex items-center gap-4'>
        <LocaleSwitcher />
        <ModeToggle />
        <Link href='#contact'>
          <button className='hidden sm:block px-4 py-2 bg-foreground text-background rounded-full text-sm font-medium hover:opacity-90 transition-opacity'>
            Contact
          </button>
        </Link>
      </div>
    </header>
  );
}
