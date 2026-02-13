import React, { useMemo } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { equipment } from '../../data/equipment';
import { useCatalogueStore } from '../../store/catalogueStore';
import { EquipmentCard } from './EquipmentCard';
import { FadeIn } from '../animations/FadeIn';

export const EquipmentGrid: React.FC = () => {
  const selectedCategory = useCatalogueStore((state) => state.selectedCategory);

  const filteredEquipment = useMemo(() => {
    if (selectedCategory === 'all') {
      return equipment;
    }
    return equipment.filter((eq) => eq.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <section id="equipment" className="py-20 bg-gym-black">
      <div className="container-custom">
        <FadeIn>
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
              <span className="gradient-text">Premium</span> Equipment
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Discover our comprehensive range of professional-grade gym equipment.
              Each piece is designed to help you reach your peak performance.
            </p>
          </div>
        </FadeIn>

        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredEquipment.map((eq, index) => (
              <EquipmentCard key={eq.id} equipment={eq} index={index} />
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredEquipment.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <p className="text-gray-400 text-lg">
              No equipment found in this category.
            </p>
          </motion.div>
        )}
      </div>
    </section>
  );
};
