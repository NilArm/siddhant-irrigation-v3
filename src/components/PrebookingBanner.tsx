import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { ArrowRight, CalendarClock } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const PrebookingBanner = () => {
    const { trans } = useLanguage();
    const navigate = useNavigate();

    return (
        <section className="bg-primary/5 border-y border-primary/10 py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                    <div className="flex items-start gap-4">
                        <div className="p-3 bg-primary/20 rounded-xl hidden sm:block">
                            <CalendarClock className="w-8 h-8 text-primary" />
                        </div>
                        <div>
                            <h3 className="text-2xl font-bold text-foreground mb-2">
                                {trans.prebooking.banner.title}
                            </h3>
                            <p className="text-muted-foreground max-w-xl">
                                {trans.prebooking.banner.description}
                            </p>
                        </div>
                    </div>

                    <Button
                        className="btn-primary w-full md:w-auto h-12 px-8 text-lg"
                        onClick={() => navigate('/prebooking')}
                    >
                        {trans.prebooking.banner.button}
                        <ArrowRight className="ml-2 w-5 h-5" />
                    </Button>
                </div>
            </div>
        </section>
    );
};

export default PrebookingBanner;
