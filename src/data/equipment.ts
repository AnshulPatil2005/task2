import type { Equipment, CategoryInfo } from '../types';

export const equipment: Equipment[] = [
  // Strength Training
  {
    id: 'eq-001',
    name: 'Olympic Barbell Set',
    category: 'strength',
    price: 299.99,
    description: 'Professional grade 45lb Olympic barbell with chrome finish. Perfect for squats, deadlifts, and bench press.',
    specifications: {
      weight: '45 lbs (20.4 kg)',
      dimensions: '7ft length, 2" diameter',
      material: 'Chrome-plated steel',
      features: [
        'Olympic standard 2" sleeves',
        'Knurled grip for secure handling',
        'Rated for 1000 lbs capacity',
        'Includes spring collars'
      ]
    },
    modelPath: '/models/barbell.glb',
    image: '/images/barbell.jpg',
    featured: true,
    tags: ['strength', 'Olympic', 'powerlifting']
  },
  {
    id: 'eq-002',
    name: 'Adjustable Dumbbells',
    category: 'strength',
    price: 449.99,
    description: 'Space-saving adjustable dumbbells with quick-change weight selection from 5 to 50 lbs.',
    specifications: {
      weight: '5-50 lbs per dumbbell',
      dimensions: '16" L x 8" W x 8" H',
      material: 'Steel with rubber coating',
      features: [
        'Quick-adjust dial system',
        '15 weight settings',
        'Compact storage tray',
        'Ergonomic grip handles'
      ]
    },
    modelPath: '/models/dumbbell.glb',
    image: '/images/dumbbell.jpg',
    featured: true,
    tags: ['strength', 'adjustable', 'home gym']
  },
  {
    id: 'eq-003',
    name: 'Heavy-Duty Squat Rack',
    category: 'strength',
    price: 599.99,
    description: 'Commercial-grade squat rack with safety bars and pull-up bar. Built for serious lifters.',
    specifications: {
      weight: '120 lbs',
      dimensions: '48" W x 48" D x 84" H',
      material: '11-gauge steel frame',
      features: [
        'Weight capacity: 800 lbs',
        'Adjustable safety bars',
        'Multi-grip pull-up bar',
        'J-hooks with UHMW plastic'
      ]
    },
    modelPath: '/models/squat-rack.glb',
    image: '/images/squat-rack.jpg',
    featured: false,
    tags: ['strength', 'squat', 'rack']
  },
  {
    id: 'eq-004',
    name: 'Adjustable Bench Press',
    category: 'strength',
    price: 349.99,
    description: 'Multi-position bench with 7 back pad adjustments and 3 seat adjustments for versatile workouts.',
    specifications: {
      weight: '65 lbs',
      dimensions: '55" L x 26" W x 48" H',
      material: 'Steel frame with vinyl padding',
      features: [
        'Weight capacity: 600 lbs',
        'Flat, incline, and decline positions',
        'Transport wheels',
        'Non-slip foot pads'
      ]
    },
    modelPath: '/models/bench.glb',
    image: '/images/bench.jpg',
    featured: false,
    tags: ['strength', 'bench', 'adjustable']
  },
  {
    id: 'eq-005',
    name: 'Cable Crossover Machine',
    category: 'strength',
    price: 1299.99,
    description: 'Dual adjustable pulley system for comprehensive upper and lower body cable exercises.',
    specifications: {
      weight: '350 lbs',
      dimensions: '90" W x 50" D x 84" H',
      material: 'Commercial-grade steel',
      features: [
        '200 lbs weight stack per side',
        '19 height adjustments',
        'Aircraft-grade cables',
        'Multiple attachment points'
      ]
    },
    modelPath: '/models/cable-machine.glb',
    image: '/images/cable-machine.jpg',
    featured: true,
    tags: ['strength', 'cable', 'functional']
  },

  // Cardio Equipment
  {
    id: 'eq-006',
    name: 'Commercial Treadmill',
    category: 'cardio',
    price: 1899.99,
    description: 'Professional-grade treadmill with touchscreen display and automatic incline up to 15%.',
    specifications: {
      dimensions: '80" L x 35" W x 58" H',
      material: 'Steel frame with cushioned deck',
      features: [
        '22" HD touchscreen',
        '0-15% motorized incline',
        'Speed: 0.5-12 mph',
        'Heart rate monitoring',
        'Bluetooth connectivity'
      ]
    },
    modelPath: '/models/treadmill.glb',
    image: '/images/treadmill.jpg',
    featured: true,
    tags: ['cardio', 'running', 'smart']
  },
  {
    id: 'eq-007',
    name: 'Water Rowing Machine',
    category: 'cardio',
    price: 899.99,
    description: 'Ergonomic rowing machine with water resistance for smooth, natural rowing motion.',
    specifications: {
      dimensions: '84" L x 22" W x 22" H',
      material: 'Ash wood and aluminum',
      features: [
        'Water flywheel resistance',
        'Performance monitor',
        'Ergonomic seat',
        'Foldable for storage',
        'Self-regulating resistance'
      ]
    },
    modelPath: '/models/rowing-machine.glb',
    image: '/images/rowing-machine.jpg',
    featured: false,
    tags: ['cardio', 'rowing', 'full-body']
  },
  {
    id: 'eq-008',
    name: 'Spin Class Stationary Bike',
    category: 'cardio',
    price: 699.99,
    description: 'Studio-quality spin bike with magnetic resistance and performance tracking.',
    specifications: {
      weight: '115 lbs',
      dimensions: '48" L x 21" W x 45" H',
      material: 'Heavy-duty steel frame',
      features: [
        '40 lb flywheel',
        'Magnetic resistance',
        'Digital monitor',
        'Adjustable seat and handlebars',
        'Water bottle holder'
      ]
    },
    modelPath: '/models/spin-bike.glb',
    image: '/images/spin-bike.jpg',
    featured: false,
    tags: ['cardio', 'cycling', 'spin']
  },

  // Functional Training
  {
    id: 'eq-009',
    name: 'Competition Kettlebell Set',
    category: 'functional',
    price: 349.99,
    description: 'Complete kettlebell set from 8kg to 32kg. Competition grade with color-coded handles.',
    specifications: {
      weight: 'Set: 8kg, 12kg, 16kg, 20kg, 24kg, 28kg, 32kg',
      material: 'Cast iron with powder coating',
      features: [
        'Competition standard size',
        'Color-coded by weight',
        'Smooth finish',
        'Wide handles for comfort',
        'Includes storage rack'
      ]
    },
    modelPath: '/models/kettlebell.glb',
    image: '/images/kettlebell.jpg',
    featured: false,
    tags: ['functional', 'kettlebell', 'set']
  },
  {
    id: 'eq-010',
    name: 'Heavy-Duty Battle Ropes',
    category: 'functional',
    price: 129.99,
    description: '50-foot battle ropes for intense cardio and strength training workouts.',
    specifications: {
      dimensions: '50 ft length, 1.5" diameter',
      weight: '35 lbs',
      material: 'Poly Dacron with protective sleeve',
      features: [
        'Weather-resistant',
        'Heat-shrink end caps',
        'Anchor strap included',
        'Suitable for indoor/outdoor use'
      ]
    },
    modelPath: '/models/battle-ropes.glb',
    image: '/images/battle-ropes.jpg',
    featured: false,
    tags: ['functional', 'cardio', 'HIIT']
  },
  {
    id: 'eq-011',
    name: 'Plyometric Box Set',
    category: 'functional',
    price: 199.99,
    description: 'Adjustable 3-in-1 plyometric box for jump training and explosive power development.',
    specifications: {
      dimensions: '20" x 24" x 30" (3 heights)',
      weight: '65 lbs',
      material: 'Reinforced plywood with non-slip surface',
      features: [
        'Three height options',
        'Non-slip rubber top',
        'Weight capacity: 400 lbs',
        'Stackable design'
      ]
    },
    modelPath: '/models/plyo-box.glb',
    image: '/images/plyo-box.jpg',
    featured: false,
    tags: ['functional', 'plyometric', 'jump']
  },

  // Recovery
  {
    id: 'eq-012',
    name: 'Percussive Massage Gun',
    category: 'recovery',
    price: 249.99,
    description: 'Professional-grade massage gun with 5 interchangeable heads for deep tissue recovery.',
    specifications: {
      weight: '2.5 lbs',
      material: 'ABS plastic with aluminum',
      features: [
        '5 massage heads',
        '30 speed settings',
        'Ultra-quiet motor',
        '6-hour battery life',
        'Portable carrying case'
      ]
    },
    modelPath: '/models/massage-gun.glb',
    image: '/images/massage-gun.jpg',
    featured: true,
    tags: ['recovery', 'massage', 'therapy']
  }
];

export const categories: CategoryInfo[] = [
  { id: 'all', name: 'All Equipment', icon: 'Grid3x3' },
  { id: 'strength', name: 'Strength Training', icon: 'Dumbbell' },
  { id: 'cardio', name: 'Cardio Equipment', icon: 'Heart' },
  { id: 'functional', name: 'Functional Training', icon: 'Zap' },
  { id: 'recovery', name: 'Recovery', icon: 'Sparkles' }
];

export const featuredEquipment = equipment.filter(eq => eq.featured);
