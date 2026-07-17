export const dynamic = "force-static";
import { MetadataRoute } from 'next';
import { supabase } from '@/lib/supabase';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  let articles = [];
  try {
    const { data } = await supabase
      .from('articles')
      .select('slug, updated_at, published_at')
      .eq('status', 'published');
    if (data) {
      articles = data;
    }
  } catch (err) {
    console.error('Exception fetching sitemap articles:', err);
  }

  const articleEntries: MetadataRoute.Sitemap = articles.map((article) => ({
    url: `https://demandio.cloud/news/${article.slug}`,
    lastModified: new Date(article.updated_at || article.published_at || new Date()),
    changeFrequency: 'weekly',
    priority: 0.7,
  }));

  return [
    {
      url: 'https://demandio.cloud',
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 1,
    },
    {
      url: 'https://demandio.cloud/tools',
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://demandio.cloud/news',
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.7,
    },
    {
      url: 'https://demandio.cloud/privacy',
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 0.5,
    },
    {
      url: 'https://demandio.cloud/terms',
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 0.5,
    },
    ...articleEntries,
  ];
}
