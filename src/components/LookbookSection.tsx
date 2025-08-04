import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

type DressCategory = 'All' | 'Bridal' | 'Saree Blouse' | 'Salwar Suit' | 'Gowns' | 'Casual' | 'Kidswear';

interface Dress {
  id: number;
  name: string;
  category: DressCategory;
  priceRange: string;
  stitchingTime: string;
  image: string;
  description: string;
}

const sampleDresses: Dress[] = [
  {
    id: 1,
    name: "Lavender Dreams Gown",
    category: "Gowns",
    priceRange: "₹15,000 - ₹25,000",
    stitchingTime: "10-15 days",
    image: "https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?w=400",
    description: "Elegant evening gown with intricate beadwork"
  },
  {
    id: 2,
    name: "Royal Bridal Lehenga",
    category: "Bridal",
    priceRange: "₹50,000 - ₹80,000",
    stitchingTime: "20-30 days",
    image: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=400",
    description: "Traditional bridal wear with gold embroidery"
  },
  {
    id: 3,
    name: "Silk Saree Blouse",
    category: "Saree Blouse",
    priceRange: "₹3,000 - ₹8,000",
    stitchingTime: "5-7 days",
    image: "https://images.unsplash.com/photo-1583391733981-24c06d5e6ce8?w=400",
    description: "Designer blouse with mirror work"
  },
  {
    id: 4,
    name: "Casual Summer Dress",
    category: "Casual",
    priceRange: "₹5,000 - ₹12,000",
    stitchingTime: "7-10 days",
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400",
    description: "Comfortable daily wear with modern cut"
  },
  {
    id: 5,
    name: "Designer Salwar Suit",
    category: "Salwar Suit",
    priceRange: "₹8,000 - ₹18,000",
    stitchingTime: "8-12 days",
    image: "https://images.unsplash.com/photo-1583391733971-9942f23d4e29?w=400",
    description: "Contemporary design with traditional touch"
  },
  {
    id: 6,
    name: "Princess Frock",
    category: "Kidswear",
    priceRange: "₹2,000 - ₹5,000",
    stitchingTime: "3-5 days",
    image: "https://images.unsplash.com/photo-1518831959646-742c3a14ebf6?w=400",
    description: "Adorable kids dress for special occasions"
  }
];

const categories: DressCategory[] = ['All', 'Bridal', 'Saree Blouse', 'Salwar Suit', 'Gowns', 'Casual', 'Kidswear'];

const LookbookSection = () => {
  const [selectedCategory, setSelectedCategory] = useState<DressCategory>('All');
  const [selectedDress, setSelectedDress] = useState<Dress | null>(null);

  const filteredDresses = selectedCategory === 'All' 
    ? sampleDresses 
    : sampleDresses.filter(dress => dress.category === selectedCategory);

  return (
    <section id="lookbook" className="py-20 px-6 bg-gradient-pearl">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-heading text-4xl md:text-6xl font-bold mb-6 hero-text">
            Our Collection
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover our exquisite range of customized designs, each piece crafted with precision and love
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              onClick={() => setSelectedCategory(category)}
              className={`rounded-full px-6 py-2 transition-all duration-300 ${
                selectedCategory === category 
                  ? 'bg-gradient-primary shadow-glow' 
                  : 'border-primary/30 hover:bg-primary/10 glass-effect'
              }`}
            >
              {category}
            </Button>
          ))}
        </motion.div>

        {/* Dress Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {filteredDresses.map((dress, index) => (
            <motion.div
              key={dress.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="group floating-card bg-card rounded-2xl overflow-hidden shadow-soft cursor-pointer"
              onClick={() => setSelectedDress(dress)}
            >
              <div className="relative overflow-hidden">
                <img
                  src={dress.image}
                  alt={dress.name}
                  className="w-full h-80 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                {/* Hover Overlay */}
                <div className="absolute inset-0 flex flex-col justify-end p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="text-white">
                    <Badge className="bg-primary/90 text-white mb-2">
                      {dress.category}
                    </Badge>
                    <h3 className="font-heading text-xl font-semibold mb-2">
                      {dress.name}
                    </h3>
                    <p className="text-sm mb-1">💰 {dress.priceRange}</p>
                    <p className="text-sm">⏱️ {dress.stitchingTime}</p>
                  </div>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="font-heading text-xl font-semibold mb-2 text-foreground">
                  {dress.name}
                </h3>
                <p className="text-muted-foreground text-sm mb-3">
                  {dress.description}
                </p>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-primary font-semibold">
                    {dress.priceRange}
                  </span>
                  <span className="text-muted-foreground">
                    {dress.stitchingTime}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Lightbox Modal */}
        {selectedDress && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedDress(null)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="bg-card rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={selectedDress.image}
                alt={selectedDress.name}
                className="w-full h-80 object-cover rounded-t-3xl"
              />
              <div className="p-8">
                <Badge className="bg-primary mb-4">
                  {selectedDress.category}
                </Badge>
                <h3 className="font-heading text-3xl font-bold mb-4">
                  {selectedDress.name}
                </h3>
                <p className="text-muted-foreground mb-6">
                  {selectedDress.description}
                </p>
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div>
                    <p className="text-sm text-muted-foreground">Price Range</p>
                    <p className="font-semibold text-primary">
                      {selectedDress.priceRange}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Stitching Time</p>
                    <p className="font-semibold">
                      {selectedDress.stitchingTime}
                    </p>
                  </div>
                </div>
                <Button
                  onClick={() => {
                    setSelectedDress(null);
                    document.getElementById('customize')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="w-full bg-gradient-primary hover:shadow-glow transition-all duration-300"
                >
                  Customize This Design
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default LookbookSection;