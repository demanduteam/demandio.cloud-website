'use client';
import { useLang } from '@/components/LangProvider';
import SubsidyTool from '@/components/tools/SubsidyTool';

export default function SubsidyAppClient() {
  const { lang } = useLang();
  return (
    <div className="bg-slate-50 min-h-screen pt-24 pb-24">
      <div className="max-w-6xl mx-auto px-4">
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-200">
          <SubsidyTool lang={lang} />
        </div>
      </div>
    </div>
  );
}
