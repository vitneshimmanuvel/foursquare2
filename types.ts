
export enum AppView {
  HOME = 'home',
  STUDIO_360 = 'studio_360',
  DASHBOARD = 'dashboard',
  AI_ASSISTANT = 'ai_assistant'
}

export interface MaterialOption {
  id: string;
  name: string;
  color: string;
  textureUrl: string;
}

export interface DesignState {
  activeHotspotId: string | null;
  activeMaterial: 'marble' | 'wood' | 'minimal';
  wallMaterial: string;
  floorMaterial: string;
  furnitureMaterial: string;
  currentRotation: number;
  zoomLevel: number;
  isZoomed: boolean;
  isCameraMode: boolean;
}

export interface Message {
  role: 'user' | 'model';
  text: string;
  image?: string;
}

export interface TimelineStep {
  label: string;
  status: 'completed' | 'current' | 'upcoming';
  date: string;
}

export interface Hotspot {
  id: string;
  label: string;
  description: string;
  x: number; // percentage
  y: number; // percentage
  interiorImage: string;
  specs: { label: string; value: string }[];
}
