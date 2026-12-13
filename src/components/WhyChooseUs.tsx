import { Truck, Shield, Clock, HeadphonesIcon, Award, Leaf } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

const WhyChooseUs = () => {
  const { trans } = useLanguage();

  const features = [
    {
      icon: Truck,
      title: trans.whyChooseUs.features.delivery.title,
      description: trans.whyChooseUs.features.delivery.description,
    },
    {
      icon: Shield,
      title: trans.whyChooseUs.features.warranty.title,
      description: trans.whyChooseUs.features.warranty.description,
    },
    {
      icon: Clock,
      title: trans.whyChooseUs.features.installation.title,
      description: trans.whyChooseUs.features.installation.description,
    },
    {
      icon: HeadphonesIcon,
      title: trans.whyChooseUs.features.support.title,
      description: trans.whyChooseUs.features.support.description,
    },
    {
      icon: Award,
      title: trans.whyChooseUs.features.quality.title,
      description: trans.whyChooseUs.features.quality.description,
    },
    {
      icon: Leaf,
      title: trans.whyChooseUs.features.eco.title,
      description: trans.whyChooseUs.features.eco.description,
    },
  ];

  return (
    <section id="why-choose-us" className="section-padding bg-primary text-primary-foreground relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-96 h-96 bg-accent rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="inline-block px-4 py-1 bg-primary-foreground/10 text-accent rounded-full text-sm font-medium mb-4">
            {trans.whyChooseUs.tag}
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
            {trans.whyChooseUs.title}
          </h2>
          <p className="text-primary-foreground/70 max-w-2xl mx-auto">
            {trans.whyChooseUs.description}
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="bg-primary-foreground/5 backdrop-blur-sm border border-primary-foreground/10 rounded-2xl p-6 hover:bg-primary-foreground/10 transition-all duration-300 animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-14 h-14 bg-accent/20 rounded-xl flex items-center justify-center mb-4">
                <feature.icon className="w-7 h-7 text-accent" />
              </div>
              <h3 className="font-display text-xl font-bold mb-2">{feature.title}</h3>
              <p className="text-primary-foreground/70">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 pt-12 border-t border-primary-foreground/10">
          {[
            { value: '500+', label: trans.whyChooseUs.stats.products },
            { value: '5000+', label: trans.whyChooseUs.stats.farmers },
            { value: '15+', label: trans.whyChooseUs.stats.experience },
            { value: '500+', label: trans.whyChooseUs.stats.cities },
          ].map((stat, index) => (
            <div
              key={stat.label}
              className="text-center animate-fade-in"
              style={{ animationDelay: `${(index + 6) * 0.1}s` }}
            >
              <p className="font-display text-4xl md:text-5xl font-bold text-accent mb-1">{stat.value}</p>
              <p className="text-primary-foreground/60 text-sm">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
