import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { useEffect, useState } from 'react';

const LanguagePopup = () => {
    const { isLanguageSelected, setLanguage, trans } = useLanguage();
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        // Show popup only if language hasn't been selected yet
        if (!isLanguageSelected) {
            setIsVisible(true);
        } else {
            setIsVisible(false);
        }
    }, [isLanguageSelected]);

    if (!isVisible) return null;

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm animate-in fade-in duration-300">
            <div className="bg-card w-full max-w-sm mx-4 p-6 rounded-xl shadow-2xl border border-border animate-in zoom-in-95 duration-300">
                <h2 className="text-2xl font-bold text-center mb-6 text-foreground">
                    {trans.popup.title}
                </h2>

                <div className="space-y-3">
                    <Button
                        className="w-full h-12 text-lg"
                        onClick={() => setLanguage('en')}
                        variant="outline"
                    >
                        {trans.popup.english}
                    </Button>

                    <Button
                        className="w-full h-12 text-lg bg-primary hover:bg-primary/90"
                        onClick={() => setLanguage('mr')}
                    >
                        {trans.popup.marathi}
                    </Button>
                </div>
            </div>
        </div>
    );
};

export default LanguagePopup;
