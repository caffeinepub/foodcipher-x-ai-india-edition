export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswer: number;
}

export const quizQuestions: QuizQuestion[] = [
  {
    question: 'What does FSSAI stand for?',
    options: [
      'Food Safety and Standards Authority of India',
      'Food Service and Safety Association of India',
      'Federal Safety Standards Authority of India',
      'Food Security and Standards Agency of India',
    ],
    correctAnswer: 0,
  },
  {
    question: 'Which color dot indicates vegetarian food in India?',
    options: ['Red', 'Green', 'Brown', 'Blue'],
    correctAnswer: 1,
  },
  {
    question: 'What is the maximum recommended daily sugar intake for adults?',
    options: ['10 grams', '25 grams', '50 grams', '100 grams'],
    correctAnswer: 2,
  },
  {
    question: 'Which E-number represents Tartrazine (yellow food coloring)?',
    options: ['E100', 'E102', 'E110', 'E120'],
    correctAnswer: 1,
  },
  {
    question: 'How long can cooked food be safely stored in the refrigerator?',
    options: ['1 day', '2-3 days', '1 week', '2 weeks'],
    correctAnswer: 1,
  },
  {
    question: 'What temperature should a refrigerator be maintained at?',
    options: ['0°C or below', '4°C or below', '10°C or below', '15°C or below'],
    correctAnswer: 1,
  },
  {
    question: 'Which of these is NOT a common food adulterant in India?',
    options: ['Chalk powder in flour', 'Water in milk', 'Papaya seeds in black pepper', 'Salt in sugar'],
    correctAnswer: 3,
  },
  {
    question: 'What does organic certification guarantee?',
    options: [
      'Lower price',
      'Better taste',
      'No synthetic pesticides or fertilizers',
      'Longer shelf life',
    ],
    correctAnswer: 2,
  },
  {
    question: 'Trans fats are most commonly found in:',
    options: ['Fresh fruits', 'Processed and fried foods', 'Whole grains', 'Leafy vegetables'],
    correctAnswer: 1,
  },
  {
    question: 'What should you do if you find a product with a tampered seal?',
    options: [
      'Open it carefully',
      'Return it to the store',
      'Use it if it smells okay',
      'Store it for later',
    ],
    correctAnswer: 1,
  },
];
