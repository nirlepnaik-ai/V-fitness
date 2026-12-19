export const GYM_INFO = {
  name: 'V Fitness',
  tagline: "Sayan's #1 Rated Gym",
  address: 'Krishna Square, near SBI Bank, Sayan, Gujarat 394130',
  shortAddress: 'Krishna Square, near SBI Bank, Sayan',
  phoneDisplay: '+91 84602 01000',
  phoneHref: 'tel:+918460201000',
  whatsappNumber: '918460201000',
  whatsappBaseUrl: 'https://wa.me/918460201000',
  hoursShort: 'Mon–Sat · 5:30–10 AM & 5:30–10 PM',
  hoursMorning: '5:30 AM – 10:00 AM',
  hoursEvening: '5:30 PM – 10:00 PM',
  sundayHours: 'Closed',
  rating: '5.0',
  reviewCount: '601+',
  mapsSearchUrl:
    'https://www.google.com/maps/search/?api=1&query=V+Fitness+Krishna+Square+near+SBI+Bank+Sayan+Gujarat+394130',
  mapsDirectionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=Krishna+Square+near+SBI+Bank+Sayan+Gujarat+394130',
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `${GYM_INFO.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}

export interface BatchStatus {
  label: string;
  detail: string;
  isOpen: boolean;
}

/**
 * Computes current V Fitness operating status in IST (Asia/Kolkata).
 * Mon–Sat: 05:30–10:00 & 17:30–22:00 | Sun: Closed.
 */
export function getCurrentBatchStatus(now: Date = new Date()): BatchStatus {
  const istString = now.toLocaleString('en-US', { timeZone: 'Asia/Kolkata' });
  const istDate = new Date(istString);
  const day = istDate.getDay(); // 0 = Sunday
  const minutes = istDate.getHours() * 60 + istDate.getMinutes();

  const morningStart = 5 * 60 + 30;
  const morningEnd = 10 * 60;
  const eveningStart = 17 * 60 + 30;
  const eveningEnd = 22 * 60;

  if (day === 0) {
    return {
      label: 'Closed today (Sunday)',
      detail: 'Next batch Monday at 5:30 AM',
      isOpen: false,
    };
  }

  if (minutes >= morningStart && minutes < morningEnd) {
    return {
      label: 'Morning batch open now',
      detail: '5:30 AM – 10:00 AM · Evening 5:30 PM – 10:00 PM',
      isOpen: true,
    };
  }

  if (minutes >= eveningStart && minutes < eveningEnd) {
    return {
      label: 'Evening batch open now',
      detail: '5:30 PM – 10:00 PM · Morning 5:30 AM – 10:00 AM',
      isOpen: true,
    };
  }

  if (minutes < morningStart) {
    return {
      label: 'Opens today at 5:30 AM',
      detail: 'Morning 5:30–10:00 AM · Evening 5:30–10:00 PM',
      isOpen: false,
    };
  }

  if (minutes >= morningEnd && minutes < eveningStart) {
    return {
      label: 'Next batch today at 5:30 PM',
      detail: 'Morning 5:30–10:00 AM · Evening 5:30–10:00 PM',
      isOpen: false,
    };
  }

  return {
    label: day === 6 ? 'Closed for tonight' : 'Next batch tomorrow at 5:30 AM',
    detail:
      day === 6
        ? 'Sunday closed · Reopens Monday 5:30 AM'
        : 'Morning 5:30–10:00 AM · Evening 5:30–10:00 PM',
    isOpen: false,
  };
}

export interface ProgramItem {
  id: string;
  number: string;
  title: string;
  summary: string;
  focus: string;
  image?: string;
  imageAlt?: string;
  icon: 'dumbbell' | 'flame' | 'biceps' | 'user-check' | 'heart-pulse' | 'zap';
  featured?: boolean;
}

export const PROGRAMS: ProgramItem[] = [
  {
    id: 'strength',
    number: '01',
    title: 'Strength Training',
    summary:
      'Structured barbell, rack, and progressive overload sessions built around clean form and steady strength gains.',
    focus: 'Squats, deadlifts, presses & compound lifts',
    image: '/src/assets/images/strength_training_1797705691695.jpg',
    imageAlt: 'Member loading Olympic barbell plates in the dark charcoal strength zone at V Fitness',
    icon: 'dumbbell',
    featured: true,
  },
  {
    id: 'weight-loss',
    number: '02',
    title: 'Weight Loss & Fat Burn',
    summary:
      'High-output resistance and metabolic intervals designed to drop stubborn fat while preserving lean muscle.',
    focus: 'Calorie burn circuits & sustainable pacing',
    icon: 'flame',
  },
  {
    id: 'muscle-building',
    number: '03',
    title: 'Muscle Building',
    summary:
      'Hypertrophy-focused split programming with balanced volume across free weights, machines, and cable stations.',
    focus: 'Progressive volume & physique symmetry',
    icon: 'biceps',
  },
  {
    id: 'personal-training',
    number: '04',
    title: 'Personal Training',
    summary:
      'Dedicated one-on-one coaching tailored to your schedule, posture corrections, nutrition basics, and accountability.',
    focus: '1-on-1 certified coaching & form checks',
    image: '/src/assets/images/personal_coaching_1797705691766.jpg',
    imageAlt: 'Certified coach spotting a member during an incline dumbbell press at V Fitness',
    icon: 'user-check',
    featured: true,
  },
  {
    id: 'cardio',
    number: '05',
    title: 'Cardio Zone',
    summary:
      'Dedicated endurance bay with modern cardio machines for heart health, warm-ups, and steady-state conditioning.',
    focus: 'Stamina, recovery & daily conditioning',
    icon: 'heart-pulse',
  },
  {
    id: 'functional',
    number: '06',
    title: 'Functional Fitness',
    summary:
      'Kettlebells, battle ropes, core stability, and turf work to build everyday power, agility, and mobility.',
    focus: 'Mobility, core strength & athletic endurance',
    image: '/src/assets/images/functional_conditioning_1797705691702.jpg',
    imageAlt: 'Battle ropes, kettlebells, and sled turf inside the functional training zone at V Fitness',
    icon: 'zap',
    featured: true,
  },
];

export interface AdvantageItem {
  number: string;
  title: string;
  description: string;
}

export const ADVANTAGES: AdvantageItem[] = [
  {
    number: '01',
    title: 'Welcoming Sayan Community',
    description:
      'A focused, ego-free floor where beginners and experienced lifters train side by side with genuine support from coaches and regulars.',
  },
  {
    number: '02',
    title: 'Modern, Well-Maintained Equipment',
    description:
      'Heavy-duty power racks, calibrated dumbbells, smooth cable rigs, dedicated cardio machines, and a clean functional area kept in top condition.',
  },
  {
    number: '03',
    title: 'Prime Location Near SBI Bank',
    description:
      'Easy to reach every day at Krishna Square, near SBI Bank in Sayan—no long commutes across town, making consistency effortless.',
  },
  {
    number: '04',
    title: 'Flexible Morning & Evening Batches',
    description:
      'Train before work from 5:30 AM to 10:00 AM or unwind after work from 5:30 PM to 10:00 PM, Monday through Saturday.',
  },
];

export interface MembershipPlan {
  id: string;
  name: string;
  duration: string;
  priceSample: string;
  note: string;
  popular?: boolean;
  features: string[];
  whatsappMessage: string;
}

export const MEMBERSHIP_PLANS: MembershipPlan[] = [
  {
    id: 'monthly',
    name: 'Monthly Plan',
    duration: '1 Month Access',
    priceSample: '₹1,500',
    note: 'Sample — Contact for Latest Offers',
    features: [
      'Full access to strength, machine & cardio zones',
      'Morning (5:30–10 AM) or Evening (5:30–10 PM) batch',
      'Basic floor guidance & form orientation',
      'Ideal for getting started or short stays',
    ],
    whatsappMessage:
      'Hi V Fitness! I would like to know the latest fee and offers for the Monthly membership plan.',
  },
  {
    id: 'quarterly',
    name: 'Quarterly Plan',
    duration: '3 Months Access',
    priceSample: '₹3,800',
    note: 'Sample — Contact for Latest Offers',
    popular: true,
    features: [
      'Everything included in the Monthly plan',
      'Structured 12-week beginner or hypertrophy roadmap',
      'Regular coach check-ins & progress tracking',
      'Best balance of commitment and value',
    ],
    whatsappMessage:
      'Hi V Fitness! I am interested in the Quarterly (Most Popular) membership plan. Please share the latest offers and batch timings.',
  },
  {
    id: 'annual',
    name: 'Annual Plan',
    duration: '12 Months Access',
    priceSample: '₹11,999',
    note: 'Sample — Contact for Latest Offers',
    features: [
      'Full-year access across strength, cardio & functional areas',
      'Priority onboarding & goal-based workout splits',
      'Flexible morning or evening batch switching',
      'Lowest effective monthly cost for dedicated members',
    ],
    whatsappMessage:
      'Hi V Fitness! I would like to know the latest pricing and offers for the Annual membership plan.',
  },
];

export interface TestimonialItem {
  id: string;
  name: string;
  memberContext: string;
  quote: string;
  outcome: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'rohan-patel',
    name: 'Rohan Patel',
    memberContext: 'Morning Batch · 11 Months',
    quote:
      'Clean gym, quality machines, and trainers who actually watch your posture instead of ignoring beginners. The 5:30 AM batch energy keeps me consistent every single weekday.',
    outcome: 'Lost 9 kg & built steady strength',
  },
  {
    id: 'sneha-desai',
    name: 'Sneha Desai',
    memberContext: 'Evening Batch · 8 Months',
    quote:
      'Right near SBI Bank at Krishna Square so I never skip a session after work. The environment feels respectful, safe, and encouraging for everyone.',
    outcome: 'Improved stamina & daily energy',
  },
  {
    id: 'mehul-chauhan',
    name: 'Mehul Chauhan',
    memberContext: 'Strength & Muscle · 14 Months',
    quote:
      'Best gym in Sayan by far—easily earns its 5-star reviews. Equipment is well maintained, the floor stays tidy, and coaching guidance helped me lift safely and see real results.',
    outcome: 'Added lean muscle & better form',
  },
];

export const FITNESS_GOALS = [
  'Weight Loss & Fat Burn',
  'Muscle Building',
  'Strength Training',
  'Personal Training',
  'Functional Fitness & Stamina',
  'General Fitness & Health',
] as const;

export const STATS = [
  { value: '601+', label: '5-Star Google Reviews' },
  { value: '5.0 / 5', label: 'Google Rating' },
  { value: '2 Batches', label: 'Morning 5:30–10 AM · Evening 5:30–10 PM' },
  { value: 'Certified', label: 'Form-First Coaching Floor' },
] as const;
