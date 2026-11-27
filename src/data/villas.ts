export interface VillaModel {
  id: string;
  name: string;
  // PLACEHOLDER values — replace with actual specifications
  totalArea: string;
  floors: number | string;
  bedrooms: number | string;
  bathrooms: number | string;
  plotSize: string;
  description: string;
  status: 'available' | 'limited' | 'coming_soon';
  image: string;
  imageAlt: string;
  price: string; // 'price_on_request' or actual price
}

// PLACEHOLDER — Replace with actual villa models when provided by the company
// All values marked [TBC] must be confirmed
export const villaModels: VillaModel[] = [
  {
    id: 'villa-a',
    name: 'Модель A',
    totalArea: '[TBC] м²',
    floors: '[TBC]',
    bedrooms: '[TBC]',
    bathrooms: '[TBC]',
    plotSize: '[TBC] соток',
    description:
      '[Описание модели A — характеристики, архитектурные особенности, уникальные черты проекта.]',
    status: 'coming_soon',
    image:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=900&q=80&auto=format&fit=crop',
    imageAlt: 'Вилла модель A — архитектурная концепция',
    price: 'price_on_request',
  },
  {
    id: 'villa-b',
    name: 'Модель B',
    totalArea: '[TBC] м²',
    floors: '[TBC]',
    bedrooms: '[TBC]',
    bathrooms: '[TBC]',
    plotSize: '[TBC] соток',
    description:
      '[Описание модели B — характеристики, архитектурные особенности, уникальные черты проекта.]',
    status: 'coming_soon',
    image:
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=900&q=80&auto=format&fit=crop',
    imageAlt: 'Вилла модель B — архитектурная концепция',
    price: 'price_on_request',
  },
  {
    id: 'villa-c',
    name: 'Модель C',
    totalArea: '[TBC] м²',
    floors: '[TBC]',
    bedrooms: '[TBC]',
    bathrooms: '[TBC]',
    plotSize: '[TBC] соток',
    description:
      '[Описание модели C — характеристики, архитектурные особенности, уникальные черты проекта.]',
    status: 'coming_soon',
    image:
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=900&q=80&auto=format&fit=crop',
    imageAlt: 'Вилла модель C — архитектурная концепция',
    price: 'price_on_request',
  },
];
