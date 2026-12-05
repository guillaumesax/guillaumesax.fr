/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Formule {
  id: string;
  name: string;
  price: string;
  description: string;
  inclusions: string[];
  highlighted?: boolean;
  badge?: string;
}

export interface OptionPrestation {
  id: string;
  name: string;
  price: string;
  description: string;
}

export interface Testimonial {
  quote: string;
  author: string;
  location: string;
  stars: number;
}

export interface TechnicalRequirement {
  icon: string;
  label: string;
  detail: string;
}

export interface SimulationDetails {
  formule: string;
  formulePrice: number;
  options: string[];
  optionsPrice: number;
  includedDistanceKm: number;
  travelPrice: number;
  totalPrice: number;
}
