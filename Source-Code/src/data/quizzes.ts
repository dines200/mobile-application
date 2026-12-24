import type { QuizQuestion } from '../types';

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    category: 'CPR & Breathing',
    difficulty: 'Beginner',
    question: 'What is the recommended chest compression rate for Hands-Only CPR?',
    options: [
      '50–60 compressions per minute',
      '100–120 compressions per minute',
      '140–160 compressions per minute',
      'As slow as possible to avoid fatigue',
    ],
    correctIndex: 1,
    explanation:
      '100–120 compressions per minute (about the tempo of "Stayin\' Alive") maintains effective blood circulation to the brain and heart.',
  },
  {
    id: 'q2',
    category: 'CPR & Breathing',
    difficulty: 'Beginner',
    question: 'A classmate collapses in the hallway and is unresponsive and not breathing normally. What should you do FIRST after ensuring the area is safe?',
    options: [
      'Give them water to wake them up',
      'Wait 5 minutes to see if they wake up',
      'Call emergency services (112/911), send for an AED, and start chest compressions',
      'Place a pillow under their head',
    ],
    correctIndex: 2,
    explanation:
      'Early activation of emergency services, an AED, and immediate chest compressions dramatically improves survival.',
  },
  {
    id: 'q3',
    category: 'CPR & Breathing',
    difficulty: 'Intermediate',
    question: 'During choking relief for a conscious student who cannot speak or cough, where do you place your fist for abdominal thrusts?',
    options: [
      'On the center of the chest',
      'Just above the navel (belly button)',
      'On the lower ribs',
      'On the throat',
    ],
    correctIndex: 1,
    explanation:
      'Placing your fist just above the navel and thrusting inward and upward pushes air from the lungs to expel the blockage safely.',
  },
  {
    id: 'q4',
    category: 'Wounds & Bleeding',
    difficulty: 'Beginner',
    question: 'What is the correct head position for someone having a nosebleed?',
    options: [
      'Tilt the head far backward',
      'Lie flat on the back',
      'Sit upright and lean slightly forward',
      'Tilt the head sideways toward the shoulder',
    ],
    correctIndex: 2,
    explanation:
      'Leaning slightly forward prevents blood from running down the back of the throat, which can cause coughing, nausea, or airway irritation.',
  },
  {
    id: 'q5',
    category: 'Wounds & Bleeding',
    difficulty: 'Intermediate',
    question: 'If blood soaks through the first gauze pad while you are applying direct pressure to a deep cut, what should you do?',
    options: [
      'Pull off the soaked pad and replace it with a dry one',
      'Leave the soaked pad in place and add a fresh pad on top',
      'Stop pressing and rinse the wound under water',
      'Apply butter or ointment to seal the cut',
    ],
    correctIndex: 1,
    explanation:
      'Removing the first pad can tear away forming clots. Always layer fresh gauze on top and maintain firm, continuous pressure.',
  },
  {
    id: 'q6',
    category: 'Wounds & Bleeding',
    difficulty: 'Campus Pro',
    question: 'A student falls on broken glass in the lab and a piece of glass remains embedded in their forearm. What is the safest action?',
    options: [
      'Pull the glass out quickly before bandaging',
      'Leave the glass in place and apply firm pressure around the edges',
      'Push the glass deeper to stop bleeding',
      'Wash the arm vigorously with soap',
    ],
    correctIndex: 1,
    explanation:
      'Never pull out an embedded object—it may be plugging a damaged blood vessel. Stabilize and pack gauze around it while awaiting medical care.',
  },
  {
    id: 'q7',
    category: 'Burns & Lab',
    difficulty: 'Beginner',
    question: 'How long should you cool a minor thermal burn under cool running water?',
    options: [
      '30 seconds',
      '2 minutes',
      'At least 20 minutes',
      'Until the skin turns numb from ice',
    ],
    correctIndex: 2,
    explanation:
      'Running cool (not icy) water for at least 20 minutes draws heat out of deeper skin layers and reduces blistering and scarring.',
  },
  {
    id: 'q8',
    category: 'Burns & Lab',
    difficulty: 'Beginner',
    question: 'Which household item should NEVER be applied to a burn?',
    options: [
      'Cool running water',
      'Clean plastic cling wrap (after cooling)',
      'Toothpaste, butter, or cooking oil',
      'A sterile non-stick dressing',
    ],
    correctIndex: 2,
    explanation:
      'Toothpaste, butter, and oils trap heat inside the tissue and increase the risk of infection.',
  },
  {
    id: 'q9',
    category: 'Burns & Lab',
    difficulty: 'Campus Pro',
    question: 'In a chemistry lab, a dry chemical powder spills onto a student\'s arm. What should you do before rinsing with water?',
    options: [
      'Brush off any loose dry powder gently first',
      'Cover it immediately with a tight bandage',
      'Apply ice directly to the powder',
      'Rub alcohol over the powder',
    ],
    correctIndex: 0,
    explanation:
      'Some dry chemicals react violently or generate heat when mixed with water. Gently brushing off excess dry powder first reduces reaction risk, then flush thoroughly.',
  },
  {
    id: 'q10',
    category: 'Sports & Fractures',
    difficulty: 'Beginner',
    question: 'What does the "RICE" method stand for in mild sports sprains?',
    options: [
      'Run, Ice, Compress, Exercise',
      'Rest, Ice, Compression, Elevation',
      'Rest, Ibuprofen, Cold, Energy',
      'Relax, Immobilize, Cool, Exit',
    ],
    correctIndex: 1,
    explanation:
      'Rest, Ice (wrapped in cloth), gentle Compression, and Elevation help limit swelling and pain in mild sprains.',
  },
  {
    id: 'q11',
    category: 'Sports & Fractures',
    difficulty: 'Intermediate',
    question: 'A basketball player\'s forearm looks visibly bent after a fall. What should you do?',
    options: [
      'Gently pull the arm straight so it heals properly',
      'Have them do wrist rotations to test mobility',
      'Immobilize the arm in the position found using padding/splint and seek medical care',
      'Massage the swollen area to reduce pain',
    ],
    correctIndex: 2,
    explanation:
      'Never attempt to realign a suspected fracture. Support it in the position found to prevent nerve or vessel damage.',
  },
  {
    id: 'q12',
    category: 'Heat & Fainting',
    difficulty: 'Beginner',
    question: 'A student feels dizzy and faint during morning assembly. What is the best immediate action?',
    options: [
      'Keep them standing and tell them to take deep breaths',
      'Help them lie flat (or sit with head between knees) and elevate their legs if safe',
      'Splash cold water on their face while holding them upright',
      'Give them an energy drink immediately',
    ],
    correctIndex: 1,
    explanation:
      'Lying flat and elevating the legs helps gravity return blood flow to the brain and prevents dangerous fall injuries.',
  },
  {
    id: 'q13',
    category: 'Heat & Fainting',
    difficulty: 'Intermediate',
    question: 'Which symptom warns that heat exhaustion on the sports field may have progressed to life-threatening heatstroke?',
    options: [
      'Mild thirst',
      'Sweating on the forehead',
      'Confusion, slurred speech, or loss of consciousness',
      'Tiredness after running',
    ],
    correctIndex: 2,
    explanation:
      'Central nervous system changes like confusion, disorientation, or slurred speech indicate heatstroke—a medical emergency requiring immediate 112/911 activation and rapid cooling.',
  },
  {
    id: 'q14',
    category: 'CPR & Breathing',
    difficulty: 'Campus Pro',
    question: 'When using an AED on a collapsed person, what should everyone do when the AED announces "Analyzing heart rhythm"?',
    options: [
      'Continue chest compressions',
      'Hold the person\'s hands for comfort',
      'Stand clear and do not touch the person',
      'Turn off the AED',
    ],
    correctIndex: 2,
    explanation:
      'Movement or touching the person interferes with the AED\'s rhythm analysis and can pose a shock hazard if a shock is advised.',
  },
  {
    id: 'q15',
    category: 'Burns & Lab',
    difficulty: 'Intermediate',
    question: 'How should you treat a small blister that forms after a minor burn?',
    options: [
      'Pop it with a clean needle so it dries faster',
      'Leave it intact and cover loosely with a sterile dressing',
      'Scrub it with soap until it opens',
      'Tape it down tightly with duct tape',
    ],
    correctIndex: 1,
    explanation:
      'Intact blisters form a natural sterile barrier against bacteria. Popping them increases infection risk.',
  },
];
