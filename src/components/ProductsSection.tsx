import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useLanguage } from '@/contexts/LanguageContext';
import { useExcelProducts } from '@/hooks/useExcelProducts';
import ProductImage from './ProductImage';

interface ProductsSectionProps {
  activeCategory?: string;
  setActiveCategory?: (category: string) => void;
}

const ProductsSection = ({ activeCategory: propActiveCategory, setActiveCategory: propSetActiveCategory }: ProductsSectionProps) => {
  const { trans } = useLanguage();
  const navigate = useNavigate();
  const { products, loading } = useExcelProducts();
  const [localActiveCategory, setLocalActiveCategory] = useState('All');
  const [visibleProducts, setVisibleProducts] = useState(8);
  const [selectedProduct, setSelectedProduct] = useState<any>(null);

  const activeCategory = propActiveCategory !== undefined ? propActiveCategory : localActiveCategory;
  const setActiveCategory = propSetActiveCategory || setLocalActiveCategory;

  const categories = ['All', ...Array.from(new Set(products.map(p => p.productCategory)))];

  const filteredProducts = activeCategory === 'All'
    ? products
    : products.filter(p => p.productCategory === activeCategory);

  const displayedProducts = filteredProducts.slice(0, visibleProducts);

  return (
    <section id="products" className="section-padding bg-background">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-8">
          <span className="inline-block px-4 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
            {trans.products.tag}
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
            {trans.products.title}
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            {trans.products.description}
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => {
                setActiveCategory(category);
                setVisibleProducts(8);
              }}
              className={`px-5 py-2.5 rounded-full font-medium text-sm transition-all duration-300 ${activeCategory === category
                ? 'bg-primary text-primary-foreground shadow-md'
                : 'bg-muted text-muted-foreground hover:bg-muted/80'
                }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {displayedProducts.map((product, index) => (
              <div
                key={product.id}
                className="card-product bg-card animate-scale-in"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                {/* Image Container */}
                <div className="relative aspect-square overflow-hidden bg-muted">
                  <div className="cursor-pointer h-full" onClick={() => setSelectedProduct(product)}>
                    <ProductImage
                      src={product.image}
                      alt={product.productName}
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                      fallbackText="Image not available"
                    />
                  </div>
                  {product.priority <= 3 && (
                    <Badge className="absolute top-3 left-3 bg-accent text-accent-foreground">
                      Best Seller
                    </Badge>
                  )}
                  {product.priority > 3 && product.priority <= 5 && (
                    <Badge className="absolute top-3 left-3 bg-primary text-primary-foreground">
                      Popular
                    </Badge>
                  )}

                  <div className="absolute inset-0 bg-foreground/0 hover:bg-foreground/10 transition-colors duration-300 flex items-center justify-center opacity-0 hover:opacity-100 pointer-events-none group-hover:pointer-events-auto">
                    <Button
                      size="sm"
                      variant="secondary"
                      className="rounded-full pointer-events-auto"
                      onClick={() => setSelectedProduct(product)}
                    >
                      <Eye className="w-4 h-4 mr-2" />
                      {trans.products.quickView}
                    </Button>
                  </div>
                </div>

                {/* Content */}
                <div className="p-4">
                  <p className="text-xs text-muted-foreground mb-1">{product.productCategory}</p>
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h3 className="font-semibold text-foreground line-clamp-2">{product.productName}</h3>
                    {product.authorizedDealer === 'Yes' && (
                      <Badge variant="secondary" className="bg-green-100 text-green-800 hover:bg-green-200 h-5 px-1.5 text-[10px] shrink-0 gap-1">
                        <ShieldCheck className="w-3 h-3" />
                        Authorized
                      </Badge>
                    )}
                  </div>



                  {/* Price */}

                </div>
              </div>
            ))}
          </div>
        )}

        {/* Load More Button */}

        {/* Load More Button */}
        {visibleProducts < filteredProducts.length && (
          <div className="text-center mt-10">
            <Button
              size="lg"
              variant="outline"
              className="rounded-full px-8"
              onClick={() => setVisibleProducts(prev => prev + 4)}
            >
              {trans.products.loadMore}
            </Button>
          </div>
        )}

        {/* Products Count */}
        <p className="text-center text-muted-foreground mt-6">
          {trans.products.showing} {displayedProducts.length} {trans.products.of} {filteredProducts.length} {trans.products.items}
        </p>
      </div>

      {/* Quick View Dialog */}
      <Dialog open={!!selectedProduct} onOpenChange={(open) => !open && setSelectedProduct(null)}>
        <DialogContent className="sm:max-w-[700px] p-0 overflow-hidden bg-card">
          {selectedProduct && (
            <div className="flex flex-col md:flex-row h-full">
              <div className="md:w-1/2 bg-muted relative aspect-square md:aspect-auto">
                <ProductImage
                  src={selectedProduct.image}
                  alt={selectedProduct.productName}
                  className="w-full h-full object-cover"
                  fallbackText="Image not available"
                />
                {selectedProduct.priority <= 3 && (
                  <Badge className="absolute top-4 left-4 bg-accent text-accent-foreground z-10">
                    Best Seller
                  </Badge>
                )}
                {selectedProduct.priority > 3 && selectedProduct.priority <= 5 && (
                  <Badge className="absolute top-4 left-4 bg-primary text-primary-foreground z-10">
                    Popular
                  </Badge>
                )}
              </div>
              <div className="md:w-1/2 p-6 flex flex-col pt-10 md:pt-6">
                <div>
                  <span className="text-sm font-medium text-primary mb-2 block">{selectedProduct.productCategory}</span>
                  <DialogHeader>
                    <DialogTitle className="text-2xl font-bold text-foreground mb-4">
                      {selectedProduct.productName}
                    </DialogTitle>
                  </DialogHeader>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {selectedProduct.authorizedDealer === 'Yes' && (
                      <Badge variant="secondary" className="bg-green-100 text-green-800 text-xs gap-1.5 py-1 px-2.5">
                        <ShieldCheck className="w-3.5 h-3.5" />
                        Authorized Independent Dealer
                      </Badge>
                    )}
                  </div>
                </div>

                <div className="mt-auto">
                  <p className="text-sm text-muted-foreground">
                    Contact us to know more about this product or place an order.
                  </p>
                  <div className="mt-4 flex gap-3">
                    <Button
                      className="w-full"
                      onClick={() => {
                        navigate(`/prebooking?product=${selectedProduct.id}`);
                        setSelectedProduct(null);
                      }}
                    >
                      Get Quote
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default ProductsSection;
