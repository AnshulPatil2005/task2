export type Category = 'strength' | 'cardio' | 'functional' | 'recovery' | 'all';

export interface Equipment {
  id: string;
  name: string;
  category: Exclude<Category, 'all'>;
  price: number;
  description: string;
  specifications: {
    weight?: string;
    dimensions?: string;
    material?: string;
    features: string[];
  };
  modelPath: string;
  image: string;
  featured: boolean;
  tags: string[];
}

export interface CategoryInfo {
  id: Category;
  name: string;
  icon: string;
}
