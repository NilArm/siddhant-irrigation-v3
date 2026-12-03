import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { translations } from '@/utils/translations';

type Language = 'en' | 'mr';

interface LanguageContextType {
    language: Language;
    setLanguage: (lang: Language) => void;
    t: (path: string) => string;
    trans: typeof translations.en;
    isLanguageSelected: boolean;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
    const [language, setLanguageState] = useState<Language>('en');
    const [isLanguageSelected, setIsLanguageSelected] = useState(false);

    useEffect(() => {
        const savedLang = localStorage.getItem('app_language') as Language;
        if (savedLang) {
            setLanguageState(savedLang);
            setIsLanguageSelected(true);
        }
    }, []);

    const setLanguage = (lang: Language) => {
        setLanguageState(lang);
        setIsLanguageSelected(true);
        localStorage.setItem('app_language', lang);
    };

    // Helper to get nested properties
    const getNested = (obj: any, path: string) => {
        return path.split('.').reduce((acc, part) => acc && acc[part], obj);
    };

    const t = (path: string): string => {
        const text = getNested(translations[language], path);
        if (!text) {
            console.warn(`Translation missing for key: ${path} in language: ${language}`);
            return path;
        }
        return text;
    };

    const value = {
        language,
        setLanguage,
        t,
        trans: translations[language],
        isLanguageSelected
    };

    return (
        <LanguageContext.Provider value={value}>
            {children}
        </LanguageContext.Provider>
    );
};

export const useLanguage = () => {
    const context = useContext(LanguageContext);
    if (context === undefined) {
        throw new Error('useLanguage must be used within a LanguageProvider');
    }
    return context;
};
