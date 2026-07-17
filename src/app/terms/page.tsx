
import TermsClient from './TermsClient';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Terms of Service | Demandio',
  description: 'Demandio Terms of Service',
  alternates: {
    canonical: 'https://demandio.cloud/terms'
  },
  openGraph: {
    title: 'Terms of Service | Demandio',
    description: 'Demandio Terms of Service',
    url: 'https://demandio.cloud/terms',
    images: [{ url: 'https://demandio.cloud/og-image.jpg' }]
  }
};

export default function Terms() {
  return <TermsClient />;
}
    