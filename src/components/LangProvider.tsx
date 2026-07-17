'use client';

import { createContext, useContext, useState, useEffect } from 'react';

type LangContextType = {
  lang: string;
  setLang: (lang: string) => void;
};

const LangContext = createContext<LangContextType>({
  lang: 'nl',
  setLang: () => {},
});

export function LangProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState('nl');

  useEffect(() => {
    const saved = localStorage.getItem('demandio_lang');
    if (saved) {
      setLangState(saved);
    }
  }, []);

  const setLang = (newLang: string) => {
    localStorage.setItem('demandio_lang', newLang);
    setLangState(newLang);
  };

  return (
    <LangContext.Provider value={{ lang, setLang }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang() {
  return useContext(LangContext);
}
