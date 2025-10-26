// Zustand Store - Design/Canvas State

import { create } from 'zustand';
import { Design, Layer } from '../types';
import { v4 as uuidv4 } from 'uuid';

interface DesignState {
  // Current design
  currentDesign: Design | null;
  selectedLayerIds: string[];
  clipboardLayers: Layer[];

  // History for undo/redo
  history: {
    past: Design[];
    future: Design[];
  };

  // Actions
  createDesign: (format: Design['format'], width: number, height: number) => void;
  loadDesign: (design: Design) => void;
  updateDesign: (updates: Partial<Design>) => void;

  // Layer operations
  addLayer: (layer: Omit<Layer, 'id'>) => void;
  updateLayer: (layerId: string, updates: Partial<Layer>) => void;
  deleteLayer: (layerId: string) => void;
  duplicateLayer: (layerId: string) => void;
  reorderLayer: (layerId: string, newZIndex: number) => void;

  // Selection
  selectLayer: (layerId: string, multiSelect?: boolean) => void;
  deselectAll: () => void;

  // Clipboard
  copyLayers: (layerIds: string[]) => void;
  pasteLayers: () => void;

  // History
  undo: () => void;
  redo: () => void;
  saveToHistory: () => void;
  clearHistory: () => void;
}

export const useDesignStore = create<DesignState>((set, get) => ({
  currentDesign: null,
  selectedLayerIds: [],
  clipboardLayers: [],
  history: {
    past: [],
    future: [],
  },

  createDesign: (format, width, height) => {
    const newDesign: Design = {
      id: uuidv4(),
      name: 'Untitled Design',
      format,
      width,
      height,
      layers: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      tags: [],
    };
    set({ currentDesign: newDesign, selectedLayerIds: [], history: { past: [], future: [] } });
  },

  loadDesign: (design) => {
    set({ currentDesign: design, selectedLayerIds: [], history: { past: [], future: [] } });
  },

  updateDesign: (updates) => {
    const { currentDesign } = get();
    if (!currentDesign) return;

    set({
      currentDesign: {
        ...currentDesign,
        ...updates,
        updatedAt: new Date().toISOString(),
      },
    });
  },

  addLayer: (layerData) => {
    const { currentDesign, saveToHistory } = get();
    if (!currentDesign) return;

    saveToHistory();

    const newLayer: Layer = {
      ...layerData,
      id: uuidv4(),
      zIndex: currentDesign.layers.length,
    } as Layer;

    set({
      currentDesign: {
        ...currentDesign,
        layers: [...currentDesign.layers, newLayer],
        updatedAt: new Date().toISOString(),
      },
      selectedLayerIds: [newLayer.id],
    });
  },

  updateLayer: (layerId, updates) => {
    const { currentDesign, saveToHistory } = get();
    if (!currentDesign) return;

    saveToHistory();

    set({
      currentDesign: {
        ...currentDesign,
        layers: currentDesign.layers.map((layer) =>
          layer.id === layerId ? { ...layer, ...updates } : layer
        ),
        updatedAt: new Date().toISOString(),
      },
    });
  },

  deleteLayer: (layerId) => {
    const { currentDesign, saveToHistory } = get();
    if (!currentDesign) return;

    saveToHistory();

    set({
      currentDesign: {
        ...currentDesign,
        layers: currentDesign.layers.filter((layer) => layer.id !== layerId),
        updatedAt: new Date().toISOString(),
      },
      selectedLayerIds: get().selectedLayerIds.filter((id) => id !== layerId),
    });
  },

  duplicateLayer: (layerId) => {
    const { currentDesign, saveToHistory } = get();
    if (!currentDesign) return;

    const layer = currentDesign.layers.find((l) => l.id === layerId);
    if (!layer) return;

    saveToHistory();

    const newLayer: Layer = {
      ...layer,
      id: uuidv4(),
      name: `${layer.name} Copy`,
      transform: {
        ...layer.transform,
        x: layer.transform.x + 10,
        y: layer.transform.y + 10,
      },
      zIndex: currentDesign.layers.length,
    };

    set({
      currentDesign: {
        ...currentDesign,
        layers: [...currentDesign.layers, newLayer],
        updatedAt: new Date().toISOString(),
      },
      selectedLayerIds: [newLayer.id],
    });
  },

  reorderLayer: (layerId, newZIndex) => {
    const { currentDesign, saveToHistory } = get();
    if (!currentDesign) return;

    saveToHistory();

    const layerIndex = currentDesign.layers.findIndex((l) => l.id === layerId);
    if (layerIndex === -1) return;

    const layers = [...currentDesign.layers];
    const [layer] = layers.splice(layerIndex, 1);
    layers.splice(newZIndex, 0, layer);

    // Update all z-indices
    const reindexedLayers = layers.map((l, index) => ({ ...l, zIndex: index }));

    set({
      currentDesign: {
        ...currentDesign,
        layers: reindexedLayers,
        updatedAt: new Date().toISOString(),
      },
    });
  },

  selectLayer: (layerId, multiSelect = false) => {
    const { selectedLayerIds } = get();

    if (multiSelect) {
      const isSelected = selectedLayerIds.includes(layerId);
      set({
        selectedLayerIds: isSelected
          ? selectedLayerIds.filter((id) => id !== layerId)
          : [...selectedLayerIds, layerId],
      });
    } else {
      set({ selectedLayerIds: [layerId] });
    }
  },

  deselectAll: () => {
    set({ selectedLayerIds: [] });
  },

  copyLayers: (layerIds) => {
    const { currentDesign } = get();
    if (!currentDesign) return;

    const layers = currentDesign.layers.filter((l) => layerIds.includes(l.id));
    set({ clipboardLayers: layers });
  },

  pasteLayers: () => {
    const { currentDesign, clipboardLayers, saveToHistory } = get();
    if (!currentDesign || clipboardLayers.length === 0) return;

    saveToHistory();

    const newLayers = clipboardLayers.map((layer) => ({
      ...layer,
      id: uuidv4(),
      transform: {
        ...layer.transform,
        x: layer.transform.x + 20,
        y: layer.transform.y + 20,
      },
      zIndex: currentDesign.layers.length + clipboardLayers.indexOf(layer),
    }));

    set({
      currentDesign: {
        ...currentDesign,
        layers: [...currentDesign.layers, ...newLayers],
        updatedAt: new Date().toISOString(),
      },
      selectedLayerIds: newLayers.map((l) => l.id),
    });
  },

  saveToHistory: () => {
    const { currentDesign, history } = get();
    if (!currentDesign) return;

    set({
      history: {
        past: [...history.past, currentDesign],
        future: [],
      },
    });
  },

  undo: () => {
    const { currentDesign, history } = get();
    if (!currentDesign || history.past.length === 0) return;

    const previous = history.past[history.past.length - 1];
    const newPast = history.past.slice(0, -1);

    set({
      currentDesign: previous,
      history: {
        past: newPast,
        future: [currentDesign, ...history.future],
      },
    });
  },

  redo: () => {
    const { currentDesign, history } = get();
    if (!currentDesign || history.future.length === 0) return;

    const next = history.future[0];
    const newFuture = history.future.slice(1);

    set({
      currentDesign: next,
      history: {
        past: [...history.past, currentDesign],
        future: newFuture,
      },
    });
  },

  clearHistory: () => {
    set({
      history: {
        past: [],
        future: [],
      },
    });
  },
}));
