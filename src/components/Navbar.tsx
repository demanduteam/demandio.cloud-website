'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Car, Globe, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { useLang } from './LangProvider';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const { lang, setLang } = useLang();

  const isHome = pathname === '/';

  const content: any = {
    en: { nav: { solutions: "Solutions", pillars: "Ecosystem", news: "News", roadmap: "The Journey", contact: "Contact", tools: "Tools" } },
    nl: { nav: { solutions: "Oplossingen", pillars: "Ecosysteem", news: "Nieuws", roadmap: "De Reis", contact: "Contact", tools: "Hulpmiddelen" } }
  };

  const t = content[lang] || content['nl'];

  const handleNavClick = (hash: string) => {
    setMobileMenuOpen(false);
    if (isHome) {
      document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' });
    } else {
      router.push('/#' + hash);
    }
  };

  const handleLogoClick = () => {
    if (isHome) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      router.push('/');
    }
  };

  return (
    <nav className="bg-white shadow-sm fixed w-full z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center cursor-pointer" onClick={() => handleLogoClick()}>
            <span className="text-2xl font-bold text-blue-600 flex items-center gap-2 tracking-tight">
              <div className="bg-blue-600 p-1.5 rounded-lg text-white">
                <Car className="w-5 h-5" />
              </div>
              Demandio
            </span>
          </div>
          
          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            <button onClick={() => handleNavClick('roles')} className="text-slate-600 hover:text-blue-600 font-medium text-sm">{t.nav.solutions}</button>
            <button onClick={() => handleNavClick('pillars')} className="text-slate-600 hover:text-blue-600 font-medium text-sm">{t.nav.pillars}</button>
            <Link href="/news" className="text-slate-600 hover:text-blue-600 font-medium text-sm">{t.nav.news}</Link>
            <Link href="/tools" className="text-slate-600 hover:text-blue-600 font-medium text-sm">{t.nav.tools}</Link>
            <button onClick={() => handleNavClick('roadmap')} className="text-slate-600 hover:text-blue-600 font-medium text-sm">{t.nav.roadmap}</button>
            
            <button 
              onClick={() => setLang(lang === 'en' ? 'nl' : 'en')}
              className="flex items-center gap-1 bg-slate-100 px-3 py-1 rounded-full text-xs font-semibold text-slate-700 hover:bg-slate-200 transition"
            >
              <Globe className="w-3.5 h-3.5" />
              {lang === 'en' ? 'NL' : 'EN'}
            </button>
            <button onClick={() => handleNavClick('contact')} className="bg-[#1e3a8a] text-white px-5 py-2 rounded-lg hover:bg-blue-900 transition font-medium text-sm">
              {t.nav.contact}
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-4">
            <button 
              onClick={() => setLang(lang === 'en' ? 'nl' : 'en')}
              className="flex items-center gap-1 bg-slate-100 px-2 py-1 rounded-full text-xs font-bold text-slate-700"
            >
              {lang.toUpperCase()}
            </button>
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-slate-600">
              {mobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t p-4 space-y-4">
          <button onClick={() => handleNavClick('roles')} className="block w-full text-left text-slate-600 font-medium">{t.nav.solutions}</button>
          <button onClick={() => handleNavClick('pillars')} className="block w-full text-left text-slate-600 font-medium">{t.nav.pillars}</button>
          <Link href="/news" className="block w-full text-left text-slate-600 font-medium" onClick={()=>setMobileMenuOpen(false)}>{t.nav.news}</Link>
          <Link href="/tools" className="block w-full text-left text-slate-600 font-medium" onClick={()=>setMobileMenuOpen(false)}>{t.nav.tools}</Link>
          <button onClick={() => handleNavClick('roadmap')} className="block w-full text-left text-slate-600 font-medium">{t.nav.roadmap}</button>
          <button onClick={() => handleNavClick('contact')} className="block w-full text-left text-blue-600 font-bold">{t.nav.contact}</button>
        </div>
      )}
    </nav>
  );
}
