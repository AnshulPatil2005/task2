import React from 'react';
import { Shield, Truck, Award, Headphones } from 'lucide-react';
import { FadeIn } from '../animations/FadeIn';
import { Card } from '../ui/Card';

const features = [
  {
    icon: Shield,
    title: 'Premium Quality',
    description: 'Commercial-grade equipment built to last. Every piece is rigorously tested for durability.',
  },
  {
    icon: Truck,
    title: 'Free Shipping',
    description: 'Fast and free delivery on all orders. We handle installation and setup for you.',
  },
  {
    icon: Award,
    title: 'Warranty Included',
    description: 'Comprehensive warranty coverage. We stand behind every product we sell.',
  },
  {
    icon: Headphones,
    title: '24/7 Support',
    description: 'Expert support team ready to help. Get answers whenever you need them.',
  },
];

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-gym-black">
      <div className="container-custom">
        <FadeIn>
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
              Why Choose <span className="gradient-text">FitGear Pro</span>
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              We're committed to providing the best gym equipment and service in the industry.
            </p>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <FadeIn key={index} delay={index * 0.1} direction="up">
              <Card className="text-center h-full">
                <div className="flex flex-col items-center space-y-4">
                  <div className="p-4 rounded-full bg-hero-gradient">
                    <feature.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-display font-bold text-white">
                    {feature.title}
                  </h3>
                  <p className="text-gray-400 text-sm">
                    {feature.description}
                  </p>
                </div>
              </Card>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};
