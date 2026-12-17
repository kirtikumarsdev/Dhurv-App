// aptitudeQuestions.js
// All aptitude quiz questions live here.
//
// Each question has:
//   id           - unique text id
//   question     - the question text
//   options      - exactly 4 answer choices
//   correctIndex - position of the right answer in options (0 = first, 3 = last)
//   explanation  - short reason shown after the answer is submitted
//
// To add a question, copy one block, change the text, and keep correctIndex right.

export const aptitudeCategories = [
  {
    key: 'quant',
    title: 'Quantitative Aptitude',
    icon: '🔢',
    description: 'Percentages, ratios, time & work, profit and loss.',
    questions: [
      {
        id: 'quant-1',
        question: 'What is 15% of 200?',
        options: ['20', '30', '35', '45'],
        correctIndex: 1,
        explanation: '15% of 200 = (15 / 100) × 200 = 30.',
      },
      {
        id: 'quant-2',
        question: 'A 120 m long train runs at 72 km/h. How long does it take to cross a pole?',
        options: ['4 seconds', '5 seconds', '6 seconds', '8 seconds'],
        correctIndex: 2,
        explanation: '72 km/h = 20 m/s. Time = distance / speed = 120 / 20 = 6 seconds.',
      },
      {
        id: 'quant-3',
        question: 'What is the simple interest on ₹5,000 at 10% per year for 2 years?',
        options: ['₹500', '₹1,000', '₹1,100', '₹1,500'],
        correctIndex: 1,
        explanation: 'Simple interest = (P × R × T) / 100 = (5000 × 10 × 2) / 100 = ₹1,000.',
      },
      {
        id: 'quant-4',
        question: 'What is the average of 10, 20, 30, 40 and 50?',
        options: ['25', '30', '35', '40'],
        correctIndex: 1,
        explanation: 'Sum = 150. Average = 150 / 5 = 30.',
      },
      {
        id: 'quant-5',
        question: 'If x + 5 = 12, what is the value of 2x?',
        options: ['12', '14', '17', '24'],
        correctIndex: 1,
        explanation: 'x = 12 − 5 = 7, so 2x = 14.',
      },
      {
        id: 'quant-6',
        question: 'An item bought for ₹400 is sold for ₹500. What is the profit percentage?',
        options: ['15%', '20%', '25%', '30%'],
        correctIndex: 2,
        explanation: 'Profit = 100. Profit % = (100 / 400) × 100 = 25%.',
      },
      {
        id: 'quant-7',
        question: 'A can finish a job in 10 days and B can finish it in 15 days. Working together, how many days will they take?',
        options: ['5 days', '6 days', '8 days', '12 days'],
        correctIndex: 1,
        explanation: 'In one day they do 1/10 + 1/15 = 1/6 of the job, so they need 6 days.',
      },
      {
        id: 'quant-8',
        question: 'Two numbers are in the ratio 3 : 5 and their sum is 40. What is the larger number?',
        options: ['15', '20', '25', '30'],
        correctIndex: 2,
        explanation: 'Total parts = 8, so one part = 5. The larger number = 5 × 5 = 25.',
      },
      {
        id: 'quant-9',
        question: 'A car travels 240 km in 4 hours. What is its average speed?',
        options: ['50 km/h', '55 km/h', '60 km/h', '65 km/h'],
        correctIndex: 2,
        explanation: 'Speed = distance / time = 240 / 4 = 60 km/h.',
      },
      {
        id: 'quant-10',
        question: 'What is the LCM of 4 and 6?',
        options: ['10', '12', '18', '24'],
        correctIndex: 1,
        explanation: 'Multiples of 4: 4, 8, 12. Multiples of 6: 6, 12. The smallest common one is 12.',
      },
    ],
  },
  {
    key: 'logical',
    title: 'Logical Reasoning',
    icon: '🧩',
    description: 'Series, coding-decoding, directions and puzzles.',
    questions: [
      {
        id: 'logical-1',
        question: 'Find the next number: 2, 4, 8, 16, ?',
        options: ['24', '30', '32', '64'],
        correctIndex: 2,
        explanation: 'Each number is double the previous one, so 16 × 2 = 32.',
      },
      {
        id: 'logical-2',
        question: 'Which one is the odd one out?',
        options: ['Apple', 'Banana', 'Carrot', 'Mango'],
        correctIndex: 2,
        explanation: 'Apple, banana and mango are fruits. Carrot is a vegetable.',
      },
      {
        id: 'logical-3',
        question: 'If CAT is written as DBU in a code, how is DOG written in the same code?',
        options: ['EPH', 'DPH', 'EOH', 'FPI'],
        correctIndex: 0,
        explanation: 'Each letter moves one step forward: C→D, A→B, T→U. So D→E, O→P, G→H = EPH.',
      },
      {
        id: 'logical-4',
        question: 'Pointing to a man, Riya says, "He is the son of my mother\'s only brother." How is the man related to Riya?',
        options: ['Brother', 'Cousin', 'Uncle', 'Nephew'],
        correctIndex: 1,
        explanation: 'Her mother\'s brother is her maternal uncle. His son is Riya\'s cousin.',
      },
      {
        id: 'logical-5',
        question: 'A person walks 5 km north and then 5 km east. In which direction is he from the starting point?',
        options: ['North-East', 'South-East', 'North-West', 'East'],
        correctIndex: 0,
        explanation: 'He has moved north and then east, so he is to the north-east of where he began.',
      },
      {
        id: 'logical-6',
        question: 'Find the next number: 1, 4, 9, 16, 25, ?',
        options: ['30', '35', '36', '49'],
        correctIndex: 2,
        explanation: 'These are square numbers: 1², 2², 3², 4², 5². The next is 6² = 36.',
      },
      {
        id: 'logical-7',
        question: 'All cats are animals. All animals are living things. Which conclusion is definitely true?',
        options: [
          'All living things are cats',
          'All cats are living things',
          'Some animals are not living things',
          'No cat is a living thing',
        ],
        correctIndex: 1,
        explanation: 'Cats are inside the group of animals, and animals are inside the group of living things.',
      },
      {
        id: 'logical-8',
        question: 'Find the next letter: A, C, E, G, ?',
        options: ['H', 'I', 'J', 'K'],
        correctIndex: 1,
        explanation: 'The pattern skips one letter each time: A, (B), C, (D), E, (F), G, (H), I.',
      },
      {
        id: 'logical-9',
        question: 'How many times do the hands of a clock overlap in 12 hours?',
        options: ['10', '11', '12', '22'],
        correctIndex: 1,
        explanation: 'The hands overlap 11 times in 12 hours (the 11th overlap is at 12:00 itself).',
      },
      {
        id: 'logical-10',
        question: 'If today is Monday, what day will it be after 10 days?',
        options: ['Wednesday', 'Thursday', 'Friday', 'Saturday'],
        correctIndex: 1,
        explanation: '10 days = 1 week + 3 days. Three days after Monday is Thursday.',
      },
    ],
  },
  {
    key: 'verbal',
    title: 'Verbal Ability',
    icon: '📚',
    description: 'Vocabulary, grammar, idioms and sentence correction.',
    questions: [
      {
        id: 'verbal-1',
        question: 'Choose the synonym (same meaning) of "Happy".',
        options: ['Sad', 'Joyful', 'Angry', 'Tired'],
        correctIndex: 1,
        explanation: '"Joyful" means feeling happiness, just like "happy".',
      },
      {
        id: 'verbal-2',
        question: 'Choose the antonym (opposite) of "Brave".',
        options: ['Bold', 'Fearless', 'Cowardly', 'Strong'],
        correctIndex: 2,
        explanation: '"Cowardly" means lacking courage, which is the opposite of brave.',
      },
      {
        id: 'verbal-3',
        question: 'Which word is spelled correctly?',
        options: ['Recieve', 'Receive', 'Receeve', 'Receve'],
        correctIndex: 1,
        explanation: 'Remember the rule: "i before e, except after c". So it is "receive".',
      },
      {
        id: 'verbal-4',
        question: 'Fill in the blank: She ___ to school every day.',
        options: ['go', 'goes', 'going', 'gone'],
        correctIndex: 1,
        explanation: 'With a singular subject like "She" in the simple present tense, we use "goes".',
      },
      {
        id: 'verbal-5',
        question: 'What does the idiom "break the ice" mean?',
        options: [
          'To damage something',
          'To start a conversation in an awkward situation',
          'To stop a fight',
          'To make a cold drink',
        ],
        correctIndex: 1,
        explanation: '"Break the ice" means to make people feel relaxed so they begin talking.',
      },
      {
        id: 'verbal-6',
        question: 'Choose the one word for "a person who writes books".',
        options: ['Author', 'Reader', 'Editor', 'Publisher'],
        correctIndex: 0,
        explanation: 'An author is a person who writes books.',
      },
      {
        id: 'verbal-7',
        question: 'Fill in the blank: He is ___ honest man.',
        options: ['a', 'an', 'the', 'no article needed'],
        correctIndex: 1,
        explanation: '"Honest" starts with a vowel sound (the h is silent), so we use "an".',
      },
      {
        id: 'verbal-8',
        question: 'Choose the correct passive form of: "The children ate the cake."',
        options: [
          'The cake is eaten by the children.',
          'The cake was eaten by the children.',
          'The cake has eaten by the children.',
          'The children was eaten by the cake.',
        ],
        correctIndex: 1,
        explanation: 'The original sentence is in the past tense, so the passive uses "was eaten".',
      },
      {
        id: 'verbal-9',
        question: 'Choose the antonym (opposite) of "Ancient".',
        options: ['Old', 'Modern', 'Historic', 'Aged'],
        correctIndex: 1,
        explanation: '"Modern" means belonging to the present time, the opposite of ancient.',
      },
      {
        id: 'verbal-10',
        question: 'Which sentence is grammatically correct?',
        options: [
          'Neither of the boys have finished.',
          'Neither of the boys has finished.',
          'Neither of the boy has finished.',
          'Neither of the boys finish.',
        ],
        correctIndex: 1,
        explanation: '"Neither" is treated as singular, so it takes "has". "The boys" stays plural.',
      },
    ],
  },
];
