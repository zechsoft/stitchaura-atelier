import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';

interface Testimonial {
  id: number;
  name: string;
  location: string;
  rating: number;
  text: string;
  image: string;
  occasion: string;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Priya Sharma",
    location: "Mumbai",
    rating: 5,
    text: "StitchAura made my dream wedding dress come true! The attention to detail was incredible, and I felt like a princess on my special day. The team understood my vision perfectly.",
    image: "https://images.unsplash.com/photo-1494790108755-2616b612b1e2?w=150",
    occasion: "Wedding Lehenga"
  },
  {
    id: 2,
    name: "Ananya Reddy",
    location: "Bangalore",
    rating: 5,
    text: "Absolutely stunning work! My cocktail gown was the highlight of the evening. Everyone kept asking where I got it from. The fit was perfect and the quality exceptional.",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150",
    occasion: "Cocktail Gown"
  },
  {
    id: 3,
    name: "Riya Patel",
    location: "Delhi",
    rating: 5,
    text: "I've been a loyal customer for 3 years now. From office wear to party dresses, they never disappoint. The personalized service and quick turnaround time are amazing!",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150",
    occasion: "Regular Customer"
  },
  {
    id: 4,
    name: "Meera Iyer",
    location: "Chennai",
    rating: 5,
    text: "The saree blouse I ordered was beyond my expectations. The intricate embroidery and perfect fitting made me feel so confident. Thank you for making me look beautiful!",
    image: "https://images.unsplash.com/photo-1619895862022-09114b41f16f?w=150",
    occasion: "Saree Blouse"
  },
  {
    id: 5,
    name: "Kavya Singh",
    location: "Pune",
    rating: 5,
    text: "Professional, creative, and so patient with all my changes! My engagement outfit was exactly what I envisioned. The whole experience was wonderful from start to finish.",
    image: "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=150",
    occasion: "Engagement Outfit"
  },
  {
    id: 6,
    name: "Shreya Gupta",
    location: "Hyderabad",
    rating: 5,
    text: "My daughter's first birthday dress was adorable! The team was so understanding about working with kids' measurements and delivered on time. Highly recommended!",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150",
    occasion: "Kids Wear"
  }
];

const TestimonialsSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [visibleTestimonials, setVisibleTestimonials] = useState(3);

  useEffect(() => {
    const updateVisibleCount = () => {
      if (window.innerWidth < 768) {
        setVisibleTestimonials(1);
      } else if (window.innerWidth < 1024) {
        setVisibleTestimonials(2);
      } else {
        setVisibleTestimonials(3);
      }
    };

    updateVisibleCount();
    window.addEventListener('resize', updateVisibleCount);
    return () => window.removeEventListener('resize', updateVisibleCount);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 4000);

    return () => clearInterval(timer);
  }, []);

  const getVisibleTestimonials = () => {
    const result = [];
    for (let i = 0; i < visibleTestimonials; i++) {
      const index = (currentIndex + i) % testimonials.length;
      result.push(testimonials[index]);
    }
    return result;
  };

  return (
    <section className="py-20 px-6 bg-background overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-heading text-4xl md:text-6xl font-bold mb-6 hero-text">
            What Our Clients Say
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Don't just take our word for it - hear from the amazing women who trust us with their special moments
          </p>
        </motion.div>

        {/* Testimonials Carousel */}
        <div className="relative h-[400px] mb-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.5 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 h-full"
            >
              {getVisibleTestimonials().map((testimonial, index) => (
                <motion.div
                  key={testimonial.id}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="floating-card bg-card rounded-3xl p-8 shadow-soft relative"
                >
                  {/* Quote Icon */}
                  <div className="absolute top-6 right-6 text-primary/20">
                    <Quote className="w-8 h-8" />
                  </div>

                  {/* Rating */}
                  <div className="flex mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                    ))}
                  </div>

                  {/* Testimonial Text */}
                  <p className="text-muted-foreground mb-6 leading-relaxed italic">
                    "{testimonial.text}"
                  </p>

                  {/* Client Info */}
                  <div className="flex items-center">
                    <Avatar className="w-12 h-12 mr-4">
                      <AvatarImage src={testimonial.image} alt={testimonial.name} />
                      <AvatarFallback>{testimonial.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                    </Avatar>
                    <div>
                      <h4 className="font-semibold text-foreground">{testimonial.name}</h4>
                      <p className="text-sm text-muted-foreground">{testimonial.location}</p>
                      <p className="text-sm text-primary font-medium">{testimonial.occasion}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Pagination Dots */}
        <div className="flex justify-center space-x-3">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentIndex
                  ? 'bg-primary scale-125 shadow-glow'
                  : 'bg-primary/30 hover:bg-primary/60'
              }`}
            />
          ))}
        </div>

        {/* Overall Rating */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
          className="text-center mt-16 p-8 bg-gradient-pearl rounded-3xl"
        >
          <div className="flex justify-center items-center mb-4">
            <div className="flex mr-4">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-8 h-8 fill-primary text-primary" />
              ))}
            </div>
            <span className="text-4xl font-bold text-primary">5.0</span>
          </div>
          <p className="text-lg text-muted-foreground mb-2">
            Rated 5.0 out of 5 by <span className="font-semibold text-primary">1000+ happy clients</span>
          </p>
          <p className="text-sm text-muted-foreground">
            Join the StitchAura family and experience the difference
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default TestimonialsSection;