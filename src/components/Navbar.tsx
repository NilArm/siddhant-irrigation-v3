import { useState } from 'react';
import { Menu, X, Phone, ShoppingCart, Languages } from 'lucide-react';
import { Button } from '@/components/ui/button';
import SILogo from '@/assets/SI-Logo.png';
import { useLanguage } from '@/contexts/LanguageContext';
import { useLocation, Link } from 'react-router-dom';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { trans, language, setLanguage } = useLanguage();
  const location = useLocation();
  const isHome = location.pathname === '/';

  const navLinks = [
    { label: trans.nav.home, href: '/' },
    { label: trans.nav.products, href: isHome ? '#products' : '/#products' },
    { label: trans.nav.categories, href: isHome ? '#categories' : '/#categories' },
    { label: trans.nav.about, href: isHome ? '#why-choose-us' : '/#why-choose-us' },
    { label: trans.nav.contact, href: isHome ? '#contact' : '/#contact' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-card/95 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <div className="flex-shrink-0">
            <a href="/" className="flex items-center gap-2">
              <img src={SILogo} alt="Siddhant Irrigation Logo" className="w-10 h-10 rounded-lg object-contain" />
              <div className="block">
                <h1 className="font-display text-xl font-bold text-foreground">Siddhant Irrigation</h1>
                <p className="text-xs text-muted-foreground -mt-1">{trans.nav.tagline}</p>
              </div>
            </a>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden min-[1150px]:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-muted-foreground hover:text-primary transition-colors font-medium"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="hidden min-[750px]:flex items-center gap-4">
            <a href="tel:+919421463713" className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
              <Phone className="w-4 h-4" />
              <span className="font-medium">+91 9421463713</span>
            </a>

            <Button
              variant="outline"
              size="icon"
              onClick={() => setLanguage(language === 'en' ? 'mr' : 'en')}
              className="rounded-full"
              title={language === 'en' ? "Switch to Marathi" : "Switch to English"}
            >
              <Languages className="w-5 h-5" />
              <span className="sr-only">Toggle Language</span>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="min-[1150px]:hidden p-2"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="min-[1150px]:hidden py-4 border-t border-border">
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-muted-foreground hover:text-primary transition-colors font-medium px-2 py-1"
                  onClick={() => setIsOpen(false)}
                >
                  {link.label}
                </a>
              ))}
              <a href="tel:+919421463713" className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors px-2 py-1 font-medium">
                <Phone className="w-4 h-4" />
                <span>+91 9421463713</span>
              </a>
              <div className="flex items-center justify-between px-2 py-1">
                <span className="text-muted-foreground font-medium">Language</span>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setLanguage(language === 'en' ? 'mr' : 'en')}
                >
                  {language === 'en' ? 'मराठी' : 'English'}
                </Button>
              </div>

            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
