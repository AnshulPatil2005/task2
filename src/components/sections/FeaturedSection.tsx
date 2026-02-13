import React from 'react';
import { featuredEquipment } from '../../data/equipment';
import { FadeIn } from '../animations/FadeIn';
import { EquipmentCard } from './EquipmentCard';

export const FeaturedSection: React.FC = () => {
  return (
    <section className="py-20 bg-gradient-to-b from-gym-black to-gym-charcoal">
      <div className="container-custom">
        <FadeIn>
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
              <span className="gradient-text">Featured</span> Collection
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Hand-picked premium equipment for serious athletes.
              These are our most popular and highly-rated products.
            </p>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredEquipment.map((eq, index) => (
            <EquipmentCard key={eq.id} equipment={eq} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};
