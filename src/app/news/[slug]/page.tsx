import { supabase } from '@/lib/supabase';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronLeft, Calendar, User } from 'lucide-react';

export const revalidate = 60;

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  let data = null;
  try {
    const res = await supabase
      .from('articles')
      .select('title, excerpt, meta_title, meta_description, cover_image')
      .eq('slug', slug)
      .eq('status', 'published')
      .single();
    data = res.data;
  } catch (err) {
    console.error('Exception in generateMetadata:', err);
  }

  if (!data) return {};

  const title = data.meta_title || data.title;
  const description = data.meta_description || data.excerpt;

  return {
    title,
    description,
    alternates: {
      canonical: `https://demandio.cloud/news/${slug}`
    },
    openGraph: {
      title,
      description,
      images: data.cover_image ? [{ url: data.cover_image }] : [],
      type: 'article',
    }
  };
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  
  let article = null;
  let error = null;

  try {
    const res = await supabase
      .from('articles')
      .select('*')
      .eq('slug', slug)
      .eq('status', 'published')
      .single();
    article = res.data;
    error = res.error;
  } catch (err) {
    console.error('Exception in ArticlePage:', err);
    error = err;
  }

  if (error || !article) {
    notFound();
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": article.meta_title || article.title,
    "description": article.meta_description || article.excerpt,
    "datePublished": article.published_at || article.created_at,
    "dateModified": article.updated_at || article.created_at,
    "author": {
      "@type": "Organization",
      "name": article.author_name || "Demandio Team"
    },
    "image": article.cover_image ? [article.cover_image] : undefined
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      
      <main className="min-h-screen bg-slate-50 pt-20 pb-24">
        <article className="max-w-4xl mx-auto px-4 w-full">
          
          <Link href="/news" className="inline-flex items-center text-slate-500 hover:text-blue-600 transition-colors mb-12 font-medium">
            <ChevronLeft size={16} className="mr-1" /> Back to News
          </Link>

          <header className="mb-16">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-tight mb-8">
              {article.title}
            </h1>
            
            <div className="flex flex-wrap items-center gap-6 text-sm text-slate-500 font-medium">
              <div className="flex items-center gap-2">
                <Calendar size={16} className="text-blue-600" />
                <time dateTime={article.published_at || article.created_at}>
                  {new Date(article.published_at || article.created_at).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                </time>
              </div>
              <div className="flex items-center gap-2">
                <User size={16} className="text-blue-600" />
                <span>{article.author_name || "Demandio Team"}</span>
              </div>
            </div>
          </header>

          {article.cover_image && (
            <figure className="mb-16 rounded-[2rem] overflow-hidden shadow-sm relative h-[400px] md:h-[500px] w-full bg-slate-200">
              <Image 
                src={article.cover_image} 
                alt={article.title} 
                fill 
                className="object-cover"
                referrerPolicy="no-referrer"
                priority
              />
            </figure>
          )}

          <div className="prose prose-lg prose-slate max-w-none 
                          prose-headings:font-bold prose-headings:tracking-tight 
                          prose-a:text-blue-600 hover:prose-a:text-blue-700
                          prose-img:rounded-2xl prose-img:shadow-sm">
            <div dangerouslySetInnerHTML={{ __html: article.content }} />
          </div>
          
        </article>
      </main>
    </>
  );
}

export async function generateStaticParams() {
  const { data } = await supabase.from('articles').select('slug').eq('status', 'published');
  return (data || []).map((article) => ({ slug: article.slug }));
}
