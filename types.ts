import { LucideIcon } from 'lucide-react';

export interface ServiceItem {
  id: number;
  title: string;
  description: string;
  imageUrl: string;
  icon?: LucideIcon;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ClientItem {
  id: number;
  name: string;
  logoPlaceholder: string;
}

export interface ContactInfo {
  address: string;
  phone: string;
  email: string;
  mapsUrl: string;
}