import SubsidyClient from './SubsidyClient';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Subsidy Calculator | Demandio',
  description: 'Discover EU and local subsidies you are eligible for.',
  alternates: {
    canonical: 'https://demandio.cloud/tools/subsidy-calculator'
  },
  openGraph: {
    title: 'Subsidy Calculator | Demandio',
    description: 'Discover EU and local subsidies you are eligible for.',
    url: 'https://demandio.cloud/tools/subsidy-calculator',
    images: [{ url: 'https://demandio.cloud/og-image.jpg' }]
  }
};

export default function SubsidyCalculatorPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "name": "Subsidy Calculator",
    "url": "https://demandio.cloud/tools/subsidy-calculator",
    "applicationCategory": "BusinessApplication",
    "operatingSystem": "All",
    "description": "Discover EU and local subsidies you are eligible for."
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SubsidyClient />
    </>
  );
}
