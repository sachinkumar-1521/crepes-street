
export enum TemperamentType {
  CALM = 'Calm / Observational',
  ACTIVE = 'Highly Active',
  SENSITIVE = 'Sensitive / Emotional',
  HEADSTRONG = 'Strong-Willed',
  ADHD_TRAITS = 'Neurodiverse / ADHD Traits'
}

export enum FamilyStructure {
  NUCLEAR = 'Nuclear',
  JOINT = 'Joint / Extended',
  SINGLE = 'Single Parent'
}

export interface ChildProfile {
  name: string;
  age: number; // in years
  temperament: TemperamentType;
  familyStructure: FamilyStructure;
  culturalPreference: string; // Indian core + Global, etc.
  goals: string[];
}

export interface ParentingNudge {
  id: string;
  title: string;
  philosophy: string; // e.g., "Japanese Emotional Regulation" or "Panchakosha - Annamaya"
  content: string;
  actionItem: string;
}

export interface Message {
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}
