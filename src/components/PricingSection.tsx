import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Check, Crown, Star, Sparkles } from 'lucide-react';

const pricingPlans = [
  {
    name: "Basic",
    price: "₹5,000",
    priceRange: "₹3,000 - ₹8,000",
    timeline: "7-10 days",
    icon: Star,
    color: "from-accent to-accent-light",
    features: [
      "Simple dress designs",
      "Basic alterations",
      "Standard fabrics",
      "Basic fitting session",
      "Digital consultation"
    ],
    popular: false
  },
  {
    name: "Premium",
    price: "₹15,000",
    priceRange: "₹10,000 - ₹25,000",
    timeline: "10-15 days",
    icon: Crown,
    color: "from-primary to-primary-light",
    features: [
      "Designer collections",
      "Premium fabrics",
      "Multiple fittings",
      "Custom embellishments",
      "Express delivery option",
      "Personal stylist consultation"
    ],
    popular: true
  },
  {
    name: "Bridal",
    price: "₹50,000",
    priceRange: "₹35,000 - ₹80,000",
    timeline: "20-30 days",
    icon: Sparkles,
    color: "from-secondary to-secondary-light",
    features: [
      "Luxury bridal wear",
      "Exclusive fabrics & materials",
      "Unlimited fittings",
      "Hand embroidery & beadwork",
      "Complete bridal styling",
      "Home visit service",
      "Trousseau planning"
    ],
    popular: false
  }
];

const timelineSteps = [
  { day: 1, label: "Consultation & Measurements", description: "Initial discussion and precise measurements" },
  { day: 3, label: "Design Finalization", description: "Fabric selection and design approval" },
  { day: 7, label: "First Fitting", description: "Basic structure and initial adjustments" },
  { day: 12, label: "Final Fitting", description: "Perfect fit and finishing touches" },
  { day: 15, label: "Delivery", description: "Your dream dress is ready!" }
];

const PricingSection = () => {
  const scrollToCustomize = () => {
    document.getElementById('customize')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="pricing" className="py-20 px-6 bg-gradient-pearl">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-heading text-4xl md:text-6xl font-bold mb-6 hero-text">
            Pricing & Timeline
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Transparent pricing for every style and budget. From everyday elegance to bridal grandeur, 
            we have a perfect package for you.
          </p>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {pricingPlans.map((plan, index) => {
            const IconComponent = plan.icon;
            return (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="relative"
              >
                {plan.popular && (
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    transition={{ duration: 0.5, delay: index * 0.2 + 0.3 }}
                    viewport={{ once: true }}
                    className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10"
                  >
                    <Badge className="bg-gradient-primary px-6 py-2 text-white shadow-glow">
                      Most Popular
                    </Badge>
                  </motion.div>
                )}
                
                <Card className={`h-full floating-card border-2 ${
                  plan.popular ? 'border-primary shadow-glow' : 'border-border'
                } rounded-3xl overflow-hidden`}>
                  <CardHeader className={`bg-gradient-to-r ${plan.color} text-white relative`}>
                    <div className="flex items-center justify-center mb-4">
                      <div className="p-3 bg-white/20 rounded-full">
                        <IconComponent className="w-8 h-8" />
                      </div>
                    </div>
                    <CardTitle className="text-center">
                      <h3 className="text-2xl font-heading font-bold mb-2">{plan.name}</h3>
                      <div className="text-3xl font-bold">{plan.price}</div>
                      <p className="text-sm opacity-90 mt-1">{plan.priceRange}</p>
                    </CardTitle>
                  </CardHeader>
                  
                  <CardContent className="p-8">
                    <div className="mb-6">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium">Timeline</span>
                        <span className="text-sm text-primary font-semibold">{plan.timeline}</span>
                      </div>
                      <Progress value={75} className="h-2" />
                    </div>
                    
                    <ul className="space-y-3 mb-8">
                      {plan.features.map((feature, featureIndex) => (
                        <motion.li
                          key={featureIndex}
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.3, delay: index * 0.2 + featureIndex * 0.1 }}
                          viewport={{ once: true }}
                          className="flex items-center gap-3"
                        >
                          <div className="flex-shrink-0 w-5 h-5 bg-gradient-primary rounded-full flex items-center justify-center">
                            <Check className="w-3 h-3 text-white" />
                          </div>
                          <span className="text-sm">{feature}</span>
                        </motion.li>
                      ))}
                    </ul>
                    
                    <Button
                      onClick={scrollToCustomize}
                      className={`w-full transition-all duration-300 ${
                        plan.popular 
                          ? 'bg-gradient-primary hover:shadow-glow' 
                          : 'bg-gradient-secondary hover:shadow-soft'
                      }`}
                    >
                      Choose {plan.name}
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* Timeline Visualization */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-card rounded-3xl p-8 md:p-12 shadow-elegant"
        >
          <div className="text-center mb-12">
            <h3 className="font-heading text-3xl font-bold mb-4 hero-text">
              Your Dress Journey
            </h3>
            <p className="text-muted-foreground">
              From consultation to delivery - here's how we bring your vision to life
            </p>
          </div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-8 top-8 bottom-8 w-0.5 bg-gradient-to-b from-primary via-secondary to-accent"></div>
            
            <div className="space-y-8">
              {timelineSteps.map((step, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  viewport={{ once: true }}
                  className="relative flex items-start gap-6"
                >
                  <div className="flex-shrink-0 w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center text-white font-bold text-lg shadow-glow z-10">
                    {step.day}
                  </div>
                  
                  <div className="flex-1 pt-3">
                    <h4 className="font-heading text-xl font-semibold mb-2">
                      {step.label}
                    </h4>
                    <p className="text-muted-foreground">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Estimate Calculator */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <Card className="bg-gradient-sunset text-white rounded-3xl p-8 shadow-elegant">
            <CardContent>
              <h3 className="font-heading text-2xl font-bold mb-4">
                Need a Custom Estimate?
              </h3>
              <p className="mb-6 opacity-90">
                Every design is unique. Get a personalized quote based on your specific requirements.
              </p>
              <Button
                onClick={scrollToCustomize}
                variant="outline"
                className="glass-effect border-white/30 text-white hover:bg-white/20"
              >
                Get Your Estimate
              </Button>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
};

export default PricingSection;