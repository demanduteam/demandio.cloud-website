import HomeClient from './HomeClient';
import { Metadata } from 'next';
import { supabase } from '@/lib/supabase';

export const metadata: Metadata = {
  title: 'Home | Demandio',
  description: 'The Operating System for the Sustainable Aftermarket.',
  alternates: {
    canonical: 'https://demandio.cloud/'
  },
  openGraph: {
    title: 'Home | Demandio',
    description: 'The Operating System for the Sustainable Aftermarket.',
    url: 'https://demandio.cloud/',
    images: [{ url: 'https://demandio.cloud/og-image.jpg' }]
  }
};

export const revalidate = 60;

export default async function Home() {
  let articles = [];
  try {
    const { data } = await supabase
      .from('articles')
      .select('title, slug, excerpt, published_at, cover_image, language')
      .eq('status', 'published')
      .order('published_at', { ascending: false })
      .limit(20);
    
    if (data) {
      articles = data;
    }
  } catch (err) {
    console.error('Exception fetching home articles:', err);
  }

  return <HomeClient recentArticles={articles} />;
}
