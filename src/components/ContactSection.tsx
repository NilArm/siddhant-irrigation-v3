import { useState, useRef, FormEvent } from 'react';
import { Phone, Mail, MapPin, Clock, Send, Loader2 } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import emailjs from '@emailjs/browser';

const ContactSection = () => {
  const { trans } = useLanguage();
  const formRef = useRef<HTMLFormElement>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (!formRef.current) return;

    // Basic validation
    const formData = new FormData(formRef.current);
    const name = formData.get('user_name');
    const email = formData.get('user_email');
    const phone = formData.get('user_phone');
    const message = formData.get('message');

    if (!name || !email || !phone || !message) {
      toast.error('Please fill in all required fields');
      return;
    }

    setLoading(true);

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      toast.error('Email service is not configured. Please contact support.');
      console.error('EmailJS environment variables are missing.');
      setLoading(false);
      return;
    }

    try {
      await emailjs.sendForm(
        serviceId,
        templateId,
        formRef.current,
        publicKey
      );
      toast.success('Message sent successfully! We will contact you soon.');
      formRef.current.reset();
    } catch (error) {
      console.error('EmailJS Error:', error);
      toast.error('Failed to send message. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="section-padding bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left - Contact Info */}
          <div>
            <div className="text-center mb-12">
              <span className="inline-block px-4 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
                {trans.contact.tag}
              </span>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
                {trans.contact.title}
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                {trans.contact.description}
              </p>
            </div>

            {/* Contact Info */}
            <div className="space-y-6">
              <div className="flex items-start space-x-4 bg-background p-6 rounded-xl shadow-sm border border-border">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <Phone className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-1">{trans.contact.call}</h3>
                  <a href="tel:+919421463713" className="text-primary font-medium text-lg hover:underline">+91 9421463713</a>
                </div>
              </div>

              <div className="flex items-start space-x-4 bg-background p-6 rounded-xl shadow-sm border border-border">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <Mail className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-1">{trans.contact.email}</h3>
                  <a href="mailto:siddhantirrigation@yahoo.com" className="text-muted-foreground hover:text-primary transition-colors">siddhantirrigation@yahoo.com</a>
                </div>
              </div>

              <div className="flex items-start space-x-4 bg-background p-6 rounded-xl shadow-sm border border-border">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <MapPin className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-1">{trans.contact.visit}</h3>
                  <a
                    href="https://maps.app.goo.gl/JSUTJoVCWVp4BYTi8"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-primary transition-colors block"
                  >

                    {trans.contact.addressLine1}<br />
                    {trans.contact.addressLine2}<br />
                    {trans.contact.addressLine3}
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-4 bg-background p-6 rounded-xl shadow-sm border border-border">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <Clock className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-1">{trans.contact.hours}</h3>
                  <p className="text-muted-foreground">{trans.contact.monSat}</p>
                  <p className="text-muted-foreground">{trans.contact.sun}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right - Contact Form */}
          <div className="bg-background p-8 rounded-2xl shadow-lg border border-border">
            <h3 className="text-2xl font-bold mb-6">{trans.contact.formTitle}</h3>
            <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium">
                    {trans.contact.name}
                  </label>
                  <input
                    id="name"
                    name="user_name"
                    type="text"
                    required
                    className="w-full px-4 py-3 rounded-lg border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
                    placeholder={trans.contact.name}
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="phone" className="text-sm font-medium">
                    {trans.contact.phone}
                  </label>
                  <input
                    id="phone"
                    name="user_phone"
                    type="tel"
                    required
                    className="w-full px-4 py-3 rounded-lg border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
                    placeholder={trans.contact.phone}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium">
                  {trans.contact.emailLabel}
                </label>
                <input
                  id="email"
                  name="user_email"
                  type="email"
                  required
                  className="w-full px-4 py-3 rounded-lg border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
                  placeholder="john@example.com"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="subject" className="text-sm font-medium">
                  {trans.contact.subject}
                </label>
                <select
                  id="subject"
                  name="subject"
                  className="w-full px-4 py-3 rounded-lg border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors appearance-none"
                >
                  <option value="General Inquiry">Select option</option>
                  <option value="Request Quote">Request Quote</option>
                  <option value="Technical Support">Technical Support</option>
                  <option value="Dealership Inquiry">Dealership Inquiry</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium">
                  {trans.contact.message}
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={4}
                  className="w-full px-4 py-3 rounded-lg border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors resize-none"
                  placeholder={trans.contact.message}
                ></textarea>
              </div>

              <Button type="submit" disabled={loading} className="w-full h-12 text-lg font-medium">
                {loading ? <Loader2 className="w-5 h-5 mr-2 animate-spin" /> : <Send className="w-5 h-5 mr-2" />}
                {loading ? 'Sending...' : trans.contact.send}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
