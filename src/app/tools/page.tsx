
import ToolsClient from './ToolsClient';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Sustainability Tools | Demandio',
  description: 'Advanced tools for VSME Reporting and Subsidy Finding.',
  alternates: {
    canonical: 'https://demandio.cloud/tools'
  },
  openGraph: {
    title: 'Sustainability Tools | Demandio',
    description: 'Advanced tools for VSME Reporting and Subsidy Finding.',
    url: 'https://demandio.cloud/tools',
    images: [{ url: 'https://demandio.cloud/og-image.jpg' }]
  }
};

export default function ToolsPage() {
  return <ToolsClient />;
}
