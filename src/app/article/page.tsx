'use client';

import { useLang } from '@/components/LangProvider';

export default function Article() {
  const { lang, setLang } = useLang();
  return <div>Article Content</div>;
}
