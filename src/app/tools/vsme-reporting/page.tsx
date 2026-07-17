import VSMEClient from './VSMEClient';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'VSME Reporting Tool | Demandio',
  description: 'Generate compliant VSME ESG reports quickly and easily.',
  alternates: {
    canonical: 'https://demandio.cloud/tools/vsme-reporting'
  },
  openGraph: {
    title: 'VSME Reporting Tool | Demandio',
    description: 'Generate compliant VSME ESG reports quickly and easily.',
    url: 'https://demandio.cloud/tools/vsme-reporting',
    images: [{ url: 'https://demandio.cloud/og-image.jpg' }]
  }
};

export default function VSMEReportingPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "name": "VSME Reporting Tool",
    "url": "https://demandio.cloud/tools/vsme-reporting",
    "applicationCategory": "BusinessApplication",
    "operatingSystem": "All",
    "description": "Generate compliant VSME ESG reports quickly and easily."
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <VSMEClient />
    </>
  );
}
