export interface ClassItem {
  id: number;
  title: string;
  description: string;
  image: string;
  time: string;
  intensity: 'Low' | 'Medium' | 'High' | 'Extreme';
  duration: string;
  schedule: string[];
  longDescription: string;
  benefits: string[];
}

export interface Trainer {
  id: number;
  name: string;
  role: string;
  image: string;
  socials: string[];
}

export interface Plan {
  id: number;
  name: string;
  price: string;
  features: string[];
  recommended?: boolean;
}