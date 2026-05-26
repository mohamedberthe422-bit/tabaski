/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { CelebrationBlessing, ServiceItem } from './types';

export const TABASKI_BLESSINGS: CelebrationBlessing[] = [
  {
    id: 'blessing-1',
    text: "Que cette fête de Tabaski apporte paix, bonheur, santé et prospérité à vous et à votre famille.",
    theme: "Paix & Prospérité",
    tag: "Général"
  },
  {
    id: 'blessing-2',
    text: "Que la bénédiction divine enveloppe votre foyer en ce jour sacré de Tabaski, vous apportant sérénité spirituelle et santé de fer.",
    theme: "Amour & Lumière",
    tag: "Dévotion"
  },
  {
    id: 'blessing-3',
    text: "Puisse votre dévouement être agréé par le Tout-Puissant, ouvrant les portes du succès, de la sagesse et de la félicité infinie.",
    theme: "Grâce Divine",
    tag: "Bénédiction"
  },
  {
    id: 'blessing-4',
    text: "En ce jour chaleureux de communion et de partage, recevez nos vœux les plus sincères de réussite durable, d'harmonie et de joie partagée.",
    theme: "Partage & Harmonie",
    tag: "Fraternité"
  }
];

export const SERVICE_ITEMS: ServiceItem[] = [
  {
    id: 'graphic-design',
    title: "Graphic Design",
    description: "Identités visuelles d’exception, maquettes 3D sublimées, flyers événementiels et supports de communication premium.",
    iconName: "Palette"
  },
  {
    id: 'web-dev',
    title: "Web Development",
    description: "Conception de sites internet vitrines, e-commerce et plateformes métiers innovantes, rapides et optimisées SEO.",
    iconName: "Globe"
  },
  {
    id: 'mobile-apps',
    title: "Mobile Apps",
    description: "Développement d’applications natives et hybrides intuitives avec des interfaces modernes et des performances fluides.",
    iconName: "Smartphone"
  },
  {
    id: 'branding',
    title: "Branding",
    description: "Création de logos exclusifs, chartes graphiques rigoureuses et positionnement de marque haut de gamme.",
    iconName: "Sparkles"
  }
];
