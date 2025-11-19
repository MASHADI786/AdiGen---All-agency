
export interface Project {
  id: string;
  title: string;
  client: string;
  problem: string;
  solution: string;
  metric: string;
  tags: string[];
}

export interface ServiceItem {
  id: string;
  name: string;
  category: 'STRATEGY' | 'DESIGN' | 'DEV' | 'GROWTH';
  basePrice: number;
  baseTimeWeeks: number;
  description: string;
  active: boolean;
  hasModifiers?: boolean;
  modifierName?: string;
  modifierOptions?: { label: string; priceMultiplier: number; timeMultiplier: number }[];
  selectedModifierIndex?: number;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model' | 'system';
  text: string;
  timestamp: Date;
}

export enum ServiceType {
  STRATEGY = 'STRATEGY',
  DESIGN = 'DESIGN',
  ENGINEERING = 'ENGINEERING'
}

export enum BusinessScale {
  INDIVIDUAL = 'INDIVIDUAL',
  STARTUP = 'STARTUP',
  ORGANIZATION = 'ORGANIZATION'
}

export interface ContactFormData {
  budget: string;
  orgType: string;
  needs: string[];
  deadline: string;
  name: string;
  email: string;
  message: string;
}
