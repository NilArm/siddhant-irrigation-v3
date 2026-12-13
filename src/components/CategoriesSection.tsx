import { useExcelProducts } from '@/hooks/useExcelProducts';
import irrigationImg from '@/assets/irrigation-system.jpg';
import waterFilterImg from '@/assets/water-filter.jpg';
import pipesImg from '@/assets/pipes.jpg';
import sprinklerImg from '@/assets/sprinkler.jpg';
import fittingsImg from '@/assets/fittings.jpg';
import plumbingImg from '@/assets/plumbing.jpg';
import electricalImg from '@/assets/electrical.jpg';
import paintsImg from '@/assets/paints.jpg';
import waterPumpsImg from '@/assets/water-pumps.jpg';
import solarImg from '@/assets/solar.jpg';

import { useLanguage } from '@/contexts/LanguageContext';

interface CategoriesSectionProps {
  onSelectCategory?: (category: string) => void;
}

const CategoriesSection = ({ onSelectCategory }: CategoriesSectionProps) => {
  const { trans } = useLanguage();
  const { products, loading } = useExcelProducts();

  // Get unique categories and count products for each
  const categories = Array.from(new Set(products.map(p => p.productCategory))).map((catName, index) => {
    // Map category names to available images and descriptions (fallback to generic if not found)
    let image = irrigationImg;
    let description = "Quality farming equipment";

    if (catName.includes('Drip')) { image = irrigationImg; description = trans.categories.items.dripDesc; }
    else if (catName.includes('Filter') || catName.includes('Filtration')) { image = waterFilterImg; description = trans.categories.items.filtersDesc; }
    else if (catName.includes('Pipe')) { image = pipesImg; description = trans.categories.items.pipesDesc; }
    else if (catName.includes('Sprinkler')) { image = sprinklerImg; description = trans.categories.items.sprinklersDesc; }
    else if (catName.includes('Fitting')) { image = fittingsImg; description = trans.categories.items.fittingsDesc; }
    else if (catName.includes('Plumbing')) { image = plumbingImg; description = trans.categories.items.plumbingDesc; }
    else if (catName.includes('Electrical')) { image = electricalImg; description = trans.categories.items.electricalDesc; }
    else if (catName.includes('Paint')) { image = paintsImg; description = trans.categories.items.paintsDesc; }
    else if (catName.includes('Pump')) { image = waterPumpsImg; description = trans.categories.items.pumpsDesc; }
    else if (catName.includes('Solar')) { image = solarImg; description = "Sustainable solar solutions"; }

    return {
      id: index + 1,
      name: catName,
      description: description,
      image: image,
      productCount: products.filter(p => p.productCategory === catName).length
    };
  });
  return (
    <section id="categories" className="section-padding bg-muted">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="inline-block px-4 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
            {trans.categories.tag}
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
            {trans.categories.title}
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            {trans.categories.description}
          </p>
        </div>

        {/* Categories Grid */}
        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((category, index) => (
              <a
                key={category.id}
                href="#products"
                onClick={(e) => {
                  e.preventDefault();
                  if (onSelectCategory) {
                    onSelectCategory(category.name);
                  }
                }}
                className="group relative overflow-hidden rounded-2xl aspect-[4/3] animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Image */}
                <img
                  src={category.image}
                  alt={category.name}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-forest-dark/90 via-forest-dark/40 to-transparent" />

                {/* Content */}
                <div className="absolute inset-0 p-6 flex flex-col justify-end">
                  <div className="transform transition-transform duration-300 group-hover:translate-y-[-4px]">
                    <span className="inline-block px-3 py-1 bg-accent/90 text-accent-foreground rounded-full text-xs font-medium mb-3">
                      {category.productCount} {trans.categories.products}
                    </span>
                    <h3 className="font-display text-xl md:text-2xl font-bold text-primary-foreground mb-1">
                      {category.name}
                    </h3>
                    <p className="text-primary-foreground/70 text-sm">
                      {category.description}
                    </p>
                  </div>
                </div>
              </a>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default CategoriesSection;
