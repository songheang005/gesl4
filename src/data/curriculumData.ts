import { Exam, Question } from '../types';

export const CONNECTIVITY_1B_UNITS = [
  'Unit 6: Food, Drinks & Ordering Meals',
  'Unit 7: Places in Town & Directions',
  'Unit 8: Daily Routines & Present Continuous',
  'Unit 9: Past Events & Vacation Memories',
  'Unit 10: Future Plans, Weather & Travel'
];

export const FOUR_CORNERS_1B_UNITS = [
  'Unit 7: Personalities & Comparatives',
  'Unit 8: Shopping, Clothes & Prices',
  'Unit 9: Health, Symptoms & Advice',
  'Unit 10: Outdoor Activities & Past Experiences'
];

// Official PUC GESL 4 Midterm Outline Question Set
// Each exercise item = 1 mark (1 point), following official PUC mark distribution:
// SECTION I: LISTENING (10 marks) - 10 items
// SECTION II: VOCABULARY - A. Fill Blanks (10 marks), B. Context (5 marks), C. Matching (10 marks)
// SECTION III: GRAMMAR - A. Present Continuous (10 marks), B. Pronouns (10 marks), C. Past Simple (10 marks), D. Superlatives (10 marks)
// SECTION IV: READING COMPREHENSION (10 marks) - 10 items
// SECTION V: WRITING (15 marks) - 1 Task (15 marks)
export const GESL4_PUC_MIDTERM_QUESTIONS: Question[] = [
  // SECTION I: LISTENING (10 Marks - 10 Exercises x 1 Mark)
  {
    id: 'puc-list-1',
    category: 'listening',
    type: 'multiple-choice',
    sectionTitle: 'SECTION I: LISTENING (10 marks)',
    prompt: '1. What technology device is the woman looking to buy for her studies?',
    audioScript: `TEACHER AUDIO SCRIPT (Unit 7 Devices & Technology):
Agent: Good morning! How can I help you today?
Customer: Hi, I am looking for a digital device to record my university lectures.
Agent: We have portable wireless earbuds, a desktop computer, or a tablet.
Customer: The tablet sounds great because I can also upload my study notes to my website.
Agent: Excellent choice! It comes with a charger and power strip.`,
    options: ['A) A smart TV', 'B) A tablet', 'C) A food processor', 'D) A digital camera'],
    correctAnswer: 'B) A tablet',
    points: 1,
    explanation: 'The customer says: "The tablet sounds great because I can also upload my study notes..."',
    curriculumSource: 'Connectivity 1b',
    unitReference: 'Unit 7: Devices & Technology'
  },
  {
    id: 'puc-list-2',
    category: 'listening',
    type: 'multiple-choice',
    sectionTitle: 'SECTION I: LISTENING (10 marks)',
    prompt: '2. Why does the woman prefer the tablet over other devices?',
    options: ['A) To play video games', 'B) To upload study notes to her website', 'C) To watch movies', 'D) To print documents'],
    correctAnswer: 'B) To upload study notes to her website',
    points: 1,
    explanation: 'She mentions uploading study notes to her website.',
    curriculumSource: 'Connectivity 1b',
    unitReference: 'Unit 7: Devices'
  },
  {
    id: 'puc-list-3',
    category: 'listening',
    type: 'multiple-choice',
    sectionTitle: 'SECTION I: LISTENING (10 marks)',
    prompt: '3. What extra power accessory is included with the tablet?',
    options: ['A) A wireless earbuds', 'B) A charger and power strip', 'C) A hairdryer', 'D) A laptop bag'],
    correctAnswer: 'B) A charger and power strip',
    points: 1,
    explanation: 'Agent states: "It comes with a charger and power strip."',
    curriculumSource: 'Connectivity 1b',
    unitReference: 'Powering Electronics'
  },
  {
    id: 'puc-list-4',
    category: 'listening',
    type: 'multiple-choice',
    sectionTitle: 'SECTION I: LISTENING (10 marks)',
    prompt: '4. Where did the man go on his vacation last month?',
    audioScript: `Man: Last month, my family and I took a trip to Siem Reap to see Angkor Wat.
Woman: How was the journey?
Man: It was scenic and comfortable. We took a bus trip and stayed for three days.`,
    options: ['A) Kampot', 'B) Siem Reap', 'C) Bangkok', 'D) Sihanoukville'],
    correctAnswer: 'B) Siem Reap',
    points: 1,
    explanation: 'The man states he took a trip to Siem Reap last month.',
    curriculumSource: 'Connectivity 1b',
    unitReference: 'Vacations & Trips'
  },
  {
    id: 'puc-list-5',
    category: 'listening',
    type: 'multiple-choice',
    sectionTitle: 'SECTION I: LISTENING (10 marks)',
    prompt: '5. How did the family travel to Siem Reap?',
    options: ['A) By airplane', 'B) By train', 'C) By bus trip', 'D) By ship'],
    correctAnswer: 'C) By bus trip',
    points: 1,
    explanation: 'He says: "We took a bus trip..."',
    curriculumSource: 'Connectivity 1b',
    unitReference: 'Transportation'
  },
  {
    id: 'puc-list-6',
    category: 'listening',
    type: 'multiple-choice',
    sectionTitle: 'SECTION I: LISTENING (10 marks)',
    prompt: '6. How long did they stay in Siem Reap?',
    options: ['A) One day', 'B) Three days', 'C) Two weeks', 'D) One month'],
    correctAnswer: 'B) Three days',
    points: 1,
    explanation: 'He says: "...and stayed for three days."',
    curriculumSource: 'Connectivity 1b',
    unitReference: 'Past Time Expressions'
  },
  {
    id: 'puc-list-7',
    category: 'listening',
    type: 'multiple-choice',
    sectionTitle: 'SECTION I: LISTENING (10 marks)',
    prompt: '7. What ticket type did the passenger buy at the airport counter?',
    audioScript: `Agent: Good morning! May I see your passport?
Passenger: Sure. I want to buy a round-trip ticket to Bangkok, please.
Agent: Do you prefer a window seat or an aisle seat?
Passenger: An aisle seat, please.`,
    options: ['A) One-way ticket', 'B) Round-trip ticket', 'C) Bus ticket', 'D) Train ticket'],
    correctAnswer: 'B) Round-trip ticket',
    points: 1,
    explanation: 'The passenger asks for a round-trip ticket.',
    curriculumSource: 'Connectivity 1b',
    unitReference: 'Tickets and Seats'
  },
  {
    id: 'puc-list-8',
    category: 'listening',
    type: 'multiple-choice',
    sectionTitle: 'SECTION I: LISTENING (10 marks)',
    prompt: '8. Which seat choice did the passenger request?',
    options: ['A) Window seat', 'B) Aisle seat', 'C) Middle seat', 'D) Front seat'],
    correctAnswer: 'B) Aisle seat',
    points: 1,
    explanation: 'The passenger chooses "An aisle seat, please."',
    curriculumSource: 'Connectivity 1b',
    unitReference: 'Tickets and Seats'
  },
  {
    id: 'puc-list-9',
    category: 'listening',
    type: 'multiple-choice',
    sectionTitle: 'SECTION I: LISTENING (10 marks)',
    prompt: '9. What clothing item is the student looking for in the department store?',
    audioScript: `Clerk: Welcome to Fashion World! Are you looking for jeans or a jacket?
Student: I need a warm long-sleeve sweater for my evening class.
Clerk: We have crewneck and V-neck sweaters on sale today.`,
    options: ['A) Bathing suit', 'B) A long-sleeve sweater', 'C) Shorts', 'D) Sandals'],
    correctAnswer: 'B) A long-sleeve sweater',
    points: 1,
    explanation: 'Student says: "I need a warm long-sleeve sweater..."',
    curriculumSource: 'Four Corners 1b',
    unitReference: 'Clothes Shopping'
  },
  {
    id: 'puc-list-10',
    category: 'listening',
    type: 'multiple-choice',
    sectionTitle: 'SECTION I: LISTENING (10 marks)',
    prompt: '10. What style of sweater is on sale at the store?',
    options: ['A) Cardigan and hoodie', 'B) Crewneck and V-neck', 'C) Sweatpants', 'D) Tank top'],
    correctAnswer: 'B) Crewneck and V-neck',
    points: 1,
    explanation: 'Clerk states crewneck and V-neck sweaters are on sale.',
    curriculumSource: 'Four Corners 1b',
    unitReference: 'Clothing'
  },

  // SECTION II: VOCABULARY - A. Fill in the Blanks (10 Marks - 10 Items x 1 Mark)
  {
    id: 'puc-vocab-a1',
    category: 'vocabulary',
    type: 'fill-blank',
    sectionTitle: 'SECTION II: VOCABULARY - A. Fill in the Blanks (10 marks)',
    prompt: '1. Choose word from box [blonde | shopping spree | device | obsolete | intonation | upload | battery | charger | scenic | passenger]:\nShe was angry because she wanted __________________ hair, but it turned green.',
    options: ['blonde', 'obsolete', 'device', 'upload'],
    correctAnswer: 'blonde',
    points: 1,
    explanation: 'Outline example item 0.',
    curriculumSource: 'Connectivity 1b',
    unitReference: 'Midterm Outline Vocab'
  },
  {
    id: 'puc-vocab-a2',
    category: 'vocabulary',
    type: 'fill-blank',
    sectionTitle: 'SECTION II: VOCABULARY - A. Fill in the Blanks (10 marks)',
    prompt: '2. Choose word from box [blonde | shopping spree | device | obsolete | intonation | upload | battery | charger | scenic | passenger]:\nI must remember to __________________ that new video content onto my website.',
    options: ['upload', 'device', 'obsolete', 'intonation'],
    correctAnswer: 'upload',
    points: 1,
    explanation: 'Outline example item 1.',
    curriculumSource: 'Connectivity 1b',
    unitReference: 'Using Technology'
  },
  {
    id: 'puc-vocab-a3',
    category: 'vocabulary',
    type: 'fill-blank',
    sectionTitle: 'SECTION II: VOCABULARY - A. Fill in the Blanks (10 marks)',
    prompt: '3. Choose word from box [blonde | shopping spree | device | obsolete | intonation | upload | battery | charger | scenic | passenger]:\nOld cassette tapes are now __________________ because people stream music online.',
    options: ['obsolete', 'blonde', 'device', 'shopping spree'],
    correctAnswer: 'obsolete',
    points: 1,
    explanation: 'Obsolete means no longer used or produced.',
    curriculumSource: 'Connectivity 1b',
    unitReference: 'Devices & Electronics'
  },
  {
    id: 'puc-vocab-a4',
    category: 'vocabulary',
    type: 'fill-blank',
    sectionTitle: 'SECTION II: VOCABULARY - A. Fill in the Blanks (10 marks)',
    prompt: '4. Choose word from box [blonde | shopping spree | device | obsolete | intonation | upload | battery | charger | scenic | passenger]:\nMy smartphone is out of power; I need to find my phone __________________.',
    options: ['charger', 'device', 'battery', 'intonation'],
    correctAnswer: 'charger',
    points: 1,
    explanation: 'You plug in a charger when a phone is out of power.',
    curriculumSource: 'Connectivity 1b',
    unitReference: 'Powering Electronics'
  },
  {
    id: 'puc-vocab-a5',
    category: 'vocabulary',
    type: 'fill-blank',
    sectionTitle: 'SECTION II: VOCABULARY - A. Fill in the Blanks (10 marks)',
    prompt: '5. Choose word from box [blonde | shopping spree | device | obsolete | intonation | upload | battery | charger | scenic | passenger]:\nWhen speaking English, using proper pitch and __________________ helps convey emotion.',
    options: ['intonation', 'device', 'battery', 'shopping spree'],
    correctAnswer: 'intonation',
    points: 1,
    explanation: 'Intonation refers to the rise and fall of the voice pitch.',
    curriculumSource: 'Connectivity 1b',
    unitReference: 'Communication Skills'
  },
  {
    id: 'puc-vocab-a6',
    category: 'vocabulary',
    type: 'fill-blank',
    sectionTitle: 'SECTION II: VOCABULARY - A. Fill in the Blanks (10 marks)',
    prompt: '6. Choose word from box [blonde | shopping spree | device | obsolete | intonation | upload | battery | charger | scenic | passenger]:\nEvery __________________ on the airplane must show a boarding pass at the departure gate.',
    options: ['passenger', 'scenic', 'device', 'blonde'],
    correctAnswer: 'passenger',
    points: 1,
    explanation: 'A passenger is a person traveling in a vehicle.',
    curriculumSource: 'Connectivity 1b',
    unitReference: 'Airports & Travel'
  },
  {
    id: 'puc-vocab-a7',
    category: 'vocabulary',
    type: 'fill-blank',
    sectionTitle: 'SECTION II: VOCABULARY - A. Fill in the Blanks (10 marks)',
    prompt: '7. Choose word from box [blonde | shopping spree | device | obsolete | intonation | upload | battery | charger | scenic | passenger]:\nWe took a __________________ bus trip through the green mountains of Bokor.',
    options: ['scenic', 'obsolete', 'charger', 'intonation'],
    correctAnswer: 'scenic',
    points: 1,
    explanation: 'Scenic means providing beautiful natural views.',
    curriculumSource: 'Connectivity 1b',
    unitReference: 'Adjectives for Trips'
  },
  {
    id: 'puc-vocab-a8',
    category: 'vocabulary',
    type: 'fill-blank',
    sectionTitle: 'SECTION II: VOCABULARY - A. Fill in the Blanks (10 marks)',
    prompt: '8. Choose word from box [blonde | shopping spree | device | obsolete | intonation | upload | battery | charger | scenic | passenger]:\nA tablet is a portable digital __________________ used for taking notes and studying.',
    options: ['device', 'passenger', 'scenic', 'blonde'],
    correctAnswer: 'device',
    points: 1,
    explanation: 'A device is an electronic tool or machine.',
    curriculumSource: 'Connectivity 1b',
    unitReference: 'Devices'
  },
  {
    id: 'puc-vocab-a9',
    category: 'vocabulary',
    type: 'fill-blank',
    sectionTitle: 'SECTION II: VOCABULARY - A. Fill in the Blanks (10 marks)',
    prompt: '9. Choose word from box [blonde | shopping spree | device | obsolete | intonation | upload | battery | charger | scenic | passenger]:\nAfter saving money for six months, she went on a big __________________ at the mall.',
    options: ['shopping spree', 'device', 'battery', 'passenger'],
    correctAnswer: 'shopping spree',
    points: 1,
    explanation: 'A shopping spree is a short period spent buying many items.',
    curriculumSource: 'Four Corners 1b',
    unitReference: 'Clothes Shopping'
  },
  {
    id: 'puc-vocab-a10',
    category: 'vocabulary',
    type: 'fill-blank',
    sectionTitle: 'SECTION II: VOCABULARY - A. Fill in the Blanks (10 marks)',
    prompt: '10. Choose word from box [blonde | shopping spree | device | obsolete | intonation | upload | battery | charger | scenic | passenger]:\nMy laptop __________________ died because I forgot to plug in the charger.',
    options: ['battery', 'device', 'passenger', 'scenic'],
    correctAnswer: 'battery',
    points: 1,
    explanation: 'A battery stores electrical power in devices.',
    curriculumSource: 'Connectivity 1b',
    unitReference: 'Powering Electronics'
  },

  // SECTION II: VOCABULARY - B. Understanding from Context (5 Marks - 5 Items x 1 Mark)
  {
    id: 'puc-vocab-b1',
    category: 'vocabulary',
    type: 'multiple-choice',
    sectionTitle: 'SECTION II: VOCABULARY - B. Context (5 marks)',
    prompt: '1. Circle the correct word: Habits are activities that you ( often / hardly ever ) do in your daily routine.',
    options: ['often', 'hardly ever'],
    correctAnswer: 'often',
    points: 1,
    explanation: 'Habits are routine actions performed frequently/often.',
    curriculumSource: 'Connectivity 1b',
    unitReference: 'Understand from Context'
  },
  {
    id: 'puc-vocab-b2',
    category: 'vocabulary',
    type: 'multiple-choice',
    sectionTitle: 'SECTION II: VOCABULARY - B. Context (5 marks)',
    prompt: '2. Circle the correct word: If an offer is tempting to you, it is ( hard / easy ) to decline.',
    options: ['hard', 'easy'],
    correctAnswer: 'hard',
    points: 1,
    explanation: 'When an offer is tempting, saying no is hard/difficult.',
    curriculumSource: 'Connectivity 1b',
    unitReference: 'Understand from Context'
  },
  {
    id: 'puc-vocab-b3',
    category: 'vocabulary',
    type: 'multiple-choice',
    sectionTitle: 'SECTION II: VOCABULARY - B. Context (5 marks)',
    prompt: '3. Circle the correct word: Having a phone addiction means your screen time will ( increase / decrease ) greatly.',
    options: ['increase', 'decrease'],
    correctAnswer: 'increase',
    points: 1,
    explanation: 'Addiction leads to an increase in screen time usage.',
    curriculumSource: 'Connectivity 1b',
    unitReference: 'Understand from Context'
  },
  {
    id: 'puc-vocab-b4',
    category: 'vocabulary',
    type: 'multiple-choice',
    sectionTitle: 'SECTION II: VOCABULARY - B. Context (5 marks)',
    prompt: '4. Circle the correct word: If you suffer from a severe headache, it is a ( painful / relaxing ) feeling.',
    options: ['painful', 'relaxing'],
    correctAnswer: 'painful',
    points: 1,
    explanation: 'A headache causes discomfort and pain.',
    curriculumSource: 'Connectivity 1b',
    unitReference: 'Health Symptoms'
  },
  {
    id: 'puc-vocab-b5',
    category: 'vocabulary',
    type: 'multiple-choice',
    sectionTitle: 'SECTION II: VOCABULARY - B. Context (5 marks)',
    prompt: '5. Circle the correct expression: "Oh no, I lost my keys!" "Don\'t worry, it\'s ( not the end of the world / how awful )."',
    options: ['not the end of the world', 'how awful'],
    correctAnswer: 'not the end of the world',
    points: 1,
    explanation: '"Not the end of the world" means it is not a complete disaster.',
    curriculumSource: 'Connectivity 1b',
    unitReference: 'Context Expressions'
  },

  // SECTION II: VOCABULARY - C. Matching (10 Marks - 1 Matching Set = 10 Marks)
  {
    id: 'puc-vocab-c1',
    category: 'vocabulary',
    type: 'matching',
    sectionTitle: 'SECTION II: VOCABULARY - C. Matching (10 marks)',
    prompt: 'Match each vocabulary word (1-10) with its correct definition (a-j):',
    matchingPairs: [
      { id: 'm1', left: '1. best-seller', right: 'a. very popular and lots of people are buying it' },
      { id: 'm2', left: '2. round-trip ticket', right: 'b. a ticket to travel to a place and back again' },
      { id: 'm3', left: '3. sore throat', right: 'c. pain inside the neck when swallowing' },
      { id: 'm4', left: '4. power strip', right: 'd. a block of electrical sockets for multiple plugs' },
      { id: 'm5', left: '5. wireless earbuds', right: 'e. small in-ear speakers without connecting cords' },
      { id: 'm6', left: '6. boarding pass', right: 'f. a document giving permission to enter an aircraft' },
      { id: 'm7', left: '7. department store', right: 'g. a large retail store selling clothing and goods' },
      { id: 'm8', left: '8. snorkeling', right: 'h. swimming underwater with a diving mask and tube' },
      { id: 'm9', left: '9. obsolete', right: 'i. no longer produced or used; out of date' },
      { id: 'm10', left: '10. prescription', right: 'j. written note from a doctor for medicine' }
    ],
    correctAnswer: [
      '1. best-seller:a. very popular and lots of people are buying it',
      '2. round-trip ticket:b. a ticket to travel to a place and back again',
      '3. sore throat:c. pain inside the neck when swallowing',
      '4. power strip:d. a block of electrical sockets for multiple plugs',
      '5. wireless earbuds:e. small in-ear speakers without connecting cords',
      '6. boarding pass:f. a document giving permission to enter an aircraft',
      '7. department store:g. a large retail store selling clothing and goods',
      '8. snorkeling:h. swimming underwater with a diving mask and tube',
      '9. obsolete:i. no longer produced or used; out of date',
      '10. prescription:j. written note from a doctor for medicine'
    ],
    points: 10,
    explanation: '1 mark per correct match pair (10 points total).',
    curriculumSource: 'Connectivity 1b',
    unitReference: 'Midterm Vocabulary Master List'
  },

  // SECTION III: GRAMMAR - A. Present Continuous Tense (10 Marks - 10 Exercises x 1 Mark)
  {
    id: 'puc-gram-a1',
    category: 'grammar',
    type: 'fill-blank',
    sectionTitle: 'SECTION III: GRAMMAR - A. Present Continuous (10 marks)',
    prompt: '1. My dad __________________ (clean) the backyard right now.',
    options: ['is cleaning', 'cleans', 'cleaned'],
    correctAnswer: 'is cleaning',
    points: 1,
    explanation: 'My dad + is cleaning (present continuous).',
    curriculumSource: 'Connectivity 1b',
    unitReference: 'Grammar Unit 8'
  },
  {
    id: 'puc-gram-a2',
    category: 'grammar',
    type: 'fill-blank',
    sectionTitle: 'SECTION III: GRAMMAR - A. Present Continuous (10 marks)',
    prompt: '2. Look! The students __________________ (upload) their homework files to the online portal.',
    options: ['are uploading', 'is uploading', 'uploaded'],
    correctAnswer: 'are uploading',
    points: 1,
    explanation: 'The students + are uploading.',
    curriculumSource: 'Connectivity 1b',
    unitReference: 'Grammar Unit 8'
  },
  {
    id: 'puc-gram-a3',
    category: 'grammar',
    type: 'fill-blank',
    sectionTitle: 'SECTION III: GRAMMAR - A. Present Continuous (10 marks)',
    prompt: '3. She __________________ (charge) her smartphone battery at the power strip.',
    options: ['is charging', 'charges', 'are charging'],
    correctAnswer: 'is charging',
    points: 1,
    explanation: 'She + is charging.',
    curriculumSource: 'Connectivity 1b',
    unitReference: 'Grammar Unit 8'
  },
  {
    id: 'puc-gram-a4',
    category: 'grammar',
    type: 'fill-blank',
    sectionTitle: 'SECTION III: GRAMMAR - A. Present Continuous (10 marks)',
    prompt: '4. Why __________________ (you / wear) a thick coat in this hot room?',
    options: ['are you wearing', 'you are wearing', 'do you wear'],
    correctAnswer: 'are you wearing',
    points: 1,
    explanation: 'Question format: Why + are + you + wearing.',
    curriculumSource: 'Connectivity 1b',
    unitReference: 'Grammar Unit 8'
  },
  {
    id: 'puc-gram-a5',
    category: 'grammar',
    type: 'fill-blank',
    sectionTitle: 'SECTION III: GRAMMAR - A. Present Continuous (10 marks)',
    prompt: '5. They __________________ (not / watch) TV; they are studying for the exam.',
    options: ['are not watching', 'is not watching', 'do not watch'],
    correctAnswer: 'are not watching',
    points: 1,
    explanation: 'They + are not watching.',
    curriculumSource: 'Connectivity 1b',
    unitReference: 'Grammar Unit 8'
  },
  {
    id: 'puc-gram-a6',
    category: 'grammar',
    type: 'fill-blank',
    sectionTitle: 'SECTION III: GRAMMAR - A. Present Continuous (10 marks)',
    prompt: '6. The teacher __________________ (explain) the grammar rules on the whiteboard.',
    options: ['is explaining', 'are explaining', 'explains'],
    correctAnswer: 'is explaining',
    points: 1,
    explanation: 'The teacher + is explaining.',
    curriculumSource: 'Connectivity 1b',
    unitReference: 'Grammar Unit 8'
  },
  {
    id: 'puc-gram-a7',
    category: 'grammar',
    type: 'fill-blank',
    sectionTitle: 'SECTION III: GRAMMAR - A. Present Continuous (10 marks)',
    prompt: '7. Listen! Someone __________________ (knock) on the classroom door.',
    options: ['is knocking', 'knocks', 'are knocking'],
    correctAnswer: 'is knocking',
    points: 1,
    explanation: 'Someone + is knocking.',
    curriculumSource: 'Connectivity 1b',
    unitReference: 'Grammar Unit 8'
  },
  {
    id: 'puc-gram-a8',
    category: 'grammar',
    type: 'fill-blank',
    sectionTitle: 'SECTION III: GRAMMAR - A. Present Continuous (10 marks)',
    prompt: '8. We __________________ (prepare) our suitcases for the vacation to Kampot tomorrow.',
    options: ['are preparing', 'is preparing', 'prepared'],
    correctAnswer: 'are preparing',
    points: 1,
    explanation: 'We + are preparing.',
    curriculumSource: 'Connectivity 1b',
    unitReference: 'Grammar Unit 8'
  },
  {
    id: 'puc-gram-a9',
    category: 'grammar',
    type: 'fill-blank',
    sectionTitle: 'SECTION III: GRAMMAR - A. Present Continuous (10 marks)',
    prompt: '9. What __________________ (he / do) in the computer lab right now?',
    options: ['is he doing', 'he is doing', 'does he do'],
    correctAnswer: 'is he doing',
    points: 1,
    explanation: 'Question format: What + is + he + doing.',
    curriculumSource: 'Connectivity 1b',
    unitReference: 'Grammar Unit 8'
  },
  {
    id: 'puc-gram-a10',
    category: 'grammar',
    type: 'fill-blank',
    sectionTitle: 'SECTION III: GRAMMAR - A. Present Continuous (10 marks)',
    prompt: '10. The children __________________ (play) fun games on their tablets in the living room.',
    options: ['are playing', 'is playing', 'played'],
    correctAnswer: 'are playing',
    points: 1,
    explanation: 'The children + are playing.',
    curriculumSource: 'Connectivity 1b',
    unitReference: 'Grammar Unit 8'
  },

  // SECTION III: GRAMMAR - B. Subject and Object Pronouns (10 Marks - 10 Items x 1 Mark)
  {
    id: 'puc-gram-b1',
    category: 'grammar',
    type: 'multiple-choice',
    sectionTitle: 'SECTION III: GRAMMAR - B. Pronouns (10 marks)',
    prompt: '1. Circle the correct pronoun: When will ( him / her / me / you ) be ready to go to class?',
    options: ['him', 'her', 'me', 'you'],
    correctAnswer: 'you',
    points: 1,
    explanation: 'Subject pronoun required: "you".',
    curriculumSource: 'Connectivity 1b',
    unitReference: 'Pronouns'
  },
  {
    id: 'puc-gram-b2',
    category: 'grammar',
    type: 'multiple-choice',
    sectionTitle: 'SECTION III: GRAMMAR - B. Pronouns (10 marks)',
    prompt: '2. Circle the correct pronoun: Boren lost his charger, so I lent my spare one to ( he / him / his / himself ).',
    options: ['he', 'him', 'his', 'himself'],
    correctAnswer: 'him',
    points: 1,
    explanation: 'Object pronoun after preposition "to": "him".',
    curriculumSource: 'Connectivity 1b',
    unitReference: 'Pronouns'
  },
  {
    id: 'puc-gram-b3',
    category: 'grammar',
    type: 'multiple-choice',
    sectionTitle: 'SECTION III: GRAMMAR - B. Pronouns (10 marks)',
    prompt: '3. Circle the correct pronoun: Sophal and ( I / me / my / mine ) visited the national museum yesterday.',
    options: ['I', 'me', 'my', 'mine'],
    correctAnswer: 'I',
    points: 1,
    explanation: 'Subject position before verb "visited": "I".',
    curriculumSource: 'Connectivity 1b',
    unitReference: 'Pronouns'
  },
  {
    id: 'puc-gram-b4',
    category: 'grammar',
    type: 'multiple-choice',
    sectionTitle: 'SECTION III: GRAMMAR - B. Pronouns (10 marks)',
    prompt: '4. Circle the correct pronoun: The teacher asked ( we / us / our / ours ) to turn off our smartphones.',
    options: ['we', 'us', 'our', 'ours'],
    correctAnswer: 'us',
    points: 1,
    explanation: 'Object pronoun after verb "asked": "us".',
    curriculumSource: 'Connectivity 1b',
    unitReference: 'Pronouns'
  },
  {
    id: 'puc-gram-b5',
    category: 'grammar',
    type: 'multiple-choice',
    sectionTitle: 'SECTION III: GRAMMAR - B. Pronouns (10 marks)',
    prompt: '5. Circle the correct pronoun: Where did you buy those shoes? ( They / Them / Their / Theirs ) look very stylish.',
    options: ['They', 'Them', 'Their', 'Theirs'],
    correctAnswer: 'They',
    points: 1,
    explanation: 'Subject pronoun for shoes: "They".',
    curriculumSource: 'Connectivity 1b',
    unitReference: 'Pronouns'
  },
  {
    id: 'puc-gram-b6',
    category: 'grammar',
    type: 'multiple-choice',
    sectionTitle: 'SECTION III: GRAMMAR - B. Pronouns (10 marks)',
    prompt: '6. Circle the correct pronoun: Please call ( she / her / hers / herself ) when the flight lands at the airport.',
    options: ['she', 'her', 'hers', 'herself'],
    correctAnswer: 'her',
    points: 1,
    explanation: 'Object pronoun after verb "call": "her".',
    curriculumSource: 'Connectivity 1b',
    unitReference: 'Pronouns'
  },
  {
    id: 'puc-gram-b7',
    category: 'grammar',
    type: 'multiple-choice',
    sectionTitle: 'SECTION III: GRAMMAR - B. Pronouns (10 marks)',
    prompt: '7. Circle the correct pronoun: Is this tablet yours, or does it belong to ( they / them / their )?',
    options: ['they', 'them', 'their'],
    correctAnswer: 'them',
    points: 1,
    explanation: 'Object pronoun after preposition "to": "them".',
    curriculumSource: 'Connectivity 1b',
    unitReference: 'Pronouns'
  },
  {
    id: 'puc-gram-b8',
    category: 'grammar',
    type: 'multiple-choice',
    sectionTitle: 'SECTION III: GRAMMAR - B. Pronouns (10 marks)',
    prompt: '8. Circle the correct pronoun: ( We / Us / Our ) are going to take a bus trip to Sihanoukville.',
    options: ['We', 'Us', 'Our'],
    correctAnswer: 'We',
    points: 1,
    explanation: 'Subject pronoun before "are going": "We".',
    curriculumSource: 'Connectivity 1b',
    unitReference: 'Pronouns'
  },
  {
    id: 'puc-gram-b9',
    category: 'grammar',
    type: 'multiple-choice',
    sectionTitle: 'SECTION III: GRAMMAR - B. Pronouns (10 marks)',
    prompt: '9. Circle the correct pronoun: The tour guide gave ( I / me / my ) a map of the city.',
    options: ['I', 'me', 'my'],
    correctAnswer: 'me',
    points: 1,
    explanation: 'Object pronoun after "gave": "me".',
    curriculumSource: 'Connectivity 1b',
    unitReference: 'Pronouns'
  },
  {
    id: 'puc-gram-b10',
    category: 'grammar',
    type: 'multiple-choice',
    sectionTitle: 'SECTION III: GRAMMAR - B. Pronouns (10 marks)',
    prompt: '10. Circle the correct pronoun: Dara is friendly; everybody in class likes ( he / him / his ).',
    options: ['he', 'him', 'his'],
    correctAnswer: 'him',
    points: 1,
    explanation: 'Object pronoun after verb "likes": "him".',
    curriculumSource: 'Connectivity 1b',
    unitReference: 'Pronouns'
  },

  // SECTION III: GRAMMAR - C. Past Simple Tense (10 Marks - 10 Items x 1 Mark)
  {
    id: 'puc-gram-c1',
    category: 'grammar',
    type: 'fill-blank',
    sectionTitle: 'SECTION III: GRAMMAR - C. Past Simple Tense (10 marks)',
    prompt: '1. It __________________ (be) very hot in this room yesterday.',
    options: ['was', 'were', 'is'],
    correctAnswer: 'was',
    points: 1,
    explanation: 'Past simple of be for "It": "was".',
    curriculumSource: 'Connectivity 1b',
    unitReference: 'Simple Past'
  },
  {
    id: 'puc-gram-c2',
    category: 'grammar',
    type: 'fill-blank',
    sectionTitle: 'SECTION III: GRAMMAR - C. Past Simple Tense (10 marks)',
    prompt: '2. Where _______________________ (you / have) breakfast this morning?',
    options: ['did you have', 'you had', 'have you had'],
    correctAnswer: 'did you have',
    points: 1,
    explanation: 'Where + did + you + have.',
    curriculumSource: 'Connectivity 1b',
    unitReference: 'Simple Past'
  },
  {
    id: 'puc-gram-c3',
    category: 'grammar',
    type: 'fill-blank',
    sectionTitle: 'SECTION III: GRAMMAR - C. Past Simple Tense (10 marks)',
    prompt: '3. Last weekend, my family __________________ (go) on a tour to Bokor Mountain.',
    options: ['went', 'go', 'gone'],
    correctAnswer: 'went',
    points: 1,
    explanation: 'Past tense of go is "went".',
    curriculumSource: 'Connectivity 1b',
    unitReference: 'Simple Past'
  },
  {
    id: 'puc-gram-c4',
    category: 'grammar',
    type: 'fill-blank',
    sectionTitle: 'SECTION III: GRAMMAR - C. Past Simple Tense (10 marks)',
    prompt: '4. She __________________ (buy) a new pair of running shoes at the department store.',
    options: ['bought', 'buyed', 'buys'],
    correctAnswer: 'bought',
    points: 1,
    explanation: 'Past tense of buy is "bought".',
    curriculumSource: 'Connectivity 1b',
    unitReference: 'Simple Past'
  },
  {
    id: 'puc-gram-c5',
    category: 'grammar',
    type: 'fill-blank',
    sectionTitle: 'SECTION III: GRAMMAR - C. Past Simple Tense (10 marks)',
    prompt: '5. What time __________________ (the flight / land) at the airport yesterday?',
    options: ['did the flight land', 'the flight landed', 'was the flight landing'],
    correctAnswer: 'did the flight land',
    points: 1,
    explanation: 'What time + did + the flight + land.',
    curriculumSource: 'Connectivity 1b',
    unitReference: 'Simple Past'
  },
  {
    id: 'puc-gram-c6',
    category: 'grammar',
    type: 'fill-blank',
    sectionTitle: 'SECTION III: GRAMMAR - C. Past Simple Tense (10 marks)',
    prompt: '6. They __________________ (not / enjoy) the bumpy road during the bus trip.',
    options: ['did not enjoy', 'were not enjoy', 'not enjoyed'],
    correctAnswer: 'did not enjoy',
    points: 1,
    explanation: 'Negative past simple: did not enjoy.',
    curriculumSource: 'Connectivity 1b',
    unitReference: 'Simple Past'
  },
  {
    id: 'puc-gram-c7',
    category: 'grammar',
    type: 'fill-blank',
    sectionTitle: 'SECTION III: GRAMMAR - C. Past Simple Tense (10 marks)',
    prompt: '7. I __________________ (see) a famous painting in the art museum three days ago.',
    options: ['saw', 'seed', 'seen'],
    correctAnswer: 'saw',
    points: 1,
    explanation: 'Past tense of see is "saw".',
    curriculumSource: 'Connectivity 1b',
    unitReference: 'Simple Past'
  },
  {
    id: 'puc-gram-c8',
    category: 'grammar',
    type: 'fill-blank',
    sectionTitle: 'SECTION III: GRAMMAR - C. Past Simple Tense (10 marks)',
    prompt: '8. He __________________ (take) many pictures during his vacation in Lisbon.',
    options: ['took', 'taked', 'taken'],
    correctAnswer: 'took',
    points: 1,
    explanation: 'Past tense of take is "took".',
    curriculumSource: 'Connectivity 1b',
    unitReference: 'Simple Past'
  },
  {
    id: 'puc-gram-c9',
    category: 'grammar',
    type: 'fill-blank',
    sectionTitle: 'SECTION III: GRAMMAR - C. Past Simple Tense (10 marks)',
    prompt: '9. __________________ (you / finish) your homework before going out last night?',
    options: ['Did you finish', 'You finished', 'Were you finish'],
    correctAnswer: 'Did you finish',
    points: 1,
    explanation: 'Did + subject + base verb: Did you finish.',
    curriculumSource: 'Connectivity 1b',
    unitReference: 'Simple Past'
  },
  {
    id: 'puc-gram-c10',
    category: 'grammar',
    type: 'fill-blank',
    sectionTitle: 'SECTION III: GRAMMAR - C. Past Simple Tense (10 marks)',
    prompt: '10. The teacher __________________ (give) us a short quiz on unit vocabulary.',
    options: ['gave', 'gived', 'given'],
    correctAnswer: 'gave',
    points: 1,
    explanation: 'Past tense of give is "gave".',
    curriculumSource: 'Connectivity 1b',
    unitReference: 'Simple Past'
  },

  // SECTION III: GRAMMAR - D. Superlatives & Too/Enough (10 Marks - 10 Items x 1 Mark)
  {
    id: 'puc-gram-d1',
    category: 'grammar',
    type: 'fill-blank',
    sectionTitle: 'SECTION III: GRAMMAR - D. Superlatives & Too/Enough (10 marks)',
    prompt: '1. French is difficult, but Chinese is ___________________ (difficult) language for me.',
    options: ['the most difficult', 'more difficult', 'most difficult'],
    correctAnswer: 'the most difficult',
    points: 1,
    explanation: 'Superlative form: the most difficult.',
    curriculumSource: 'Four Corners 1b',
    unitReference: 'Superlatives'
  },
  {
    id: 'puc-gram-d2',
    category: 'grammar',
    type: 'multiple-choice',
    sectionTitle: 'SECTION III: GRAMMAR - D. Superlatives & Too/Enough (10 marks)',
    prompt: '2. The coffee is ( too hot / hot enough ) to drink right now; wait a few minutes.',
    options: ['too hot', 'hot enough'],
    correctAnswer: 'too hot',
    points: 1,
    explanation: 'Excessive heat: too hot.',
    curriculumSource: 'Four Corners 1b',
    unitReference: 'Too / Enough'
  },
  {
    id: 'puc-gram-d3',
    category: 'grammar',
    type: 'fill-blank',
    sectionTitle: 'SECTION III: GRAMMAR - D. Superlatives & Too/Enough (10 marks)',
    prompt: '3. Mount Everest is ___________________ (high) mountain in the world.',
    options: ['the highest', 'higher', 'most high'],
    correctAnswer: 'the highest',
    points: 1,
    explanation: 'Superlative of high: the highest.',
    curriculumSource: 'Four Corners 1b',
    unitReference: 'Superlatives'
  },
  {
    id: 'puc-gram-d4',
    category: 'grammar',
    type: 'multiple-choice',
    sectionTitle: 'SECTION III: GRAMMAR - D. Superlatives & Too/Enough (10 marks)',
    prompt: '4. He isn\'t ( tall enough / enough tall ) to reach the top book shelf.',
    options: ['tall enough', 'enough tall'],
    correctAnswer: 'tall enough',
    points: 1,
    explanation: 'Adjective + enough: tall enough.',
    curriculumSource: 'Four Corners 1b',
    unitReference: 'Too / Enough'
  },
  {
    id: 'puc-gram-d5',
    category: 'grammar',
    type: 'fill-blank',
    sectionTitle: 'SECTION III: GRAMMAR - D. Superlatives & Too/Enough (10 marks)',
    prompt: '5. Angkor Wat is ___________________ (famous) historical temple in Cambodia.',
    options: ['the most famous', 'more famous', 'famousest'],
    correctAnswer: 'the most famous',
    points: 1,
    explanation: 'Superlative of famous: the most famous.',
    curriculumSource: 'Four Corners 1b',
    unitReference: 'Superlatives'
  },
  {
    id: 'puc-gram-d6',
    category: 'grammar',
    type: 'multiple-choice',
    sectionTitle: 'SECTION III: GRAMMAR - D. Superlatives & Too/Enough (10 marks)',
    prompt: '6. I don\'t have ( enough time / time enough ) to visit the open-air market today.',
    options: ['enough time', 'time enough'],
    correctAnswer: 'enough time',
    points: 1,
    explanation: 'Enough + noun: enough time.',
    curriculumSource: 'Four Corners 1b',
    unitReference: 'Too / Enough'
  },
  {
    id: 'puc-gram-d7',
    category: 'grammar',
    type: 'fill-blank',
    sectionTitle: 'SECTION III: GRAMMAR - D. Superlatives & Too/Enough (10 marks)',
    prompt: '7. Dara is ___________________ (good) student in our English class.',
    options: ['the best', 'the goodest', 'better'],
    correctAnswer: 'the best',
    points: 1,
    explanation: 'Superlative of good: the best.',
    curriculumSource: 'Four Corners 1b',
    unitReference: 'Superlatives'
  },
  {
    id: 'puc-gram-d8',
    category: 'grammar',
    type: 'multiple-choice',
    sectionTitle: 'SECTION III: GRAMMAR - D. Superlatives & Too/Enough (10 marks)',
    prompt: '8. These shoes are ( too small / small enough ) for me; my toes hurt.',
    options: ['too small', 'small enough'],
    correctAnswer: 'too small',
    points: 1,
    explanation: 'Negative outcome: too small.',
    curriculumSource: 'Four Corners 1b',
    unitReference: 'Too / Enough'
  },
  {
    id: 'puc-gram-d9',
    category: 'grammar',
    type: 'fill-blank',
    sectionTitle: 'SECTION III: GRAMMAR - D. Superlatives & Too/Enough (10 marks)',
    prompt: '9. Yesterday was ___________________ (cold) day of the month.',
    options: ['the coldest', 'colder', 'most cold'],
    correctAnswer: 'the coldest',
    points: 1,
    explanation: 'Superlative of cold: the coldest.',
    curriculumSource: 'Four Corners 1b',
    unitReference: 'Superlatives'
  },
  {
    id: 'puc-gram-d10',
    category: 'grammar',
    type: 'multiple-choice',
    sectionTitle: 'SECTION III: GRAMMAR - D. Superlatives & Too/Enough (10 marks)',
    prompt: '10. Is this dress ( cheap enough / enough cheap ) for you to buy?',
    options: ['cheap enough', 'enough cheap'],
    correctAnswer: 'cheap enough',
    points: 1,
    explanation: 'Adjective + enough: cheap enough.',
    curriculumSource: 'Four Corners 1b',
    unitReference: 'Too / Enough'
  },

  // SECTION IV: READING COMPREHENSION (10 Marks - 10 Items x 1 Mark)
  {
    id: 'puc-read-1',
    category: 'reading',
    type: 'multiple-choice',
    sectionTitle: 'SECTION IV: READING COMPREHENSION (10 marks)',
    prompt: '1. Where did Lizzie and her husband go for their vacation two years ago?',
    contextText: `TRAVEL SUGGESTIONS FROM READERS:

Lizzie M.: My husband and I went to Lisbon in Portugal two years ago, and it was one of the best vacations we've ever had. Lisbon is a very old city, and there are so many beautiful gardens, palaces, fountains, and squares. We took a bus tour of the city, and we took hundreds of pictures. We tried the seafood restaurants – they were great! We bought food and beautiful souvenirs at the open-air market, too. And the weather was fantastic!

Martin B.: You should go to Thailand. It's the greenest country I've ever visited. My wife and I stayed in the city of Bangkok for a few days, and then we left and traveled to many places by bus. We met a lot of people and made a lot of friends! The food was great. We tried many traditional dishes and loved them all! We went in January, and the weather was warm and sunny! We had a wonderful time!`,
    options: ['A) Bangkok in Thailand', 'B) Lisbon in Portugal', 'C) Antalya in Turkey', 'D) Buenos Aires'],
    correctAnswer: 'B) Lisbon in Portugal',
    points: 1,
    explanation: 'Lizzie says: "My husband and I went to Lisbon in Portugal two years ago..."',
    curriculumSource: 'Connectivity 1b',
    unitReference: 'Reading Comprehension'
  },
  {
    id: 'puc-read-2',
    category: 'reading',
    type: 'multiple-choice',
    sectionTitle: 'SECTION IV: READING COMPREHENSION (10 marks)',
    prompt: '2. What kind of tour did Lizzie take to explore the city?',
    options: ['A) A boat tour', 'B) A bus tour', 'C) A helicopter tour', 'D) A walking tour'],
    correctAnswer: 'B) A bus tour',
    points: 1,
    explanation: 'Lizzie states: "We took a bus tour of the city..."',
    curriculumSource: 'Connectivity 1b',
    unitReference: 'Reading Comprehension'
  },
  {
    id: 'puc-read-3',
    category: 'reading',
    type: 'multiple-choice',
    sectionTitle: 'SECTION IV: READING COMPREHENSION (10 marks)',
    prompt: '3. Where did Lizzie buy souvenirs and food?',
    options: ['A) At a supermarket', 'B) At an open-air market', 'C) At the hotel shop', 'D) At the airport lounge'],
    correctAnswer: 'B) At an open-air market',
    points: 1,
    explanation: 'Lizzie mentions buying food and souvenirs at the open-air market.',
    curriculumSource: 'Connectivity 1b',
    unitReference: 'Reading Comprehension'
  },
  {
    id: 'puc-read-4',
    category: 'reading',
    type: 'multiple-choice',
    sectionTitle: 'SECTION IV: READING COMPREHENSION (10 marks)',
    prompt: '4. How was the weather during Lizzie\'s trip in Lisbon?',
    options: ['A) Rainy and cold', 'B) Fantastic', 'C) Bumpy and stormy', 'D) Too hot'],
    correctAnswer: 'B) Fantastic',
    points: 1,
    explanation: 'Lizzie ends her paragraph with: "And the weather was fantastic!"',
    curriculumSource: 'Connectivity 1b',
    unitReference: 'Reading Comprehension'
  },
  {
    id: 'puc-read-5',
    category: 'reading',
    type: 'multiple-choice',
    sectionTitle: 'SECTION IV: READING COMPREHENSION (10 marks)',
    prompt: '5. Which country does Martin describe as the greenest country he has ever visited?',
    options: ['A) Portugal', 'B) Thailand', 'C) France', 'D) Cambodia'],
    correctAnswer: 'B) Thailand',
    points: 1,
    explanation: 'Martin states: "You should go to Thailand. It\'s the greenest country I\'ve ever visited."',
    curriculumSource: 'Four Corners 1b',
    unitReference: 'Reading Comprehension'
  },
  {
    id: 'puc-read-6',
    category: 'reading',
    type: 'multiple-choice',
    sectionTitle: 'SECTION IV: READING COMPREHENSION (10 marks)',
    prompt: '6. How did Martin and his wife travel around after staying in Bangkok?',
    options: ['A) By train', 'B) By bus', 'C) By airplane', 'D) By ferry'],
    correctAnswer: 'B) By bus',
    points: 1,
    explanation: 'Martin says: "...and then we left and traveled to many places by bus."',
    curriculumSource: 'Four Corners 1b',
    unitReference: 'Reading Comprehension'
  },
  {
    id: 'puc-read-7',
    category: 'reading',
    type: 'multiple-choice',
    sectionTitle: 'SECTION IV: READING COMPREHENSION (10 marks)',
    prompt: '7. In which month did Martin visit Thailand?',
    options: ['A) In June', 'B) In January', 'C) In December', 'D) In March'],
    correctAnswer: 'B) In January',
    points: 1,
    explanation: 'Martin states: "We went in January, and the weather was warm and sunny!"',
    curriculumSource: 'Four Corners 1b',
    unitReference: 'Reading Comprehension'
  },
  {
    id: 'puc-read-8',
    category: 'reading',
    type: 'multiple-choice',
    sectionTitle: 'SECTION IV: READING COMPREHENSION (10 marks)',
    prompt: '8. What did Martin think of the traditional dishes in Thailand?',
    options: ['A) He disliked them', 'B) He loved them all', 'C) They were too spicy', 'D) He didn\'t try any'],
    correctAnswer: 'B) He loved them all',
    points: 1,
    explanation: 'Martin says: "We tried many traditional dishes and loved them all!"',
    curriculumSource: 'Four Corners 1b',
    unitReference: 'Reading Comprehension'
  },
  {
    id: 'puc-read-9',
    category: 'reading',
    type: 'fill-blank',
    sectionTitle: 'SECTION IV: READING COMPREHENSION (10 marks)',
    prompt: '9. Complete sentence answer: What city in Portugal did Lizzie visit?\nAnswer:',
    options: ['Lisbon', 'Bangkok', 'Saumur'],
    correctAnswer: 'Lisbon',
    points: 1,
    explanation: 'Lizzie visited Lisbon in Portugal.',
    curriculumSource: 'Connectivity 1b',
    unitReference: 'Reading Comprehension'
  },
  {
    id: 'puc-read-10',
    category: 'reading',
    type: 'fill-blank',
    sectionTitle: 'SECTION IV: READING COMPREHENSION (10 marks)',
    prompt: '10. Complete sentence answer: What city did Martin stay in for a few days before traveling by bus?\nAnswer:',
    options: ['Bangkok', 'Lisbon', 'Saumur'],
    correctAnswer: 'Bangkok',
    points: 1,
    explanation: 'Martin stayed in Bangkok for a few days.',
    curriculumSource: 'Four Corners 1b',
    unitReference: 'Reading Comprehension'
  },

  // SECTION V: WRITING (15 Marks - 1 Essay Task x 15 Marks)
  {
    id: 'puc-write-1',
    category: 'writing',
    type: 'writing',
    sectionTitle: 'SECTION V: WRITING (15 marks)',
    prompt: 'Choose ONE of the topics below and write about it in around 50–60 words:\n\nTopic 1: Can you live without your mobile phone and the internet? Explain with your reasons and examples.\nTopic 2: Have you been to a nice place in your life? Where did you go? Tell the story in a short paragraph.\nTopic 3: Who is the person that you admire the most, or what is the best place in Cambodia to visit?',
    correctAnswer: 'Teacher / AI Grading Criteria (15 Marks total):\n- Topic relevance & word count (~50-60 words): 4 Pts\n- Grammar & Tense accuracy (Present Continuous, Past Simple, Pronouns): 5 Pts\n- Vocabulary range (Devices, Travel, Adjectives): 4 Pts\n- Mechanics (Spelling & Punctuation): 2 Pts',
    points: 15,
    explanation: 'Rubric evaluating word count (~50-60 words), grammar tenses, vocabulary, and coherence.',
    curriculumSource: 'Connectivity 1b',
    unitReference: 'Writing Handbook'
  }
];

export const PRESET_MIDTERM_EXAM: Exam = {
  id: 'preset-gesl4-midterm',
  config: {
    title: 'PAÑÑĀSĀSTRA UNIVERSITY OF CAMBODIA - IFL',
    subtitle: 'GESL 4 Mid-term Exam (Units 6–8.2 Connectivity 1B & Four Corners 1B)',
    schoolName: 'PAÑÑĀSĀSTRA UNIVERSITY OF CAMBODIA (PUC-IFL)',
    examType: 'Midterm',
    textbook: 'Both (GESL4 Combined)',
    durationMinutes: 60,
    passingScore: 60,
    totalPoints: 100,
    includeListening: true,
    includeReading: true,
    includeWriting: true,
  },
  readingPassage: {
    title: 'Travel Suggestions from Readers (Lisbon & Bangkok)',
    content: `Lizzie M.: My husband and I went to Lisbon in Portugal two years ago, and it was one of the best vacations we've ever had. Lisbon is a very old city, and there are so many beautiful gardens, palaces, fountains, and squares. We took a bus tour of the city, and we took hundreds of pictures. We tried the seafood restaurants – they were great! We bought food and beautiful souvenirs at the open-air market, too. And the weather was fantastic!

Martin B.: You should go to Thailand. It's the greenest country I've ever visited. My wife and I stayed in the city of Bangkok for a few days, and then we left and traveled to many places by bus. We met a lot of people and made a lot of friends! The food was great. We tried many traditional dishes and loved them all! We went in January, and the weather was warm and sunny! We had a wonderful time!`,
    wordCount: 160
  },
  listeningPassageTitle: 'Dialogue: Buying Technology Devices & Travel Plans',
  listeningScript: `Agent: Good morning! How can I help you today?
Customer: Hi, I am looking for a digital device to record my university lectures.
Agent: We have portable wireless earbuds, a desktop computer, or a tablet.
Customer: The tablet sounds great because I can also upload my study notes to my website.
Agent: Excellent choice! It comes with a charger and power strip.`,
  questions: GESL4_PUC_MIDTERM_QUESTIONS,
  createdAt: new Date().toISOString()
};

export const PRESET_FINAL_EXAM: Exam = {
  id: 'preset-gesl4-final',
  config: {
    title: 'PAÑÑĀSĀSTRA UNIVERSITY OF CAMBODIA - IFL',
    subtitle: 'GESL 4 Final Achievement Exam (Connectivity 1B & Four Corners 1B)',
    schoolName: 'PAÑÑĀSĀSTRA UNIVERSITY OF CAMBODIA (PUC-IFL)',
    examType: 'Final',
    textbook: 'Both (GESL4 Combined)',
    durationMinutes: 75,
    passingScore: 60,
    totalPoints: 100,
    includeListening: true,
    includeReading: true,
    includeWriting: true,
  },
  readingPassage: {
    title: 'Coco Chanel & Early Fashion Pioneers',
    content: `Coco Chanel was a famous fashion designer. She was born in France, but she wasn't born in Paris. She was born in the small town of Saumur. Her real name wasn't Coco. It was Gabrielle. Her parents weren't rich, so Coco worked hard to save enough money to go to Paris. Her dresses were popular because they were beautiful, comfortable, and modern.

Vincent van Gogh was another famous artist of the 19th century. He painted many famous portraits and landscapes that people still admire all over the world today.`,
    wordCount: 95
  },
  listeningPassageTitle: 'Dialogue: Airport Security & Travel Tickets',
  listeningScript: `Agent: Good morning! May I see your passport and boarding pass, please?
Passenger: Here you go. I have a round-trip ticket to Bangkok.
Agent: Thank you. Do you prefer a window seat or an aisle seat?
Passenger: An aisle seat, please.
Agent: Perfect. Gate 4 is open for departure. Have a safe flight!`,
  questions: GESL4_PUC_MIDTERM_QUESTIONS,
  createdAt: new Date().toISOString()
};
