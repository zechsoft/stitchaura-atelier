import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Upload, Palette, Ruler, Calendar } from 'lucide-react';

interface CustomizationData {
  dressType: string;
  designFile: string;
  measurements: {
    bust: string;
    waist: string;
    hips: string;
    length: string;
  };
  timeline: string;
  specialRequests: string;
}

const dressTypes = [
  'Bridal Lehenga',
  'Evening Gown',
  'Saree Blouse',
  'Salwar Suit',
  'Casual Dress',
  'Party Wear',
  'Kids Wear'
];

const timelines = [
  { value: '7', label: '1 Week (Rush - +30% cost)', color: 'bg-red-500' },
  { value: '14', label: '2 Weeks (Standard)', color: 'bg-yellow-500' },
  { value: '21', label: '3 Weeks (Recommended)', color: 'bg-green-500' },
  { value: '30', label: '1 Month (Detailed work)', color: 'bg-blue-500' }
];

const CustomizeSection = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<CustomizationData>({
    dressType: '',
    designFile: '',
    measurements: {
      bust: '',
      waist: '',
      hips: '',
      length: ''
    },
    timeline: '',
    specialRequests: ''
  });

  const totalSteps = 4;
  const progress = (currentStep / totalSteps) * 100;

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem('customization_data', JSON.stringify(formData));
  }, [formData]);

  // Load from localStorage
  useEffect(() => {
    const savedData = localStorage.getItem('customization_data');
    if (savedData) {
      setFormData(JSON.parse(savedData));
    }
  }, []);

  const handleNext = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrev = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setFormData({ ...formData, designFile: e.target?.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const getEstimatedPrice = () => {
    const basePrice = 15000;
    let multiplier = 1;
    
    if (formData.dressType.includes('Bridal')) multiplier = 3.5;
    else if (formData.dressType.includes('Gown')) multiplier = 2;
    else if (formData.dressType.includes('Blouse')) multiplier = 0.5;
    
    if (formData.timeline === '7') multiplier *= 1.3; // Rush charges
    
    return Math.round(basePrice * multiplier);
  };

  return (
    <section id="customize" className="py-20 px-6 bg-background">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="font-heading text-4xl md:text-6xl font-bold mb-6 hero-text">
            Customize Your Dream Dress
          </h2>
          <p className="text-lg text-muted-foreground">
            Let's create something perfect for you
          </p>
        </motion.div>

        {/* Progress Bar */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-8"
        >
          <div className="flex justify-between mb-4">
            {[1, 2, 3, 4].map((step) => (
              <div
                key={step}
                className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
                  step <= currentStep 
                    ? 'bg-gradient-primary text-white shadow-glow' 
                    : 'bg-muted text-muted-foreground'
                }`}
              >
                {step}
              </div>
            ))}
          </div>
          <Progress value={progress} className="h-2" />
          <div className="flex justify-between mt-2 text-sm text-muted-foreground">
            <span>Dress Type</span>
            <span>Design</span>
            <span>Measurements</span>
            <span>Timeline</span>
          </div>
        </motion.div>

        <Card className="shadow-elegant rounded-3xl overflow-hidden">
          <CardHeader className="bg-gradient-sunset">
            <CardTitle className="text-2xl font-heading text-white text-center">
              Step {currentStep} of {totalSteps}
            </CardTitle>
          </CardHeader>
          
          <CardContent className="p-8">
            {/* Step 1: Dress Type */}
            {currentStep === 1 && (
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                className="space-y-6"
              >
                <div className="flex items-center gap-3 mb-6">
                  <Palette className="text-primary w-6 h-6" />
                  <h3 className="text-xl font-heading font-semibold">Select Dress Type</h3>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {dressTypes.map((type) => (
                    <Button
                      key={type}
                      variant={formData.dressType === type ? "default" : "outline"}
                      onClick={() => setFormData({ ...formData, dressType: type })}
                      className={`p-6 h-auto text-left justify-start transition-all duration-300 ${
                        formData.dressType === type 
                          ? 'bg-gradient-primary shadow-glow' 
                          : 'hover:bg-primary/5 border-primary/20'
                      }`}
                    >
                      <div>
                        <div className="font-semibold">{type}</div>
                        <div className="text-sm opacity-70 mt-1">
                          Custom tailored {type.toLowerCase()}
                        </div>
                      </div>
                    </Button>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Step 2: Design Upload */}
            {currentStep === 2 && (
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                className="space-y-6"
              >
                <div className="flex items-center gap-3 mb-6">
                  <Upload className="text-primary w-6 h-6" />
                  <h3 className="text-xl font-heading font-semibold">Upload Design Reference</h3>
                </div>
                
                <div className="border-2 border-dashed border-primary/30 rounded-xl p-8 text-center">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileUpload}
                    className="hidden"
                    id="design-upload"
                  />
                  <label
                    htmlFor="design-upload"
                    className="cursor-pointer flex flex-col items-center"
                  >
                    {formData.designFile ? (
                      <div className="space-y-4">
                        <img
                          src={formData.designFile}
                          alt="Design preview"
                          className="max-w-xs max-h-40 object-cover rounded-lg shadow-soft"
                        />
                        <p className="text-green-600 font-semibold">Design uploaded successfully!</p>
                        <Button variant="outline" size="sm">
                          Change Design
                        </Button>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        <Upload className="w-16 h-16 text-primary mx-auto" />
                        <div>
                          <p className="text-lg font-semibold mb-2">
                            Drop your design here or click to browse
                          </p>
                          <p className="text-muted-foreground">
                            Upload images, sketches, or reference photos
                          </p>
                        </div>
                        <Button variant="outline">
                          Browse Files
                        </Button>
                      </div>
                    )}
                  </label>
                </div>
                
                <div className="space-y-4">
                  <Label htmlFor="special-requests">Special Design Requests</Label>
                  <Textarea
                    id="special-requests"
                    placeholder="Describe any specific design elements, colors, or modifications you'd like..."
                    value={formData.specialRequests}
                    onChange={(e) => setFormData({ ...formData, specialRequests: e.target.value })}
                    className="min-h-[100px]"
                  />
                </div>
              </motion.div>
            )}

            {/* Step 3: Measurements */}
            {currentStep === 3 && (
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                className="space-y-6"
              >
                <div className="flex items-center gap-3 mb-6">
                  <Ruler className="text-primary w-6 h-6" />
                  <h3 className="text-xl font-heading font-semibold">Enter Measurements</h3>
                </div>
                
                <div className="bg-accent/10 rounded-xl p-6 mb-6">
                  <p className="text-sm text-muted-foreground mb-2">
                    💡 <strong>Pro Tip:</strong> For best results, have measurements taken by a professional tailor.
                  </p>
                  <p className="text-sm text-muted-foreground">
                    All measurements should be in inches.
                  </p>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="bust">Bust (inches)</Label>
                    <Input
                      id="bust"
                      type="number"
                      placeholder="e.g., 34"
                      value={formData.measurements.bust}
                      onChange={(e) => setFormData({
                        ...formData,
                        measurements: { ...formData.measurements, bust: e.target.value }
                      })}
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="waist">Waist (inches)</Label>
                    <Input
                      id="waist"
                      type="number"
                      placeholder="e.g., 28"
                      value={formData.measurements.waist}
                      onChange={(e) => setFormData({
                        ...formData,
                        measurements: { ...formData.measurements, waist: e.target.value }
                      })}
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="hips">Hips (inches)</Label>
                    <Input
                      id="hips"
                      type="number"
                      placeholder="e.g., 36"
                      value={formData.measurements.hips}
                      onChange={(e) => setFormData({
                        ...formData,
                        measurements: { ...formData.measurements, hips: e.target.value }
                      })}
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="length">Length (inches)</Label>
                    <Input
                      id="length"
                      type="number"
                      placeholder="e.g., 40"
                      value={formData.measurements.length}
                      onChange={(e) => setFormData({
                        ...formData,
                        measurements: { ...formData.measurements, length: e.target.value }
                      })}
                    />
                  </div>
                </div>
              </motion.div>
            )}

            {/* Step 4: Timeline & Summary */}
            {currentStep === 4 && (
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                className="space-y-6"
              >
                <div className="flex items-center gap-3 mb-6">
                  <Calendar className="text-primary w-6 h-6" />
                  <h3 className="text-xl font-heading font-semibold">Choose Timeline</h3>
                </div>
                
                <div className="space-y-4">
                  {timelines.map((timeline) => (
                    <Button
                      key={timeline.value}
                      variant={formData.timeline === timeline.value ? "default" : "outline"}
                      onClick={() => setFormData({ ...formData, timeline: timeline.value })}
                      className={`w-full p-4 h-auto justify-between transition-all duration-300 ${
                        formData.timeline === timeline.value 
                          ? 'bg-gradient-primary shadow-glow' 
                          : 'hover:bg-primary/5'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-4 h-4 rounded-full ${timeline.color}`} />
                        <span className="font-semibold">{timeline.label}</span>
                      </div>
                      {timeline.value === '7' && (
                        <Badge variant="destructive">Rush Order</Badge>
                      )}
                    </Button>
                  ))}
                </div>
                
                {/* Order Summary */}
                <Card className="bg-gradient-pearl border-primary/20">
                  <CardHeader>
                    <CardTitle className="font-heading">Order Summary</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex justify-between">
                      <span>Dress Type:</span>
                      <span className="font-semibold">{formData.dressType || 'Not selected'}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Timeline:</span>
                      <span className="font-semibold">
                        {timelines.find(t => t.value === formData.timeline)?.label || 'Not selected'}
                      </span>
                    </div>
                    <div className="flex justify-between text-lg font-bold border-t pt-4">
                      <span>Estimated Price:</span>
                      <span className="text-primary">₹{getEstimatedPrice().toLocaleString()}</span>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      * Final price may vary based on design complexity and fabric choice
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            )}

            {/* Navigation Buttons */}
            <div className="flex justify-between mt-8 pt-6 border-t border-border">
              <Button
                variant="outline"
                onClick={handlePrev}
                disabled={currentStep === 1}
                className="px-8"
              >
                Previous
              </Button>
              
              {currentStep === totalSteps ? (
                <Button
                  className="px-8 bg-gradient-primary hover:shadow-glow transition-all duration-300"
                  onClick={() => {
                    // Save final data and redirect to contact
                    localStorage.setItem('order_ready', 'true');
                    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  Submit Order
                </Button>
              ) : (
                <Button
                  onClick={handleNext}
                  className="px-8 bg-gradient-primary hover:shadow-glow transition-all duration-300"
                >
                  Next Step
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default CustomizeSection;