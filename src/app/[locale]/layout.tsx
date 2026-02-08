import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import { ThemeProvider } from '@/providers/theme-provider';
import Header from '@/components/header';
import CustomCursorWrapper from '@/components/custom-cursor-wrapper';
import StarField from '@/components/star-field';
import { Inter } from 'next/font/google';
import './globals.css';
import { Metadata } from 'next';
import config from '@/data/config.json';

const inter = Inter({ subsets: ['latin'] });

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  themeColor: '#000000',
};

export const metadata: Metadata = {
  metadataBase: new URL(config.site.url),
  title: {
    default: 'qConcept | Building Products',
    template: '%s | qConcept',
  },
  description:
    'Software Design and Development. Elevating brands through futuristic design and high-performance technology.',
  keywords: [
    'Software Development',
    'Web Design',
    'Next.js',
    'React',
    'TypeScript',
    'Tailwind CSS',
    'Portfolio',
    'qConcept',
  ],
  authors: [{ name: 'Quoc Dao', url: config.site.url }],
  creator: 'Quoc Dao',
  publisher: 'qConcept',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: 'qConcept | Building Products',
    description:
      'Software Design and Development. Elevating brands through futuristic design and high-performance technology.',
    url: config.site.url,
    siteName: 'qConcept',
    images: [
      {
        url: '/thienan-site.png',
        width: 1200,
        height: 630,
        alt: 'qConcept Portfolio',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'qConcept | Building Products',
    description:
      'Software Design and Development. Elevating brands through futuristic design and high-performance technology.',
    creator: '@qconcept',
    images: ['/thienan-site.png'],
  },
  icons: {
    icon: '/icon.svg',
    shortcut: '/icon.svg',
    apple: '/icon.svg',
  },
  manifest: '/manifest.webmanifest',
};

export function generateStaticParams() {
  return [{ locale: 'en' }, { locale: 'vi' }];
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const messages = await getMessages();

  return (
    <html lang={locale} suppressHydrationWarning>
      <body
        className={`${inter.className} antialiased selection:bg-purple-500/30 selection:text-white`}
      >
        <NextIntlClientProvider messages={messages} locale={locale}>
          <ThemeProvider
            attribute='class'
            defaultTheme='dark'
            forcedTheme='dark'
            enableSystem
            disableTransitionOnChange
          >
            <StarField />
            <CustomCursorWrapper />
            <Header />
            <div className='relative z-10'>{children}</div>
          </ThemeProvider>
        </NextIntlClientProvider>
        <script
          type='application/ld+json'
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Person',
              name: 'Quoc Dao',
              url: config.site.url,
              jobTitle: 'Software Engineer',
              worksFor: {
                '@type': 'Organization',
                name: 'qConcept',
              },
            }),
          }}
        />
      </body>
    </html>
  );
}
