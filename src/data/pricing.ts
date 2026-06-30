export interface PricingTier {
  durationMinutes: number;
  label: string;
  price: number;
}

export const pricingTiers: PricingTier[] = [
  { durationMinutes: 30, label: '30 min', price: 199 },
  { durationMinutes: 60, label: '60 min', price: 349 },
  { durationMinutes: 120, label: '2 hr', price: 600 },
  { durationMinutes: 180, label: '3 hr', price: 850 },
  { durationMinutes: 240, label: '4 hr', price: 1050 },
  { durationMinutes: 300, label: '5 hr', price: 1250 },
  { durationMinutes: 360, label: '6 hr', price: 1450 },
  { durationMinutes: 420, label: '7 hr', price: 1650 },
  { durationMinutes: 480, label: '8 hr', price: 1850 },
  { durationMinutes: 600, label: '10 hr', price: 2000 },
];
