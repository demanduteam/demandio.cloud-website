import { supabase } from '@/lib/supabase';
import NewsList from './NewsList';

export const revalidate = 60; // optionally revalidate every 60 seconds

export const metadata = {
  title: 'News | Demandio',
  description: 'Real-time alerts on subsidies and automotive regulations.',
};

export default async function NewsPage() {
  let articles = [];
  try {
    const { data, error } = await supabase
      .from('articles')
      .select('title, slug, excerpt, published_at, cover_image, language')
      .eq('status', 'published')
      .order('published_at', { ascending: false });

    if (error) {
      console.error('Error fetching articles:', error);
    } else {
      articles = data || [];
    }
  } catch (err) {
    console.error('Exception fetching articles:', err);
  }

  return <NewsList articles={articles} />;
}
