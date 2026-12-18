import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import CategoriesSection from '@/components/CategoriesSection';
import ProductsSection from '@/components/ProductsSection';
import WhyChooseUs from '@/components/WhyChooseUs';
import TestimonialsSection from '@/components/TestimonialsSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';
import BrandsSection from '@/components/BrandsSection';
import PrebookingBanner from '@/components/PrebookingBanner';

const Index = () => {
  const [searchParams] = useSearchParams();
  const categoryParam = searchParams.get('category');
  const [activeCategory, setActiveCategory] = useState('All');

  useEffect(() => {
    if (categoryParam) {
      setActiveCategory(categoryParam);
      // Ensure smooth scroll to products after category update
      setTimeout(() => {
        const element = document.getElementById('products');
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    }
  }, [categoryParam]);

  const handleCategorySelect = (category: string) => {
    setActiveCategory(category);
    // Smooth scroll to products is already handled by the duplicate link or we can enforce it here
    const element = document.getElementById('products');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      <HeroSection />
      <PrebookingBanner />
      <CategoriesSection onSelectCategory={handleCategorySelect} />
      <ProductsSection activeCategory={activeCategory} setActiveCategory={setActiveCategory} />
      <WhyChooseUs />
      <TestimonialsSection />

      <BrandsSection />
      <ContactSection />
      <Footer />
    </div>
  );
};

export default Index;
