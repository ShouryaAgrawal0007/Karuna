export interface Caregiver {
  name: string;
  specialistType: 'senior' | 'mom-baby' | 'recovery';
  rating: number;
  distanceKm: number;
  languages: string[];
  experienceYears: number;
}

export const caregivers: Caregiver[] = [
  // Senior care specialists
  {
    name: 'Priya Sharma',
    specialistType: 'senior',
    rating: 4.9,
    distanceKm: 2.3,
    languages: ['Hindi', 'English'],
    experienceYears: 5,
  },
  {
    name: 'Ramesh Iyer',
    specialistType: 'senior',
    rating: 4.7,
    distanceKm: 3.1,
    languages: ['Hindi', 'English', 'Tamil'],
    experienceYears: 6,
  },

  // Mom & baby care specialists
  {
    name: 'Anjali Verma',
    specialistType: 'mom-baby',
    rating: 4.8,
    distanceKm: 1.8,
    languages: ['Hindi', 'English'],
    experienceYears: 4,
  },
  {
    name: 'Sunita Reddy',
    specialistType: 'mom-baby',
    rating: 4.9,
    distanceKm: 2.7,
    languages: ['Hindi', 'English', 'Telugu'],
    experienceYears: 3,
  },

  // Recovery care specialists
  {
    name: 'Vikram Singh',
    specialistType: 'recovery',
    rating: 4.8,
    distanceKm: 1.5,
    languages: ['Hindi', 'English', 'Punjabi'],
    experienceYears: 4,
  },
  {
    name: 'Kavita Nair',
    specialistType: 'recovery',
    rating: 4.7,
    distanceKm: 3.4,
    languages: ['Hindi', 'English', 'Malayalam'],
    experienceYears: 5,
  },
];
