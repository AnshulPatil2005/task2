import { create } from 'zustand';
import type { Category, Equipment } from '../types';

interface CatalogueStore {
  selectedCategory: Category;
  selectedEquipment: Equipment | null;
  isModalOpen: boolean;
  setSelectedCategory: (category: Category) => void;
  setSelectedEquipment: (equipment: Equipment | null) => void;
  setIsModalOpen: (isOpen: boolean) => void;
  openEquipmentModal: (equipment: Equipment) => void;
  closeModal: () => void;
}

export const useCatalogueStore = create<CatalogueStore>((set) => ({
  selectedCategory: 'all',
  selectedEquipment: null,
  isModalOpen: false,
  setSelectedCategory: (category) => set({ selectedCategory: category }),
  setSelectedEquipment: (equipment) => set({ selectedEquipment: equipment }),
  setIsModalOpen: (isOpen) => set({ isModalOpen: isOpen }),
  openEquipmentModal: (equipment) => set({ selectedEquipment: equipment, isModalOpen: true }),
  closeModal: () => set({ selectedEquipment: null, isModalOpen: false }),
}));
