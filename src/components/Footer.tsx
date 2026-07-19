'use client';

import Link from 'next/link';
import { useLang } from './LangProvider';
import { ShieldCheck, MapPin, Mail } from 'lucide-react';

export default function Footer() {
  const { lang } = useLang();
  
  const content: any = {
    en: {
      desc: "Empowering the Dutch aftermarket with data-driven sustainability and profitability tools.",
      hosted: "Hosted in EU • GDPR Compliant",
      contact: "Contact Us",
      legal: "Legal & Social",
      rights: "© 2026 Demandio Netherlands. Empowering the Transition."
    },
    nl: {
      desc: "Versterking van de Nederlandse aftermarket met datagestuurde duurzaamheids- en winstgevendheidstools.",
      hosted: "Gehost in EU • AVG Proof",
      contact: "Contactgegevens",
      legal: "Legal & Social",
      rights: "© 2026 Demandio Netherlands. Empowering the Transition."
    }
  };
  
  const t = content[lang] || content['nl'];

  return (
    <footer className="bg-slate-900 text-slate-400 py-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <img src="/icon.svg" alt="Demandio Logo" className="w-6 h-6" />
              <span className="text-xl font-bold text-white tracking-tight">Demandio</span>
            </div>
            <p className="text-sm leading-relaxed max-w-xs mb-6">{t.desc}</p>
            <Link href="/privacy" className="flex items-center gap-2 bg-slate-800 w-fit px-3 py-1.5 rounded-full border border-slate-700 hover:bg-slate-700 transition cursor-pointer group">
              <ShieldCheck className="w-4 h-4 text-green-500 group-hover:text-green-400" />
              <span className="text-xs font-semibold text-slate-300 group-hover:text-white">{t.hosted}</span>
            </Link>
          </div>
          
          <div>
            <h3 className="text-white font-bold mb-4">{t.contact}</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-blue-500 shrink-0" />
                <span>
                  Fluwelen Burgwal 58<br/>
                  2511CJ Den Haag<br/>
                  The Netherlands
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-blue-500 shrink-0" />
                <a href="mailto:mikehasanzade@gmail.com" className="hover:text-white transition">mikehasanzade@gmail.com</a>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-white font-bold mb-4">{t.legal}</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="https://www.linkedin.com/company/demandio-cloud" className="hover:text-white transition" target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
              <li><Link href="/privacy" className="hover:text-white transition">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-white transition">Terms of Service</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-slate-800 pt-8 text-center text-sm">
          <p>{t.rights}</p>
        </div>
      </div>
    </footer>
  );
}
