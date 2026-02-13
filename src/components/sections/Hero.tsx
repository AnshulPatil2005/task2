import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { Button } from '../ui/Button';
import { Scene3D } from '../3d/Scene3D';
import { EquipmentModel } from '../3d/EquipmentModel';

export const Hero: React.FC = () => {
  const scrollToEquipment = () => {
    document.getElementById('equipment')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="relative h-screen w-full overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-gym-black via-gym-charcoal to-gym-black">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-0 left-0 w-96 h-96 bg-gym-red/20 rounded-full filter blur-3xl animate-float" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-gym-orange/20 rounded-full filter blur-3xl animate-float" style={{ animationDelay: '2s' }} />
        </div>
      </div>

      <div className="absolute inset-0 w-full h-full">
        <Scene3D cameraPosition={[0, 0, 6]}>
          <EquipmentModel
            modelPath="/models/dumbbell.glb"
            position={[2, 0, 0]}
            scale={2}
            autoRotate
            rotationSpeed={0.3}
            float
          />
        </Scene3D>
      </div>

      <div className="relative h-full flex items-center justify-center">
        <div className="container-custom text-center z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <motion.h1
              className="text-5xl md:text-7xl lg:text-8xl font-display font-bold mb-6 text-shadow"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <span className="gradient-text">Transform</span>
              <br />
              <span className="text-white">Your Training</span>
            </motion.h1>

            <motion.p
              className="text-xl md:text-2xl text-gray-300 mb-8 max-w-2xl mx-auto"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              Premium gym equipment designed for serious athletes.
              Elevate your performance with professional-grade gear.
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              <Button size="lg" onClick={scrollToEquipment}>
                Explore Equipment
              </Button>
              <Button size="lg" variant="outline">
                Learn More
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </div>

      <motion.div
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 cursor-pointer"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 10, 0] }}
        transition={{
          opacity: { delay: 1.2 },
          y: { repeat: Infinity, duration: 2, ease: 'easeInOut' },
        }}
        onClick={scrollToEquipment}
      >
        <ChevronDown className="w-8 h-8 text-gym-red" />
      </motion.div>
    </section>
  );
};
