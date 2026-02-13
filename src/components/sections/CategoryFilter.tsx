import React from 'react';
import { motion } from 'framer-motion';
import { Grid3x3, Dumbbell, Heart, Zap, Sparkles } from 'lucide-react';
import { categories } from '../../data/equipment';
import { useCatalogueStore } from '../../store/catalogueStore';
import type { Category } from '../../types';

const iconMap: Record<string, React.ElementType> = {
  Grid3x3,
  Dumbbell,
  Heart,
  Zap,
  Sparkles,
};

export const CategoryFilter: React.FC = () => {
  const { selectedCategory, setSelectedCategory } = useCatalogueStore();

  return (
    <div id="categories" className="sticky top-20 z-20 py-6 bg-gym-black/80 backdrop-blur-lg border-y border-gym-red/20">
      <div className="container-custom">
        <div className="flex flex-wrap gap-3 justify-center">
          {categories.map((category, index) => {
            const Icon = iconMap[category.icon];
            const isActive = selectedCategory === category.id;

            return (
              <motion.button
                key={category.id}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                onClick={() => setSelectedCategory(category.id as Category)}
                className={`
                  flex items-center space-x-2 px-4 py-2 rounded-full font-medium transition-all duration-300
                  ${
                    isActive
                      ? 'bg-hero-gradient text-white glow-red'
                      : 'bg-gym-charcoal/50 text-gray-300 hover:bg-gym-charcoal hover:text-white'
                  }
                `}
              >
                <Icon className="w-5 h-5" />
                <span>{category.name}</span>
              </motion.button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
