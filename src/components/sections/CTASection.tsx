import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '../ui/Button';
import { Mail } from 'lucide-react';

export const CTASection: React.FC = () => {
  return (
    <section className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-hero-gradient opacity-10" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-gym-red/20 rounded-full filter blur-3xl animate-float" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gym-orange/20 rounded-full filter blur-3xl animate-float" style={{ animationDelay: '2s' }} />

      <div className="container-custom relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto glass-card p-12"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
            Ready to <span className="gradient-text">Transform</span> Your Gym?
          </h2>
          <p className="text-gray-300 text-lg mb-8">
            Get in touch with our team to discuss your equipment needs.
            We'll help you build the perfect training environment.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button size="lg">
              <Mail className="w-5 h-5 mr-2" />
              Contact Sales
            </Button>
            <Button size="lg" variant="outline">
              View Catalog
            </Button>
          </div>

          <p className="text-sm text-gray-500 mt-6">
            Join 500+ gyms that trust FitGear Pro for their equipment needs
          </p>
        </motion.div>
      </div>
    </section>
  );
};
