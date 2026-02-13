import React from 'react';
import { Dumbbell, Mail, MapPin, Phone, Facebook, Twitter, Instagram, Youtube } from 'lucide-react';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gym-black border-t border-gym-red/20 mt-20">
      <div className="container-custom py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="p-2 rounded-lg bg-hero-gradient">
                <Dumbbell className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-display font-bold gradient-text">
                FitGear Pro
              </span>
            </div>
            <p className="text-gray-400 text-sm mb-4">
              Premium gym equipment for serious athletes. Transform your training with professional-grade gear.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-gym-red transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-gym-red transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-gym-red transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-gym-red transition-colors">
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-white font-display font-semibold mb-4">Categories</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-400 hover:text-gym-red transition-colors text-sm">Strength Training</a></li>
              <li><a href="#" className="text-gray-400 hover:text-gym-red transition-colors text-sm">Cardio Equipment</a></li>
              <li><a href="#" className="text-gray-400 hover:text-gym-red transition-colors text-sm">Functional Training</a></li>
              <li><a href="#" className="text-gray-400 hover:text-gym-red transition-colors text-sm">Recovery</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-display font-semibold mb-4">Resources</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-400 hover:text-gym-red transition-colors text-sm">Product Guides</a></li>
              <li><a href="#" className="text-gray-400 hover:text-gym-red transition-colors text-sm">Warranty Info</a></li>
              <li><a href="#" className="text-gray-400 hover:text-gym-red transition-colors text-sm">Shipping</a></li>
              <li><a href="#" className="text-gray-400 hover:text-gym-red transition-colors text-sm">Returns</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-display font-semibold mb-4">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-center space-x-2 text-gray-400 text-sm">
                <MapPin className="w-4 h-4 text-gym-red" />
                <span>123 Fitness St, Gym City, GC 12345</span>
              </li>
              <li className="flex items-center space-x-2 text-gray-400 text-sm">
                <Phone className="w-4 h-4 text-gym-red" />
                <span>(555) 123-4567</span>
              </li>
              <li className="flex items-center space-x-2 text-gray-400 text-sm">
                <Mail className="w-4 h-4 text-gym-red" />
                <span>info@fitgearpro.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gym-red/10 mt-8 pt-8 text-center">
          <p className="text-gray-500 text-sm">
            © {currentYear} FitGear Pro. All rights reserved. Built with passion for fitness.
          </p>
        </div>
      </div>
    </footer>
  );
};
