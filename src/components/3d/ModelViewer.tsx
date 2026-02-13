import React from 'react';
import { Modal } from '../ui/Modal';
import { Scene3D } from './Scene3D';
import { EquipmentModel } from './EquipmentModel';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { useCatalogueStore } from '../../store/catalogueStore';
import { Check } from 'lucide-react';

export const ModelViewer: React.FC = () => {
  const { selectedEquipment, isModalOpen, closeModal } = useCatalogueStore();

  if (!selectedEquipment) return null;

  return (
    <Modal
      isOpen={isModalOpen}
      onClose={closeModal}
      title={selectedEquipment.name}
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 h-full">
        <div className="relative h-full min-h-[400px]">
          <Scene3D cameraPosition={[0, 0, 5]} enableControls>
            <EquipmentModel
              modelPath={selectedEquipment.modelPath}
              scale={2}
              autoRotate
              rotationSpeed={0.2}
            />
          </Scene3D>
        </div>

        <div className="p-8 overflow-y-auto">
          <div className="space-y-6">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Badge variant="category">{selectedEquipment.category}</Badge>
                {selectedEquipment.featured && (
                  <Badge variant="featured">Featured</Badge>
                )}
              </div>
              <div className="text-4xl font-bold gradient-text mb-4">
                ${selectedEquipment.price}
              </div>
              <p className="text-gray-300">
                {selectedEquipment.description}
              </p>
            </div>

            <div>
              <h3 className="text-xl font-display font-bold text-white mb-3">
                Specifications
              </h3>
              <div className="space-y-2 text-sm">
                {selectedEquipment.specifications.weight && (
                  <div className="flex justify-between border-b border-gym-red/10 pb-2">
                    <span className="text-gray-400">Weight:</span>
                    <span className="text-white">
                      {selectedEquipment.specifications.weight}
                    </span>
                  </div>
                )}
                {selectedEquipment.specifications.dimensions && (
                  <div className="flex justify-between border-b border-gym-red/10 pb-2">
                    <span className="text-gray-400">Dimensions:</span>
                    <span className="text-white">
                      {selectedEquipment.specifications.dimensions}
                    </span>
                  </div>
                )}
                {selectedEquipment.specifications.material && (
                  <div className="flex justify-between border-b border-gym-red/10 pb-2">
                    <span className="text-gray-400">Material:</span>
                    <span className="text-white">
                      {selectedEquipment.specifications.material}
                    </span>
                  </div>
                )}
              </div>
            </div>

            <div>
              <h3 className="text-xl font-display font-bold text-white mb-3">
                Features
              </h3>
              <ul className="space-y-2">
                {selectedEquipment.specifications.features.map((feature, index) => (
                  <li key={index} className="flex items-start space-x-2">
                    <Check className="w-5 h-5 text-gym-red flex-shrink-0 mt-0.5" />
                    <span className="text-gray-300 text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-display font-bold text-white mb-3">
                Tags
              </h3>
              <div className="flex flex-wrap gap-2">
                {selectedEquipment.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="text-xs bg-gym-red/10 text-gym-red px-3 py-1 rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-4">
              <Button className="w-full" size="lg">
                Inquire Now
              </Button>
            </div>
          </div>
        </div>
      </div>
    </Modal>
  );
};
