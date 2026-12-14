import { useLanguage } from '@/contexts/LanguageContext';
import { Building2, Award, CheckCircle2 } from 'lucide-react';

const BrandsSection = () => {
    const { trans } = useLanguage();

    const brands = [
        { name: "Jain Irrigation", icon: Building2 },
        { name: "Supreme", icon: CheckCircle2 },
        { name: "Prayag", icon: Award },
        { name: "PSG", icon: Building2 },
        { name: "Texmo", icon: Award },
        { name: "Sona", icon: CheckCircle2 },
        { name: "Plumtek", icon: Building2 },
        { name: "Kana", icon: Award },
        { name: "HP Adhesives", icon: CheckCircle2 },
        { name: "Jalmoti", icon: Building2 },
        { name: "Berger Paints", icon: Award },
        { name: "Great White Electricals", icon: CheckCircle2 },
        { name: "Rainbow Water Tanks", icon: Building2 },
    ];

    return (
        <section id="brands" className="section-padding bg-muted/30">
            <div className="max-w-7xl mx-auto">
                {/* Section Header */}
                <div className="text-center mb-12">
                    <span className="inline-block px-4 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
                        {trans.brands.subtitle}
                    </span>
                    <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
                        {trans.brands.title}
                    </h2>
                    <p className="text-muted-foreground max-w-2xl mx-auto">
                        {trans.brands.description}
                    </p>
                </div>

                {/* Brands Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    {brands.map((brand, index) => (
                        <div
                            key={index}
                            className="bg-background border border-border p-6 rounded-xl flex flex-col items-center justify-center text-center hover:shadow-lg transition-all duration-300 hover:border-primary/50 group"
                        >
                            <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mb-4 group-hover:bg-primary/10 transition-colors">
                                <brand.icon className="w-8 h-8 text-muted-foreground group-hover:text-primary transition-colors" />
                            </div>
                            <h3 className="font-bold text-lg text-foreground">{brand.name}</h3>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default BrandsSection;
