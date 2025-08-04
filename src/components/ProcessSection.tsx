import { motion } from 'framer-motion';
import { MessageCircle, Palette, Ruler, Scissors, Sparkles } from 'lucide-react';

const ProcessSection = () => {
  const steps = [
    {
      icon: <MessageCircle className="w-8 h-8" />,
      title: "Consultation",
      description: "We discuss your vision, occasion, and style preferences in detail",
      duration: "30-45 mins"
    },
    {
      icon: <Palette className="w-8 h-8" />,
      title: "Design & Fabric",
      description: "Choose from our premium fabric collection and finalize the design",
      duration: "1-2 hours"
    },
    {
      icon: <Ruler className="w-8 h-8" />,
      title: "Precise Measurements",
      description: "Our expert team takes detailed measurements for the perfect fit",
      duration: "45 mins"
    },
    {
      icon: <Scissors className="w-8 h-8" />,
      title: "Expert Crafting",
      description: "Our skilled artisans bring your design to life with precision",
      duration: "7-21 days"
    },
    {
      icon: <Sparkles className="w-8 h-8" />,
      title: "Final Fitting",
      description: "Final adjustments and delivery of your perfect garment",
      duration: "30 mins"
    }
  ];

  return (
    <section className="py-20 px-6 bg-gradient-pearl">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-heading text-4xl md:text-6xl font-bold mb-6 hero-text">
            Our Process
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            From concept to creation, we guide you through each step of bringing your dream garment to life
          </p>
        </motion.div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-primary rounded-full opacity-30" />
          
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              className={`relative flex items-center mb-16 ${
                index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
              }`}
            >
              {/* Timeline Node */}
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.2 + 0.3 }}
                viewport={{ once: true }}
                className="hidden md:block absolute left-1/2 transform -translate-x-1/2 z-10"
              >
                <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center text-white shadow-glow">
                  {step.icon}
                </div>
              </motion.div>

              {/* Content Card */}
              <div className={`w-full md:w-5/12 ${index % 2 === 0 ? 'md:pr-8' : 'md:pl-8'}`}>
                <motion.div
                  whileHover={{ y: -5 }}
                  className="floating-card bg-card rounded-3xl p-8 shadow-soft"
                >
                  <div className="flex items-center mb-4 md:hidden">
                    <div className="w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center text-white mr-4">
                      {step.icon}
                    </div>
                    <span className="text-sm text-primary font-semibold">Step {index + 1}</span>
                  </div>
                  
                  <h3 className="font-heading text-2xl font-bold mb-3 text-foreground">
                    {step.title}
                  </h3>
                  <p className="text-muted-foreground mb-4 leading-relaxed">
                    {step.description}
                  </p>
                  <div className="flex items-center text-sm">
                    <span className="text-primary font-semibold">Duration: </span>
                    <span className="text-muted-foreground ml-2">{step.duration}</span>
                  </div>
                </motion.div>
              </div>

              {/* Step Number for larger screens */}
              <div className={`hidden md:block w-5/12 ${index % 2 === 0 ? 'text-right' : 'text-left'}`}>
                <motion.div
                  initial={{ opacity: 0, scale: 0.5 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.2 + 0.4 }}
                  viewport={{ once: true }}
                  className={`inline-block ${index % 2 === 0 ? 'mr-16' : 'ml-16'}`}
                >
                  <span className="text-6xl font-bold text-primary/20">
                    {(index + 1).toString().padStart(2, '0')}
                  </span>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <p className="text-lg text-muted-foreground mb-8">
            Ready to start your journey with us?
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => document.getElementById('customize')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-gradient-primary text-white px-8 py-4 rounded-full font-semibold shadow-glow hover:shadow-glow-strong transition-all duration-300"
          >
            Begin Your Custom Design
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default ProcessSection;