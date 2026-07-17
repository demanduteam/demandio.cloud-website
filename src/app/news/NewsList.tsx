'use client';

import { useLang } from '@/components/LangProvider';
import Link from 'next/link';
import Image from 'next/image';
import { ChevronRight, Home } from 'lucide-react';

export default function NewsList({ articles }: { articles: any[] }) {
    const { lang } = useLang();
    
    const filteredArticles = articles.filter(a => a.language === lang);

    const ui: any = {
        en: { title: "Industry Updates", sub: "Real-time alerts on subsidies and automotive regulations.", read: "Read Article", empty: "No articles found for this language." },
        nl: { title: "Sector Updates", sub: "Real-time alerts over subsidies en automotive regelgeving.", read: "Lees Artikel", empty: "Geen artikelen gevonden voor deze taal." }
    };
    const t = ui[lang] || ui.en;

    return (
        <div className="min-h-screen flex flex-col bg-slate-50 font-sans text-slate-800">
            <main className="flex-grow pt-24 pb-20 max-w-7xl mx-auto px-4 w-full">
                <header className="mb-16 animate-fade-in">
                    <h1 className="text-4xl md:text-5xl font-black mb-4 tracking-tight">{t.title}</h1>
                    <p className="text-slate-400 font-medium text-lg">{t.sub}</p>
                </header>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredArticles.map((art) => (
                        <Link href={`/news/${art.slug}`} key={art.slug} className="block animate-fade-in group">
                            <article className="bg-white rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all h-full flex flex-col overflow-hidden">
                                {art.cover_image && (
                                    <div className="w-full h-48 relative bg-slate-100">
                                        <Image src={art.cover_image} alt={art.title} fill className="object-cover" referrerPolicy="no-referrer" />
                                    </div>
                                )}
                                <div className="p-8 flex flex-col flex-grow">
                                    <h2 className="text-xl font-extrabold mb-4 leading-tight text-slate-900 group-hover:text-blue-600 transition-colors">
                                        {art.title}
                                    </h2>
                                    <p className="text-slate-500 text-sm leading-relaxed mb-8 line-clamp-3 flex-grow">
                                        {art.excerpt}
                                    </p>
                                    <div className="flex items-center justify-between pt-6 border-t border-slate-50 mt-auto">
                                        <time className="text-[10px] font-black text-slate-300 uppercase">
                                            {new Date(art.published_at || new Date()).toLocaleDateString(lang === 'nl' ? 'nl-NL' : 'en-US', { year: 'numeric', month: 'short', day: 'numeric' })}
                                        </time>
                                        <span className="text-blue-600 font-black text-[10px] uppercase flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                                            {t.read} <ChevronRight size={14} />
                                        </span>
                                    </div>
                                </div>
                            </article>
                        </Link>
                    ))}
                    {filteredArticles.length === 0 && (
                        <div className="col-span-full py-20 text-center text-slate-400">
                            {t.empty}
                        </div>
                    )}
                </div>
                
                <div className="flex justify-center border-t border-slate-100 pt-12 mt-12">
                    <Link href="/" className="flex items-center gap-3 px-8 py-4 bg-white border border-slate-200 rounded-2xl font-bold text-slate-600 hover:bg-slate-50 hover:text-blue-600 transition shadow-sm">
                        <Home size={20} /> {lang === 'nl' ? 'Terug naar Home' : 'Back to Home'}
                    </Link>
                </div>
            </main>
        </div>
    );
}
