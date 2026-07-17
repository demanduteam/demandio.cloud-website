'use client';
import { useLang } from '@/components/LangProvider';
import VSMETool from '@/components/tools/VSMETool';

export default function VSMEAppClient() {
  const { lang } = useLang();
  return (
    <div className="bg-slate-50 min-h-screen pt-24 pb-24">
      <div className="max-w-6xl mx-auto px-4">
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-200">
          <VSMETool lang={lang} />
        </div>
      </div>
    </div>
  );
}
