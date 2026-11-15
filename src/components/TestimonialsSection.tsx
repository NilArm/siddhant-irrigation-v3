import { Star, Quote } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import umeshImg from '@/assets/umesh.png';
import swapnilImg from '@/assets/swapnil.png';
import samadhanImg from '@/assets/samadhan.png';

const TestimonialsSection = () => {
  const { trans } = useLanguage();

  const testimonials = [
    {
      id: 1,
      name: 'Umesh Hade',
      location: 'Chikhli',
      rating: 5,
      text: trans.testimonials.reviews.rajesh,
      avatar: umeshImg,
    },
    {
      id: 2,
      name: 'Swapnil Rahate',
      location: 'Deulgaon Mahi',
      rating: 5,
      text: trans.testimonials.reviews.suresh,
      avatar: swapnilImg,
    },
    {
      id: 3,
      name: 'Samadhan Kupekar',
      location: 'Shivni Armal',
      rating: 5,
      text: trans.testimonials.reviews.mahesh,
      avatar: samadhanImg,
    },
  ];

  return (
    <section className="section-padding bg-muted">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="inline-block px-4 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
            {trans.testimonials.tag}
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
            {trans.testimonials.title}
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            {trans.testimonials.description}
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.id}
              className="bg-card rounded-2xl p-6 shadow-card animate-fade-in relative"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Quote Icon */}
              <Quote className="absolute top-6 right-6 w-8 h-8 text-accent/30" />

              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-accent text-accent" />
                ))}
              </div>

              {/* Text */}
              <p className="text-foreground mb-6 leading-relaxed">"{testimonial.text}"</p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <img
                  src={testimonial.avatar}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <p className="font-semibold text-foreground">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
