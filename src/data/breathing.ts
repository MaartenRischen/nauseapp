export interface BreathingExercise {
  id: string;
  name: string;
  description: string;
  forWhat: string;
  duration: string;
  steps: BreathingStep[];
  icon: string;
  color: string;
}

export interface BreathingStep {
  action: 'inhale' | 'hold' | 'exhale' | 'rest';
  duration: number; // seconds
  instruction: string;
}

export const breathingExercises: BreathingExercise[] = [
  {
    id: 'anti-nausea',
    name: 'Nausea Relief Breath',
    description: 'Slow, controlled breathing activates your parasympathetic nervous system, calming nausea signals from the gut.',
    forWhat: 'Acute nausea episodes',
    duration: '3 minutes',
    icon: '🌊',
    color: 'from-sky-200 to-sage-200',
    steps: [
      { action: 'inhale', duration: 4, instruction: 'Breathe in slowly through your nose' },
      { action: 'hold', duration: 2, instruction: 'Hold gently' },
      { action: 'exhale', duration: 6, instruction: 'Exhale slowly through your mouth' },
      { action: 'rest', duration: 2, instruction: 'Rest and notice the calm' },
    ],
  },
  {
    id: '478-calm',
    name: '4-7-8 Calming Breath',
    description: 'Dr. Andrew Weil\'s famous technique. Acts as a natural tranquilizer for the nervous system. Especially good for anxiety and sleep.',
    forWhat: 'Anxiety, sleep, and relaxation',
    duration: '4 minutes',
    icon: '🌙',
    color: 'from-lavender-200 to-sky-200',
    steps: [
      { action: 'inhale', duration: 4, instruction: 'Breathe in quietly through your nose' },
      { action: 'hold', duration: 7, instruction: 'Hold your breath' },
      { action: 'exhale', duration: 8, instruction: 'Exhale completely through your mouth' },
      { action: 'rest', duration: 2, instruction: 'Natural pause' },
    ],
  },
  {
    id: 'box-breathing',
    name: 'Box Breathing',
    description: 'Used by Navy SEALs for stress management. Equal counts create a sense of balance and control.',
    forWhat: 'Stress relief and focus',
    duration: '4 minutes',
    icon: '📦',
    color: 'from-peach-200 to-warm-200',
    steps: [
      { action: 'inhale', duration: 4, instruction: 'Breathe in steadily' },
      { action: 'hold', duration: 4, instruction: 'Hold at the top' },
      { action: 'exhale', duration: 4, instruction: 'Release steadily' },
      { action: 'hold', duration: 4, instruction: 'Hold at the bottom' },
    ],
  },
  {
    id: 'energy-boost',
    name: 'Energy Breath',
    description: 'Slightly stimulating breath pattern that can help when you\'re feeling fatigue. Quick and invigorating.',
    forWhat: 'Fighting fatigue and tiredness',
    duration: '2 minutes',
    icon: '⚡',
    color: 'from-warm-200 to-peach-200',
    steps: [
      { action: 'inhale', duration: 3, instruction: 'Quick, strong inhale through nose' },
      { action: 'exhale', duration: 3, instruction: 'Strong exhale through mouth' },
      { action: 'inhale', duration: 3, instruction: 'Deep inhale, fill your lungs' },
      { action: 'exhale', duration: 3, instruction: 'Let it all go' },
    ],
  },
  {
    id: 'belly-breath',
    name: 'Belly Breathing',
    description: 'Diaphragmatic breathing massages your digestive organs and promotes relaxation. The foundation of all calming breaths.',
    forWhat: 'General relaxation and digestion',
    duration: '5 minutes',
    icon: '🫧',
    color: 'from-sage-200 to-lavender-200',
    steps: [
      { action: 'inhale', duration: 5, instruction: 'Breathe deep into your belly — feel it rise' },
      { action: 'hold', duration: 2, instruction: 'Pause at the top' },
      { action: 'exhale', duration: 5, instruction: 'Let your belly fall, release all tension' },
      { action: 'rest', duration: 2, instruction: 'Feel the wave of calm' },
    ],
  },
  {
    id: 'quick-relief',
    name: 'Quick 60-Second Reset',
    description: 'When you only have a minute. Fast but effective at switching your body out of nausea mode.',
    forWhat: 'Emergency relief — only 60 seconds',
    duration: '1 minute',
    icon: '🚀',
    color: 'from-rose-200 to-peach-200',
    steps: [
      { action: 'inhale', duration: 3, instruction: 'Big breath in' },
      { action: 'exhale', duration: 5, instruction: 'Slow breath out — longer than the inhale' },
      { action: 'inhale', duration: 3, instruction: 'Again, deep breath in' },
      { action: 'exhale', duration: 5, instruction: 'Long, slow release' },
    ],
  },
];

export const guidedRelaxations = [
  {
    id: 'body-scan',
    name: 'Body Scan',
    duration: '5 min',
    description: 'Progressive relaxation from head to toe',
    icon: '🧘‍♀️',
    script: [
      'Close your eyes and take three deep breaths...',
      'Starting at the top of your head, notice any tension...',
      'Let your forehead soften and relax...',
      'Release any tightness in your jaw...',
      'Feel your neck and shoulders melting downward...',
      'Your arms are heavy and warm...',
      'Your chest rises and falls naturally...',
      'Your belly is soft and relaxed — this is where your baby rests...',
      'Send love and warmth to your baby...',
      'Your hips and legs feel heavy and supported...',
      'Your whole body is at peace...',
      'Take one more deep breath, and when ready, slowly open your eyes.',
    ],
  },
  {
    id: 'safe-place',
    name: 'Safe Place Visualization',
    duration: '5 min',
    description: 'Imagine yourself in the most peaceful place',
    icon: '🏖️',
    script: [
      'Close your eyes and breathe deeply...',
      'Imagine a place where you feel completely safe and at peace...',
      'Maybe it\'s a beach with gentle waves...',
      'Or a cozy cabin with a warm fire...',
      'Or a sunlit meadow with soft grass...',
      'Notice the colors around you in this place...',
      'Feel the temperature — perfectly comfortable...',
      'Hear the gentle sounds of your safe place...',
      'You are completely protected here. Nothing can disturb you...',
      'Place your hand on your belly. Your baby is safe here too...',
      'Stay here as long as you like...',
      'When ready, slowly bring your awareness back to the room.',
    ],
  },
  {
    id: 'meet-baby',
    name: 'Meeting Your Baby',
    duration: '5 min',
    description: 'A beautiful visualization of meeting your little one',
    icon: '👶',
    script: [
      'Take a deep breath and close your eyes...',
      'Imagine yourself holding your baby for the first time...',
      'Feel their tiny weight in your arms...',
      'See their perfect little fingers...',
      'Notice their soft, delicate skin...',
      'Their eyes are looking up at you...',
      'They already know your voice — they\'ve been listening for months...',
      'Feel the overwhelming love washing over you...',
      'This moment is worth every day of waiting...',
      'Every moment of discomfort has been for this...',
      'Whisper to your baby — they are so loved...',
      'Carry this feeling with you today.',
    ],
  },
];
