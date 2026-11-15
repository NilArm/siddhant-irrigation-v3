import { Facebook, Instagram, Youtube, Phone, Mail, MapPin, MessageCircle } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import SILogo from '@/assets/SI-Logo.png';
import { useLanguage } from '@/contexts/LanguageContext';
import { useExcelProducts } from '@/hooks/useExcelProducts';

const Footer = () => {
  const { trans } = useLanguage();
  const location = useLocation();
  const isHome = location.pathname === '/';
  const currentYear = new Date().getFullYear();
  const { products } = useExcelProducts();

  // Get unique categories for dynamic footer links
  const availableCategories = Array.from(new Set(products.map(p => p.productCategory))).map(catName => {
    let displayName = catName;
    if (catName.includes('Drip')) displayName = trans.products.categories.drip;
    else if (catName.includes('Filter')) displayName = trans.products.categories.filters;
    else if (catName.includes('Pipe')) displayName = trans.products.categories.pipes;
    else if (catName.includes('Sprinkler')) displayName = trans.products.categories.sprinklers;
    else if (catName.includes('Fitting')) displayName = trans.products.categories.fittings;
    else if (catName.includes('Plumbing')) displayName = trans.products.categories.plumbing;
    else if (catName.includes('Electrical')) displayName = trans.products.categories.electrical;
    else if (catName.includes('Paint')) displayName = trans.products.categories.paints;
    else if (catName.includes('Pump')) displayName = trans.products.categories.pumps;

    return {
      name: catName, // Raw name for filtering
      label: displayName // Localized display name
    };
  });

  const companyLinks = [
    { label: trans.footer.links.about, href: isHome ? '#why-choose-us' : '/#why-choose-us' },
    { label: trans.footer.links.contact, href: isHome ? '#contact' : '/#contact' },
    { label: trans.footer.links.careers, href: '#' },
    { label: trans.footer.links.blog, href: '#' },
    { label: trans.footer.links.testimonials, href: '#' },
    { label: trans.footer.links.faqs, href: '#' },
  ];

  const supportLinks = [
    { label: trans.footer.links.installation, href: '#' },
    { label: trans.footer.links.catalog, href: '#' },
    { label: trans.footer.links.warranty, href: '#' },
    { label: trans.footer.links.return, href: '#' },
    { label: trans.footer.links.bulk, href: '#' },
    { label: trans.footer.links.dealer, href: '#' },
  ];

  return (
    <footer className="bg-forest-dark text-primary-foreground">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <img src={SILogo} alt="Siddhant Irrigation Logo" className="w-10 h-10 rounded-lg object-contain" />
              <div>
                <h2 className="font-display text-xl font-bold">Siddhant Irrigation</h2>
                <p className="text-xs text-primary-foreground/60">{trans.footer.tagline}</p>
              </div>
            </div>
            <p className="text-primary-foreground/70 mb-6 max-w-sm">
              {trans.footer.description}
            </p>

            {/* Contact Info */}
            <div className="space-y-2 mb-6">
              <a href="tel:+919421463713" className="flex items-center gap-2 text-primary-foreground/70 hover:text-accent transition-colors">
                <Phone className="w-4 h-4" />
                <span>+91 9421463713</span>
              </a>
              <a href="mailto:siddhantirrigation@yahoo.com" className="flex items-center gap-2 text-primary-foreground/70 hover:text-accent transition-colors">
                <Mail className="w-4 h-4" />
                <span>siddhantirrigation@yahoo.com</span>
              </a>
              <div className="flex items-start gap-2 text-primary-foreground/70">
                <MapPin className="w-4 h-4 mt-0.5 min-w-4" />
                <a
                  href="https://maps.app.goo.gl/JSUTJoVCWVp4BYTi8"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-accent transition-colors"
                >

                  {trans.contact.addressLine1} {trans.contact.addressLine2}
                </a>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex gap-3">
              <a href="#" className="w-10 h-10 bg-primary-foreground/10 rounded-lg flex items-center justify-center hover:bg-accent hover:text-accent-foreground transition-all duration-300">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="https://www.instagram.com/siddhantirrigation" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-primary-foreground/10 rounded-lg flex items-center justify-center hover:bg-accent hover:text-accent-foreground transition-all duration-300">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="https://wa.me/919421463713" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-primary-foreground/10 rounded-lg flex items-center justify-center hover:bg-accent hover:text-accent-foreground transition-all duration-300">
                <MessageCircle className="w-5 h-5" />
              </a>
              <a href="https://www.youtube.com/@siddhantirrigationcentre6291" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-primary-foreground/10 rounded-lg flex items-center justify-center hover:bg-accent hover:text-accent-foreground transition-all duration-300">
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Products */}
          <div>
            <h3 className="font-display text-lg font-bold mb-4">{trans.footer.products}</h3>
            <ul className="space-y-2">
              {availableCategories.length > 0 ? (
                availableCategories.map((cat) => (
                  <li key={cat.name}>
                    <a
                      href={`/?category=${encodeURIComponent(cat.name)}#products`}
                      className="text-primary-foreground/70 hover:text-accent transition-colors"
                    >
                      {cat.label}
                    </a>
                  </li>
                ))
              ) : (
                <li className="text-primary-foreground/50 text-sm">Loading categories...</li>
              )}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-display text-lg font-bold mb-4">{trans.footer.company}</h3>
            <ul className="space-y-2">
              {companyLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-primary-foreground/70 hover:text-accent transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="font-display text-lg font-bold mb-4">{trans.footer.support}</h3>
            <ul className="space-y-2">
              {supportLinks.map((link) => (
                <li key={link.label}>
                  <a href={isHome ? '#contact' : '/#contact'} className="text-primary-foreground/70 hover:text-accent transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-primary-foreground/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex flex-col items-center md:items-start gap-1">
              <p className="text-primary-foreground/60 text-sm text-center md:text-left">
                © {currentYear} {trans.footer.rights}
              </p>
              <p className="text-primary-foreground/40 text-xs text-center md:text-left">
                Created by <span className="text-primary-foreground/60">Nilesh Armal</span>
              </p>
            </div>
            <div className="flex gap-6">
              <a href="/privacy" className="text-primary-foreground/60 hover:text-accent text-sm transition-colors">
                {trans.footer.privacy}
              </a>
              <a href="/terms" className="text-primary-foreground/60 hover:text-accent text-sm transition-colors">
                {trans.footer.terms}
              </a>
              <a href="/sitemap" className="text-primary-foreground/60 hover:text-accent text-sm transition-colors">
                {trans.footer.sitemap}
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
