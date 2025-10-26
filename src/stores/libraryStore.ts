// Zustand Store - Library/Templates State

import { create } from 'zustand';
import { Design, Template } from '../types';

interface LibraryState {
  // User designs
  designs: Design[];

  // Templates
  templates: Template[];

  // Filters
  searchQuery: string;
  selectedCategory: string | null;
  filterTags: string[];

  // Actions - Designs
  loadDesigns: (designs: Design[]) => void;
  addDesign: (design: Design) => void;
  updateDesignInLibrary: (id: string, updates: Partial<Design>) => void;
  deleteDesign: (id: string) => void;

  // Actions - Templates
  loadTemplates: (templates: Template[]) => void;

  // Actions - Filters
  setSearchQuery: (query: string) => void;
  setCategory: (category: string | null) => void;
  toggleTag: (tag: string) => void;
  clearFilters: () => void;

  // Computed
  getFilteredDesigns: () => Design[];
  getFilteredTemplates: () => Template[];
}

export const useLibraryStore = create<LibraryState>((set, get) => ({
  designs: [],
  templates: [],
  searchQuery: '',
  selectedCategory: null,
  filterTags: [],

  loadDesigns: (designs) => {
    set({ designs: designs.sort((a, b) =>
      new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
    )});
  },

  addDesign: (design) => {
    set((state) => ({
      designs: [design, ...state.designs],
    }));
  },

  updateDesignInLibrary: (id, updates) => {
    set((state) => ({
      designs: state.designs.map((d) =>
        d.id === id ? { ...d, ...updates, updatedAt: new Date().toISOString() } : d
      ),
    }));
  },

  deleteDesign: (id) => {
    set((state) => ({
      designs: state.designs.filter((d) => d.id !== id),
    }));
  },

  loadTemplates: (templates) => {
    set({ templates });
  },

  setSearchQuery: (query) => {
    set({ searchQuery: query.toLowerCase() });
  },

  setCategory: (category) => {
    set({ selectedCategory: category });
  },

  toggleTag: (tag) => {
    set((state) => ({
      filterTags: state.filterTags.includes(tag)
        ? state.filterTags.filter((t) => t !== tag)
        : [...state.filterTags, tag],
    }));
  },

  clearFilters: () => {
    set({
      searchQuery: '',
      selectedCategory: null,
      filterTags: [],
    });
  },

  getFilteredDesigns: () => {
    const { designs, searchQuery, filterTags } = get();

    return designs.filter((design) => {
      // Search filter
      if (searchQuery && !design.name.toLowerCase().includes(searchQuery)) {
        return false;
      }

      // Tag filter
      if (filterTags.length > 0 && !filterTags.some((tag) => design.tags.includes(tag))) {
        return false;
      }

      return true;
    });
  },

  getFilteredTemplates: () => {
    const { templates, searchQuery, selectedCategory, filterTags } = get();

    return templates.filter((template) => {
      // Search filter
      if (searchQuery && !template.name.toLowerCase().includes(searchQuery)) {
        return false;
      }

      // Category filter
      if (selectedCategory && template.category !== selectedCategory) {
        return false;
      }

      // Tag filter
      if (filterTags.length > 0 && !filterTags.some((tag) => template.tags.includes(tag))) {
        return false;
      }

      return true;
    });
  },
}));
