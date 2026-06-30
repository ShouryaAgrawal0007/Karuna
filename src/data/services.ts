export interface Service {
  id: 'senior' | 'mom-baby' | 'recovery';
  name: string;
  hook: string;
  canDo: string[];
}

export const services: Service[] = [
  {
    id: 'senior',
    name: 'Senior Care',
    hook: 'Ageing parent. Sick elder. No help.',
    canDo: [
      'Toileting & bathing',
      'Massage & mobility',
      'Doctor & hospital visits',
      'Medication reminders',
      'Grooming & dressing',
      'Temple & outdoor walks',
      'Companionship',
      'Pharmacy runs',
    ],
  },
  {
    id: 'mom-baby',
    name: 'Mom & Baby Care',
    hook: 'Pregnant. New mom. Newborn at home.',
    canDo: [
      'Japa massage',
      'Postpartum recovery',
      'Baby massage',
      'Safe sleep positioning',
      'Baby bathing & cord care',
      'Night feeds & diapers',
      'Pregnancy support',
      'Emotional presence',
    ],
  },
  {
    id: 'recovery',
    name: 'Recovery Care',
    hook: 'Accident. Surgery. Illness.',
    canDo: [
      'Mobility & safe movement',
      'Bathing & personal care',
      'Massage & relaxation',
      'Wound observation',
      'Medication reminders',
      'Follow-up hospital visits',
      'Companionship',
      'Pharmacy runs',
    ],
  },
];

export const cannotDo: string[] = [
  'Administer medication (injections, IV, controlled drugs)',
  'Perform any wound cleaning, dressing, or suturing',
  'Make clinical decisions or provide medical advice',
  'Operate medical equipment (oxygen concentrators, feeding tubes, etc.)',
  'Assist with any procedure requiring nursing or paramedical qualification',
  'Provide dietary or physiotherapy prescriptions',
];
