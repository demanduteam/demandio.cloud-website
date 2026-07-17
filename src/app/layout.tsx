import Script from 'next/script';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { LangProvider } from '@/components/LangProvider';
import NavbarWrapper from '@/components/NavbarWrapper';
import Footer from '@/components/Footer';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: {
    default: 'Demandio | Navigate the Future of Sustainable Business',
    template: '%s | Demandio'
  },
  description: 'Demandio empowers your company with advanced tools for VSME Reporting and Subsidy Finding. Simplify compliance and maximize opportunities.',
  keywords: ['VSME', 'Reporting', 'Sustainability', 'Subsidies', 'Green Transition', 'EU', 'SME'],
  authors: [{ name: 'Demandio' }],
  openGraph: {
    title: 'Demandio | Ecosystem for Sustainable Business',
    description: 'Demandio empowers your company with advanced tools for VSME Reporting and Subsidy Finding.',
    url: 'https://demandio.cloud',
    siteName: 'Demandio',
    locale: 'en_US',
    type: 'website',
  },
  icons: {
    icon: '/favicon.svg',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      
        
        

      <body className={inter.className}>

        <Script id="clarity-script" strategy="afterInteractive">
          {`
            (function(c,l,a,r,i,t,y){
                c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
                y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
            })(window, document, "clarity", "script", "xnt9muexi4");
          `}
        </Script>
        <Script src="https://www.googletagmanager.com/gtag/js?id=G-QV8QXP741X" strategy="afterInteractive" />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());

            gtag('config', 'G-QV8QXP741X');
          `}
        </Script>

        <LangProvider>
          <NavbarWrapper />
          {children}
          <Footer />
        </LangProvider>
      </body>
    </html>
  );
}
