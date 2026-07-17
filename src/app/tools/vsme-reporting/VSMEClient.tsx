'use client';

import { useLang } from '@/components/LangProvider';
import Link from 'next/link';
import { ArrowRight, CheckCircle } from 'lucide-react';

export default function VSMEClient() {
  const { lang } = useLang();

  const content = {
    en: {
      heroTitle: "VSME Reporting Tool",
      heroDesc: "Generate compliant VSME ESG reports quickly and easily.",
      benefitsTitle: "Why use our VSME tool?",
      benefits: ["Save time on compliance", "Ensure data accuracy", "Generate ready-to-use reports"],
      howItWorksTitle: "How it works",
      howItWorks: ["Enter company details", "Fill in ESG data points", "Download final report"],
      faqTitle: "Frequently Asked Questions",
      faqList: [
        { q: "Is this tool free?", a: "The basic assessment is free." },
        { q: "What is VSME?", a: "Voluntary SME standard for ESG reporting in the EU." }
      ],
      ctaTitle: "Ready to master your ESG reporting?",
      ctaBtn: "Start Now"
    },
    nl: {
      heroTitle: "VSME Rapportage Tool",
      heroDesc: "Genereer snel en eenvoudig conforme VSME ESG rapporten.",
      benefitsTitle: "Waarom onze VSME tool gebruiken?",
      benefits: ["Bespaar tijd op compliance", "Zorg voor nauwkeurige data", "Genereer kant-en-klare rapporten"],
      howItWorksTitle: "Hoe het werkt",
      howItWorks: ["Voer bedrijfsgegevens in", "Vul ESG datapunten in", "Download eindrapport"],
      faqTitle: "Veelgestelde Vragen",
      faqList: [
        { q: "Is deze tool gratis?", a: "De basisbeoordeling is gratis." },
        { q: "Wat is VSME?", a: "Vrijwillige MKB-standaard voor ESG-rapportage in de EU." }
      ],
      ctaTitle: "Klaar om uw ESG-rapportage onder de knie te krijgen?",
      ctaBtn: "Start Nu"
    }
  };

  const t = content[lang as keyof typeof content] || content.en;

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Hero */}
      <section className="pt-32 pb-20 text-center px-4 max-w-4xl mx-auto">
        <h1 className="text-5xl font-black text-slate-900 mb-6">{t.heroTitle}</h1>
        <p className="text-xl text-slate-600 mb-10">{t.heroDesc}</p>
      </section>

      
      {/* Benefits */}
      <section className="py-24 bg-white border-y border-slate-200 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-12">{t.benefitsTitle}</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {t.benefits.map((benefit, i) => (
              <div key={i} className="flex flex-col items-center">
                <CheckCircle className="text-blue-600 w-12 h-12 mb-4" />
                <h3 className="text-lg font-bold text-slate-900">{benefit}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-24 bg-slate-50 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-center">{t.howItWorksTitle}</h2>
          <div className="flex flex-col md:flex-row gap-8 justify-center">
            {t.howItWorks.map((step, i) => (
              <div key={i} className="bg-white p-6 rounded-2xl shadow-sm flex-1 text-center border border-slate-100">
                <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-bold text-xl mx-auto mb-4">{i + 1}</div>
                <p className="font-semibold text-slate-800">{step}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 bg-white border-t border-slate-200 px-4">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-center">{t.faqTitle}</h2>
          <div className="space-y-6">
            {t.faqList.map((faq, i) => (
              <div key={i} className="bg-slate-50 p-6 rounded-2xl">
                <h3 className="text-lg font-bold text-slate-900 mb-2">{faq.q}</h3>
                <p className="text-slate-600">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-blue-600 text-white px-4 text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-black mb-8">{t.ctaTitle}</h2>
          <Link href="/tools/vsme-reporting/app" className="inline-flex items-center gap-2 bg-white text-blue-600 font-bold px-8 py-4 rounded-xl hover:bg-slate-100 transition shadow-lg">
            {t.ctaBtn} <ArrowRight size={20} />
          </Link>
        </div>
      </section>
    </div>
  );
}
