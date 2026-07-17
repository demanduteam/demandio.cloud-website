
import PrivacyClient from './PrivacyClient';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy | Demandio',
  description: 'Demandio Privacy Policy and Data Handling',
  alternates: {
    canonical: 'https://demandio.cloud/privacy'
  },
  openGraph: {
    title: 'Privacy Policy | Demandio',
    description: 'Demandio Privacy Policy and Data Handling',
    url: 'https://demandio.cloud/privacy',
    images: [{ url: 'https://demandio.cloud/og-image.jpg' }]
  }
};

export default function Privacy() {
  return <PrivacyClient />;
}
    