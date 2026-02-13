import React, { useState } from 'react';
import { motion } from 'framer-motion';
import type { Equipment } from '../../types';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Scene3D } from '../3d/Scene3D';
import { EquipmentModel } from '../3d/EquipmentModel';
import { useCatalogueStore } from '../../store/catalogueStore';

interface EquipmentCardProps {
  equipment: Equipment;
  index: number;
}

export const EquipmentCard: React.FC<EquipmentCardProps> = ({ equipment, index }) => {
  const [isHovered, setIsHovered] = useState(false);
  const openEquipmentModal = useCatalogueStore((state) => state.openEquipmentModal);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Card hover onClick={() => openEquipmentModal(equipment)} className="overflow-hidden">
        <div className="relative h-64 mb-4 rounded-xl overflow-hidden bg-gradient-to-br from-gym-charcoal to-gym-black">
          <Scene3D cameraPosition={[0, 0, 4]}>
            <EquipmentModel
              modelPath={equipment.modelPath}
              scale={1.5}
              autoRotate
              rotationSpeed={isHovered ? 1 : 0.3}
            />
          </Scene3D>
          {equipment.featured && (
            <div className="absolute top-3 right-3">
              <Badge variant="featured">Featured</Badge>
            </div>
          )}
        </div>

        <div className="space-y-3">
          <div className="flex items-start justify-between">
            <div>
              <h3 className="text-xl font-display font-bold text-white mb-1">
                {equipment.name}
              </h3>
              <Badge variant="category">{equipment.category}</Badge>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold gradient-text">
                ${equipment.price}
              </div>
            </div>
          </div>

          <p className="text-gray-400 text-sm line-clamp-2">
            {equipment.description}
          </p>

          <div className="flex flex-wrap gap-2">
            {equipment.specifications.features.slice(0, 2).map((feature, idx) => (
              <span
                key={idx}
                className="text-xs bg-gym-red/10 text-gym-red px-2 py-1 rounded"
              >
                {feature}
              </span>
            ))}
            {equipment.specifications.features.length > 2 && (
              <span className="text-xs bg-gym-orange/10 text-gym-orange px-2 py-1 rounded">
                +{equipment.specifications.features.length - 2} more
              </span>
            )}
          </div>
        </div>
      </Card>
    </motion.div>
  );
};
