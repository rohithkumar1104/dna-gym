export const GYM_INFO = {
  name: 'DNA ProFitness',
  tagline: 'Strength Engineered. Discipline Proven.',
  address:
    '1/566, 2nd St, Rettai Vaikal, Indira Gandhi Nagar, Bharthi Nagar, Nanchikurichi, Tiruchirappalli, Tamil Nadu 620017',
  shortAddress: 'Rettai Vaikal, Nanchikurichi, Tiruchirappalli 620017',
  hours: [
    { days: 'Monday – Saturday', time: '05:30 – 22:00' },
    { days: 'Sunday', time: '06:30 – 12:00' },
  ],
  mapQueryUrl:
    'https://www.google.com/maps/search/?api=1&query=1%2F566%2C+2nd+St%2C+Rettai+Vaikal%2C+Indira+Gandhi+Nagar%2C+Bharthi+Nagar%2C+Nanchikurichi%2C+Tiruchirappalli%2C+Tamil+Nadu+620017',
};

export const COACH_INFO = {
  name: 'Zubair Ahammed',
  role: 'Founder & Head Coach',
  badges: [
    'All India Powerlifter 🇮🇳',
    'Mr. Trichy',
    'TDPA Secretary',
  ],
  bio: 'Representing India on the national powerlifting platform and serving as Secretary of the Tiruchirappalli District Powerlifting Association (TDPA), Coach Zubair Ahammed brings championship-tested biomechanics, disciplined strength programming, and stage-ready conditioning to every member on the DNA ProFitness floor.',
  highlights: [
    { label: 'National Representation', value: 'All India Powerlifter 🇮🇳' },
    { label: 'Bodybuilding Title', value: 'Mr. Trichy' },
    { label: 'District Governance', value: 'TDPA Secretary' },
    { label: 'Core Methodology', value: 'Strength & Hypertrophy' },
  ],
};

export const SCROLL_BEATS = [
  {
    id: '01',
    range: [0, 0.24],
    eyebrow: 'DNA ProFitness — Tiruchirappalli',
    title: 'STRENGTH IN ITS PUREST FORM',
    description: 'Precision biomechanics and national-level powerlifting coaching.',
  },
  {
    id: '02',
    range: [0.24, 0.52],
    eyebrow: 'Structural Hypertrophy',
    title: 'BUILT REP BY REP',
    description: 'Deliberate tension, controlled tempo, and uncompromising symmetry.',
  },
  {
    id: '03',
    range: [0.52, 0.78],
    eyebrow: 'TDPA Standard',
    title: 'COMPETITION IRON',
    description: 'Calibrated loading and technical peaking led by Zubair Ahammed.',
  },
  {
    id: '04',
    range: [0.78, 1.01],
    eyebrow: 'Peak Condition',
    title: 'WELCOME TO DNA PROFITNESS',
    description: 'Step onto the floor in Nanchikurichi, Tiruchirappalli.',
  },
];

export const PROGRAMS = [
  {
    id: 'powerlifting',
    code: '01',
    title: 'Competition Powerlifting',
    subtitle: 'Squat · Bench Press · Deadlift',
    description:
      'Periodized strength blocks built to district and national federation standards under All India Powerlifter & TDPA Secretary Zubair Ahammed.',
    features: [
      'Structured 1RM peaking & taper cycles',
      'Bar-path, bracing & leverage refinement',
      'TDPA meet preparation & attempt strategy',
    ],
  },
  {
    id: 'hypertrophy',
    code: '02',
    title: 'Physique & Hypertrophy',
    subtitle: 'Proportion · Density · Conditioning',
    description:
      'High-tension hypertrophy splits guided by Mr. Trichy for balanced muscular development, aesthetic detail, and stage readiness.',
    features: [
      'Weak-point specialization programming',
      'Controlled eccentric & progressive overload',
      'Posing & conditioning refinement',
    ],
  },
  {
    id: 'transformation',
    code: '03',
    title: 'Body Recomposition',
    subtitle: 'Lean Mass · Fat Loss · Consistency',
    description:
      'Methodical 1-on-1 coaching for professionals and beginners seeking measurable fat loss without sacrificing strength.',
    features: [
      'Initial movement & posture screening',
      'Practical macro & meal structuring',
      'Bi-weekly body composition check-ins',
    ],
  },
  {
    id: 'athletic',
    code: '04',
    title: 'Athletic Conditioning',
    subtitle: 'Power Output · Work Capacity · Mobility',
    description:
      'Explosive barbell strength, sled drive, and core resilience engineered for long-term performance and durability.',
    features: [
      'Posterior chain & joint stability work',
      'Anaerobic & aerobic energy conditioning',
      'Guided warm-up & recovery protocols',
    ],
  },
];

export const FACILITY_ZONES = [
  {
    id: 'platform',
    category: 'Strength',
    code: '01',
    title: 'Powerlifting Platforms & Heavy Racks',
    metric: 'Competition Standard',
    description:
      'Stiff power bars, deadlift platforms, and rigid squat stations built for heavy compound progression.',
  },
  {
    id: 'machines',
    category: 'Hypertrophy',
    code: '02',
    title: 'Plate-Loaded Biomechanical Suite',
    metric: 'Targeted Resistance',
    description:
      'Precision-cam resistance machines and full-range free weights for isolated muscular tension.',
  },
  {
    id: 'conditioning',
    category: 'Conditioning',
    code: '03',
    title: 'Turf & Metabolic Conditioning Lane',
    metric: 'Performance Zone',
    description:
      'Dedicated turf lane for prowler sled work, carries, kettlebells, and core conditioning.',
  },
  {
    id: 'coaching',
    category: 'Coaching',
    code: '04',
    title: 'Direct Floor Mentorship',
    metric: 'Zubair Ahammed',
    description:
      'Active technical cueing on every major lift so novices move safely and lifters break plateaus.',
  },
];

export const TESTIMONIALS = [
  {
    name: 'Karthik Rajendran',
    tag: 'District Powerlifting Medalist',
    quote:
      'Training under Zubair sir changed my squat depth and deadlift lockout within weeks. Adding 45 kg to my total came down to disciplined programming and daily technical feedback.',
  },
  {
    name: 'Aravindh S.',
    tag: '16-Week Recomposition Member',
    quote:
      'I walked into DNA ProFitness in Nanchikurichi as a complete beginner. There are no gimmicks here—just quiet focus, clean equipment, and coaching that respects proper form.',
  },
  {
    name: 'Praveen Kumar',
    tag: 'Men’s Physique Athlete',
    quote:
      'Having Mr. Trichy review your conditioning and proportions week after week gives you complete clarity going into prep.',
  },
];
