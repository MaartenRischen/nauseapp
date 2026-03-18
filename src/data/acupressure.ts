export interface AcupressurePoint {
  id: string;
  name: string;
  chineseName: string;
  location: string;
  howToFind: string;
  technique: string;
  duration: string;
  benefits: string[];
  forNausea: boolean;
  forFatigue: boolean;
  safeInPregnancy: boolean;
  icon: string;
  bodyArea: string;
  steps: string[];
}

export const acupressurePoints: AcupressurePoint[] = [
  {
    id: 'p6',
    name: 'P6 — Inner Gate',
    chineseName: 'Nei-Guan',
    location: 'Inner wrist, 3 finger-widths below wrist crease',
    howToFind: 'Hold your arm out with palm facing up. Place 3 fingers of your other hand across your wrist, just below the wrist crease. The point is right below your index finger, between the two tendons.',
    technique: 'Press firmly with your thumb in a circular motion. You should feel a slight ache — that means you found it.',
    duration: '2-3 minutes per wrist',
    benefits: ['Reduces nausea and vomiting', 'Calms the stomach', 'Reduces anxiety', 'Helps with motion sickness'],
    forNausea: true,
    forFatigue: false,
    safeInPregnancy: true,
    icon: '⭕',
    bodyArea: 'wrist',
    steps: [
      'Turn your palm face up',
      'Place three fingers below the wrist crease',
      'Find the spot between the two tendons',
      'Press firmly with your thumb',
      'Use small circular motions',
      'Hold for 2-3 minutes',
      'Repeat on the other wrist',
      'Do this whenever nausea hits',
    ],
  },
  {
    id: 'st36',
    name: 'ST36 — Leg Three Miles',
    chineseName: 'Zu-San-Li',
    location: 'Below the kneecap, outer side of the shin bone',
    howToFind: 'Sit down and find the bony bump just below your kneecap on the outer side. Place 4 fingers below it — the point is right where your pinky finger lands, about 1 finger-width outward from the shin bone.',
    technique: 'Press firmly with your thumb or knuckle. Use steady pressure or small circles.',
    duration: '2-3 minutes per leg',
    benefits: ['Boosts energy and fights fatigue', 'Strengthens digestion', 'Reduces nausea', 'Boosts immunity'],
    forNausea: true,
    forFatigue: true,
    safeInPregnancy: true,
    icon: '🦵',
    bodyArea: 'leg',
    steps: [
      'Sit comfortably in a chair',
      'Find the bony bump below your kneecap (outer side)',
      'Place 4 fingers below this bump',
      'The point is where your pinky finger rests',
      'Press firmly with your thumb',
      'Hold steady pressure for 2-3 minutes',
      'Switch to the other leg',
      'Great for energy — try it in the afternoon slump!',
    ],
  },
  {
    id: 'ki27',
    name: 'KI27 — Elegant Mansion',
    chineseName: 'Shu-Fu',
    location: 'Below the collarbone, near the breastbone',
    howToFind: 'Find where your collarbone meets your breastbone. Move slightly below and to the side — in the soft hollow just under the collarbone.',
    technique: 'Press gently with your fingertips. This is a tender area, so use lighter pressure.',
    duration: '1-2 minutes',
    benefits: ['Eases nausea', 'Helps with breathing', 'Reduces chest tightness', 'Calming'],
    forNausea: true,
    forFatigue: false,
    safeInPregnancy: true,
    icon: '💎',
    bodyArea: 'chest',
    steps: [
      'Find the notch where your collarbone meets your breastbone',
      'Move slightly below and to the outer side',
      'You\'ll feel a small hollow or dip',
      'Press gently with your fingertips',
      'Hold with steady, gentle pressure',
      'Breathe deeply while pressing',
      'Hold for 1-2 minutes',
      'Can be done discreetly at work or in public',
    ],
  },
  {
    id: 'li4',
    name: 'LI4 — Union Valley',
    chineseName: 'He-Gu',
    location: 'Hand, between thumb and index finger',
    howToFind: 'Find the fleshy area between your thumb and index finger. The point is at the highest spot of the muscle when you squeeze your thumb against your index finger.',
    technique: '⚠️ NOTE: Some practitioners advise caution with this point during pregnancy as it may stimulate contractions. Use only gentle pressure and stop if uncomfortable.',
    duration: '1 minute max, gentle pressure only',
    benefits: ['General pain relief', 'Headache relief', 'Reduces stress'],
    forNausea: false,
    forFatigue: true,
    safeInPregnancy: false,
    icon: '⚠️',
    bodyArea: 'hand',
    steps: [
      '⚠️ Use with CAUTION during pregnancy',
      'Only use very gentle pressure',
      'Find the web between thumb and index finger',
      'Press the highest point of the muscle mound',
      'Very gentle circular motions only',
      'Maximum 1 minute',
      'Stop immediately if any discomfort',
      'Skip this point if unsure — use P6 instead',
    ],
  },
  {
    id: 'gb20',
    name: 'GB20 — Wind Pool',
    chineseName: 'Feng-Chi',
    location: 'Base of the skull, in the hollows on both sides',
    howToFind: 'Place your hands behind your head. Feel for the two hollows at the base of your skull, on either side of the spine, where the neck muscles attach.',
    technique: 'Press upward and slightly inward with your thumbs. Close your eyes and breathe deeply.',
    duration: '2-3 minutes',
    benefits: ['Relieves headaches', 'Reduces fatigue', 'Clears brain fog', 'Helps with dizziness'],
    forNausea: false,
    forFatigue: true,
    safeInPregnancy: true,
    icon: '🧠',
    bodyArea: 'head',
    steps: [
      'Sit or lie down comfortably',
      'Place both hands behind your head',
      'Use your thumbs to find the hollows at the base of your skull',
      'They\'re on either side of the spine',
      'Press upward with steady pressure',
      'Close your eyes',
      'Breathe deeply while pressing',
      'Hold for 2-3 minutes — great for headaches too',
    ],
  },
];
