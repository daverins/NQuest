import type { MathsLand, MathsQuestion, QuestProgress } from '../types/quest';

function q(
  id: string,
  prompt: string,
  choices: string[],
  correctAnswer: string,
  hint: string,
  successMessage: string,
  wrongMessage: string,
  helpers?: MathsQuestion['helpers'],
  topicTag?: string,
  visual?: MathsQuestion['visual']
): MathsQuestion {
  return {
    id,
    topicTag,
    prompt,
    helpers,
    visual,
    choices,
    correctAnswer,
    hint,
    successMessage,
    wrongMessage,
  };
}

export const MATHS_LANDS: MathsLand[] = [
  {
    id: 'number',
    order: 1,
    name: 'Number Village',
    subtitle: 'Hundreds, tens & ones',
    icon: 'cottage',
    bgColorClass: 'bg-land-number',
    brickColorClass: 'bg-land-number',
    levels: [
      {
        levelNumber: 1,
        title: 'Counting by Tens',
        subtitle: 'Read 2-digit numbers',
        questions: [
          q(
            'num-1-1',
            'Which number has 4 tens and 6 ones?',
            ['40', '46', '64', '406'],
            '46',
            'Put 4 in the tens place and 6 in the ones place: 40 + 6 = 46.',
            'Spot on, Neema! 4 tens + 6 ones = 46.',
            'Almost! Count 4 tens (40) and 6 ones (6).',
            [
              { color: 'land', text: '4 tens = 40' },
              { color: 'gold', text: '6 ones = 6' },
            ]
          ),
          q(
            'num-1-2',
            'What number comes right after 79?',
            ['78', '80', '81', '90'],
            '80',
            'After 9 ones, we make a new ten! 7 tens + 1 ten = 8 tens.',
            'Spot on! 80 comes right after 79.',
            'Almost! 79 has 9 ones, so the next number makes a new ten.',
            [{ color: 'land', text: '79 = 7 tens + 9 ones' }]
          ),
          q(
            'num-1-3',
            'How many tens are in 53?',
            ['3', '5', '8', '50'],
            '5',
            'Look at the left digit in 53. That digit tells you how many tens.',
            'Well done! 53 has 5 tens and 3 ones.',
            'Check the tens place on the left of 53!'
          ),
          q(
            'num-1-4',
            'Which number is the biggest: 38, 83, 54, 45?',
            ['38', '54', '83', '45'],
            '83',
            'Compare the tens first! 8 tens is larger than 3, 4, or 5 tens.',
            'Yes! 83 has 8 tens, so it is the biggest.',
            'Look at the tens digit of each number first.'
          ),
          q(
            'num-1-5',
            'Count in tens: 20, 30, 40, ___?',
            ['45', '50', '55', '60'],
            '50',
            'Add 1 ten (10) to 40.',
            'Brilliant! 40 + 10 = 50.',
            'Remember, each jump adds 10!'
          ),
        ],
      },
      {
        levelNumber: 2,
        title: 'Place Value Hundreds',
        subtitle: 'Build 3-digit numbers',
        questions: [
          q(
            'num-2-1',
            'What is 2 hundreds, 3 tens, and 5 ones?',
            ['235', '253', '325', '532'],
            '235',
            'Write the digits in order: Hundreds (2), Tens (3), Ones (5).',
            'Spot on! 200 + 30 + 5 = 235.',
            'Put hundreds first, tens middle, ones last.',
            [
              { color: 'land', text: '2 hundreds = 200' },
              { color: 'gold', text: '3 tens + 5 ones = 35' },
            ]
          ),
          q(
            'num-2-2',
            'In 472, what is the value of the 7?',
            ['7', '70', '700', '47'],
            '70',
            'The 7 is in the tens place, so it stands for 7 tens.',
            'Spot on! 7 tens is 70.',
            'Look where 7 sits: hundreds, tens, or ones?'
          ),
          q(
            'num-2-3',
            'Which number equals 300 + 40 + 9?',
            ['349', '394', '439', '309'],
            '349',
            '3 hundreds + 4 tens + 9 ones makes 349.',
            'Great job! 300 + 40 + 9 = 349.',
            'Check the tens digit: 40 means 4 tens.'
          ),
          q(
            'num-2-4',
            'In 608, how many tens are there?',
            ['0', '6', '8', '60'],
            '0',
            'Look at the middle digit between 6 and 8.',
            'Right! 608 has 6 hundreds, 0 tens, and 8 ones.',
            'The middle spot is the tens place!'
          ),
          q(
            'num-2-5',
            'What is 100 more than 250?',
            ['260', '300', '350', '450'],
            '350',
            'Add 1 to the hundreds digit: 2 hundreds + 1 hundred = 3 hundreds.',
            'Spot on! 250 + 100 = 350.',
            'Only the hundreds digit changes when you add 100.'
          ),
        ],
      },
      {
        levelNumber: 3,
        title: 'Comparing Numbers',
        subtitle: 'Greater than & less than',
        questions: [
          q(
            'num-3-1',
            'Which sign makes this true: 312 ___ 298?',
            ['<', '>', '=', '+'],
            '>',
            '312 has 3 hundreds and 298 has 2 hundreds. 312 is greater!',
            'Spot on! 312 > 298.',
            'The wide mouth of > always faces the bigger number.'
          ),
          q(
            'num-3-2',
            'Which number is smallest: 415, 451, 145, 514?',
            ['415', '451', '145', '514'],
            '145',
            'Look at the hundreds digit first: 1 hundred is smallest.',
            'Well done! 145 is the smallest.',
            'Compare the first digit of each 3-digit number.'
          ),
          q(
            'num-3-3',
            'Which number is between 198 and 202?',
            ['195', '200', '205', '210'],
            '200',
            'Count up from 198: 199, 200, 201, 202.',
            'Spot on! 200 is right between 198 and 202.',
            'Count carefully starting from 198.'
          ),
          q(
            'num-3-4',
            'Which sign goes in the blank: 505 ___ 550?',
            ['>', '<', '=', '-'],
            '<',
            'Both have 5 hundreds, so check the tens: 0 tens is less than 5 tens.',
            'Spot on! 505 < 550.',
            'Compare the tens place when hundreds are equal.'
          ),
          q(
            'num-3-5',
            'Order from smallest to biggest: 62, 26, 66. Which comes first?',
            ['62', '66', '26', '60'],
            '26',
            '2 tens is smaller than 6 tens.',
            'Nice! 26 comes first.',
            'Pick the number with the fewest tens.'
          ),
        ],
      },
      {
        levelNumber: 4,
        title: 'Skip Counting',
        subtitle: 'Count by 2s, 5s & 100s',
        questions: [
          q(
            'num-4-1',
            'Count by 5s: 15, 20, 25, ___?',
            ['26', '30', '35', '40'],
            '30',
            'Add 5 to 25: 25 + 5 = 30.',
            'Spot on! 30 comes next.',
            'Each step adds 5!'
          ),
          q(
            'num-4-2',
            'Count by 100s: 100, 200, ___, 400',
            ['250', '300', '350', '500'],
            '300',
            'Between 2 hundreds and 4 hundreds is 3 hundreds.',
            'Spot on! 300 fits right in.',
            'Count the hundreds: 1, 2, __, 4.'
          ),
          q(
            'num-4-3',
            'Neema counts beads by 2s: 12, 14, 16, ___?',
            ['17', '18', '19', '20'],
            '18',
            'Skip 17 and land on 18.',
            'Great! 16 + 2 = 18.',
            'Add 2 to 16!'
          ),
          q(
            'num-4-4',
            'Which number is an odd number?',
            ['14', '22', '37', '40'],
            '37',
            'Odd numbers end in 1, 3, 5, 7, or 9.',
            'Yes! 37 ends in 7, so it is odd.',
            'Check the last digit of each number!'
          ),
          q(
            'num-4-5',
            'What is 10 less than 110?',
            ['90', '100', '105', '120'],
            '100',
            'Take away 1 ten from 110.',
            'Spot on! 110 - 10 = 100.',
            'Count backward 10 from 110.'
          ),
        ],
      },
      {
        levelNumber: 5,
        title: 'Village Number Stories',
        subtitle: 'Rounding & word clues',
        questions: [
          q(
            'num-5-1',
            'Round 48 to the nearest ten.',
            ['40', '45', '50', '60'],
            '50',
            '48 is only 2 steps away from 50, and 8 steps away from 40.',
            'Spot on! 48 rounds up to 50.',
            'Look at the ones digit (8): 5 or more rounds up!'
          ),
          q(
            'num-5-2',
            'Round 73 to the nearest ten.',
            ['60', '70', '75', '80'],
            '70',
            '3 ones is less than 5, so 73 stays at 70.',
            'Well done! 73 rounds down to 70.',
            'Is 73 closer to 70 or 80?'
          ),
          q(
            'num-5-3',
            'A basket has 3 hundreds and 5 ones of shells. How many shells?',
            ['35', '305', '350', '530'],
            '305',
            'There are 0 tens, so put a 0 in the tens spot: 305.',
            'Spot on! 300 + 5 = 305.',
            'Remember to keep a 0 for the tens place!'
          ),
          q(
            'num-5-4',
            'Which number word means 514?',
            ['Five hundred forty', 'Five hundred fourteen', 'Four hundred fifteen', 'Five hundred four'],
            'Five hundred fourteen',
            '500 is five hundred, and 14 is fourteen.',
            'Spot on! 514 is five hundred fourteen.',
            'Read the last two digits: 14 is fourteen.'
          ),
          q(
            'num-5-5',
            'What is the largest 3-digit number you can make with 2, 7, 4?',
            ['247', '472', '724', '742'],
            '742',
            'Put the biggest digit (7) in the hundreds place, then 4, then 2.',
            'Brilliant! 742 is the largest!',
            'Start with the biggest digit on the left.'
          ),
        ],
      },
    ],
    examQuestions: [
      q(
        'num-exam-1',
        'What number is 4 hundreds + 8 tens + 2 ones?',
        ['428', '482', '842', '284'],
        '482',
        'Hundreds = 4, Tens = 8, Ones = 2.',
        'Spot on! 482!',
        'Check the order: hundreds, tens, ones.',
        undefined,
        'Place Value'
      ),
      q(
        'num-exam-2',
        'In 691, what is the value of the 9?',
        ['9', '90', '900', '19'],
        '90',
        '9 is in the middle (tens) place.',
        'Spot on! 9 tens = 90.',
        'Count the places from the right: ones, tens, hundreds.',
        undefined,
        'Place Value'
      ),
      q(
        'num-exam-3',
        'Which is true: 389 ___ 398?',
        ['>', '<', '=', '+'],
        '<',
        'Both start with 300, so compare 89 and 98.',
        'Yes! 389 < 398.',
        '8 tens is smaller than 9 tens.',
        undefined,
        'Comparing'
      ),
      q(
        'num-exam-4',
        'Round 66 to the nearest ten.',
        ['60', '65', '70', '80'],
        '70',
        '66 ends in 6, which rounds up to 70.',
        'Spot on! 66 rounds to 70.',
        'Is 66 closer to 60 or 70?',
        undefined,
        'Rounding'
      ),
      q(
        'num-exam-5',
        'Count by 5s: 45, 50, 55, ___?',
        ['56', '60', '65', '70'],
        '60',
        'Add 5 to 55.',
        'Well done! 55 + 5 = 60.',
        '55 + 5 makes the next ten.',
        undefined,
        'Skip Counting'
      ),
    ],
  },
  {
    id: 'plus',
    order: 2,
    name: 'Plus River',
    subtitle: 'Adding 2 & 3-digit numbers',
    icon: 'add_circle',
    bgColorClass: 'bg-land-plus',
    brickColorClass: 'bg-land-plus',
    levels: [
      {
        levelNumber: 1,
        title: 'Tens & Ones',
        subtitle: 'Add without carrying',
        questions: [
          q(
            'plus-1-1',
            'What is 23 + 14?',
            ['35', '37', '47', '31'],
            '37',
            'Add tens: 20 + 10 = 30. Add ones: 3 + 4 = 7.',
            'Spot on! 23 + 14 = 37.',
            'Add the ones (3 + 4) and tens (20 + 10) separately.',
            [
              { color: 'land', text: '23 = 2 tens + 3 ones' },
              { color: 'gold', text: '14 = 1 ten + 4 ones' },
            ]
          ),
          q(
            'plus-1-2',
            'What is 41 + 26?',
            ['65', '67', '76', '57'],
            '67',
            '4 tens + 2 tens = 6 tens. 1 one + 6 ones = 7 ones.',
            'Well done! 41 + 26 = 67.',
            'Check the ones: 1 + 6 = 7.'
          ),
          q(
            'plus-1-3',
            'What is 52 + 30?',
            ['55', '72', '82', '85'],
            '82',
            '30 is 3 tens. Add 3 tens to 5 tens!',
            'Spot on! 52 + 30 = 82.',
            'The 2 ones stay the same; add 5 tens + 3 tens.'
          ),
          q(
            'plus-1-4',
            'What is 15 + 34?',
            ['48', '49', '59', '39'],
            '49',
            '10 + 30 = 40, and 5 + 4 = 9.',
            'Nice! 15 + 34 = 49.',
            'Try adding 5 + 4 first!'
          ),
          q(
            'plus-1-5',
            'What is 62 + 17?',
            ['78', '79', '89', '69'],
            '79',
            '60 + 10 = 70, and 2 + 7 = 9.',
            'Spot on! 62 + 17 = 79.',
            'Add the ones: 2 + 7.'
          ),
        ],
      },
      {
        levelNumber: 2,
        title: '2-Digit Sums',
        subtitle: 'Add two 2-digit numbers',
        questions: [
          q(
            'plus-2-1',
            'What is 35 + 24?',
            ['57', '58', '59', '69'],
            '59',
            '30 + 20 = 50, and 5 + 4 = 9.',
            'Spot on! 35 + 24 = 59.',
            'Check 3 + 2 in the tens place.'
          ),
          q(
            'plus-2-2',
            'What is 44 + 45?',
            ['88', '89', '98', '79'],
            '89',
            '40 + 40 = 80, and 4 + 5 = 9.',
            'Awesome! 44 + 45 = 89.',
            'Add the tens (40 + 40) then the ones (4 + 5).'
          ),
          q(
            'plus-2-3',
            'What is 51 + 28?',
            ['78', '79', '89', '69'],
            '79',
            '50 + 20 = 70, and 1 + 8 = 9.',
            'Spot on! 51 + 28 = 79.',
            '1 + 8 is 9 ones.'
          ),
          q(
            'plus-2-4',
            'What is 63 + 25?',
            ['87', '88', '98', '78'],
            '88',
            '60 + 20 = 80, and 3 + 5 = 8.',
            'Spot on! 63 + 25 = 88.',
            'Try 6 tens + 2 tens first.'
          ),
          q(
            'plus-2-5',
            'What is 32 + 47?',
            ['78', '79', '89', '69'],
            '79',
            '30 + 40 = 70, and 2 + 7 = 9.',
            'Well done! 32 + 47 = 79.',
            'Add ones (2 + 7) then tens (30 + 40).'
          ),
        ],
      },
      {
        levelNumber: 3,
        title: 'Carry to Tens',
        subtitle: 'Regroup 10 ones into 1 ten',
        questions: [
          q(
            'plus-3-1',
            'What is 27 + 16?',
            ['33', '41', '43', '53'],
            '43',
            '7 + 6 = 13. Put down 3 and carry 1 ten! 2 + 1 + 1 = 4 tens.',
            'Spot on! 27 + 16 = 43.',
            'Remember: 7 + 6 = 13 makes an extra ten!',
            [
              { color: 'land', text: '27 = 2 tens + 7 ones' },
              { color: 'gold', text: '16 = 1 ten + 6 ones' },
            ]
          ),
          q(
            'plus-3-2',
            'What is 38 + 25?',
            ['53', '61', '63', '73'],
            '63',
            '8 + 5 = 13. Carry 1 ten to 3 + 2 = 6 tens.',
            'Spot on! 38 + 25 = 63.',
            'Don’t forget the carried ten from 8 + 5!'
          ),
          q(
            'plus-3-3',
            'What is 49 + 15?',
            ['54', '64', '65', '74'],
            '64',
            'Give 1 from 15 to 49 to make 50! Then 50 + 14 = 64.',
            'Genius! 49 + 15 = 64.',
            '9 + 5 = 14, so carry 1 ten!'
          ),
          q(
            'plus-3-4',
            'What is 56 + 27?',
            ['73', '81', '83', '93'],
            '83',
            '6 + 7 = 13. 50 + 20 + 13 = 83.',
            'Well done! 56 + 27 = 83.',
            'Check the ones: 6 + 7 = 13.'
          ),
          q(
            'plus-3-5',
            'What is 64 + 19?',
            ['73', '83', '84', '93'],
            '83',
            '64 + 20 is 84, minus 1 is 83!',
            'Spot on! 64 + 19 = 83.',
            '4 + 9 = 13, so the ones digit is 3.'
          ),
        ],
      },
      {
        levelNumber: 4,
        title: 'River Stories',
        subtitle: 'Word sums with mangoes',
        questions: [
          q(
            'plus-4-1',
            'Chidi counts 16 river boats in the morning and 15 in the afternoon. How many boats in all?',
            ['21', '30', '31', '32'],
            '31',
            'Add tens: 10 + 10 = 20. Add ones: 6 + 5 = 11. 20 + 11 = 31.',
            'Spot on, Neema! 16 + 15 = 31 boats.',
            'Almost! Remember 6 + 5 = 11 gives an extra ten.',
            [
              { color: 'land', text: '16 = 1 ten + 6 ones' },
              { color: 'gold', text: '15 = 1 ten + 5 ones' },
            ]
          ),
          q(
            'plus-4-2',
            'Neema has 24 mangoes. She picks 18 more. How many mangoes now?',
            ['32', '38', '42', '44'],
            '42',
            'Add the tens first: 20 + 10 = 30. Then add the ones: 4 + 8 = 12. Now put them together: 30 + 12!',
            'Spot on, Neema! 24 + 18 = 42 mangoes.',
            'Almost! Tap Ask Mimi if you want a hint.',
            [
              { color: 'land', text: '24 = 2 tens + 4 ones' },
              { color: 'gold', text: '18 = 1 ten + 8 ones' },
            ]
          ),
          q(
            'plus-4-3',
            'A canoe carries 37 yams and 26 plantains. How many items altogether?',
            ['53', '61', '63', '64'],
            '63',
            '30 + 20 = 50, and 7 + 6 = 13. 50 + 13 = 63.',
            'Spot on! 37 + 26 = 63 items.',
            'Check 7 + 6 = 13, then add to 50.',
            [
              { color: 'land', text: '37 = 3 tens + 7 ones' },
              { color: 'gold', text: '26 = 2 tens + 6 ones' },
            ]
          ),
          q(
            'plus-4-4',
            'Tolu spots 29 blue birds and 14 yellow birds by the river. How many birds in total?',
            ['33', '42', '43', '44'],
            '43',
            'Take 1 from 14 to turn 29 into 30. Then 30 + 13 = 43!',
            'Spot on! 29 + 14 = 43 birds.',
            'Try making 30 from 29 first!',
            [
              { color: 'land', text: '29 = 2 tens + 9 ones' },
              { color: 'gold', text: '14 = 1 ten + 4 ones' },
            ]
          ),
          q(
            'plus-4-5',
            'There are 45 pebbles on one bank and 28 on the other. How many pebbles altogether?',
            ['63', '72', '73', '83'],
            '73',
            '40 + 20 = 60, and 5 + 8 = 13. 60 + 13 = 73.',
            'Spot on! 45 + 28 = 73 pebbles.',
            'Add 5 + 8 = 13, then add 60!',
            [
              { color: 'land', text: '45 = 4 tens + 5 ones' },
              { color: 'gold', text: '28 = 2 tens + 8 ones' },
            ]
          ),
        ],
      },
      {
        levelNumber: 5,
        title: 'Big 3-Digit Sums',
        subtitle: 'Add hundreds, tens & ones',
        questions: [
          q(
            'plus-5-1',
            'What is 124 + 135?',
            ['249', '259', '269', '359'],
            '259',
            'Hundreds: 1 + 1 = 2. Tens: 2 + 3 = 5. Ones: 4 + 5 = 9.',
            'Spot on! 124 + 135 = 259.',
            'Add column by column: ones, tens, hundreds.',
            [
              { color: 'land', text: '124 = 100 + 20 + 4' },
              { color: 'gold', text: '135 = 100 + 30 + 5' },
            ]
          ),
          q(
            'plus-5-2',
            'What is 246 + 138?',
            ['374', '384', '394', '484'],
            '384',
            'Ones: 6 + 8 = 14 (write 4, carry 1). Tens: 4 + 3 + 1 = 8. Hundreds: 2 + 1 = 3.',
            'Spot on! 246 + 138 = 384.',
            'Remember to carry 1 ten from 6 + 8 = 14!'
          ),
          q(
            'plus-5-3',
            'What is 315 + 275?',
            ['580', '590', '600', '690'],
            '590',
            '5 + 5 = 10 (write 0, carry 1). Tens: 1 + 7 + 1 = 9. Hundreds: 3 + 2 = 5.',
            'Well done! 315 + 275 = 590.',
            '5 + 5 = 10, so carry 1 ten!'
          ),
          q(
            'plus-5-4',
            'What is 420 + 280?',
            ['600', '680', '700', '720'],
            '700',
            '20 + 80 = 100! Add that 100 to 400 + 200.',
            'Spot on! 420 + 280 = 700.',
            '2 tens + 8 tens = 10 tens = 1 hundred!'
          ),
          q(
            'plus-5-5',
            'What is 167 + 228?',
            ['385', '395', '405', '495'],
            '395',
            '7 + 8 = 15 (carry 1). 6 + 2 + 1 = 9 tens. 1 + 2 = 3 hundreds.',
            'Awesome! 167 + 228 = 395.',
            'Check 7 + 8 = 15 and carry 1 ten.'
          ),
        ],
      },
    ],
    examQuestions: [
      q(
        'plus-exam-1',
        'What is 145 + 237?',
        ['372', '382', '392', '482'],
        '382',
        'Add the ones first: 5 + 7 = 12. Carry 1 ten! Then add tens (4 + 3 + 1 = 8) and hundreds (1 + 2 = 3).',
        'Spot on! 145 + 237 = 382.',
        'Almost! Check the ones column again.',
        undefined,
        '3-Digit Addition'
      ),
      q(
        'plus-exam-2',
        'What is 58 + 36?',
        ['84', '92', '94', '104'],
        '94',
        '8 + 6 = 14. Carry 1 ten to 5 + 3 = 9 tens.',
        'Spot on! 58 + 36 = 94.',
        'Check 8 + 6 = 14 and carry 1 ten!',
        undefined,
        'Regrouping'
      ),
      q(
        'plus-exam-3',
        'Neema collects 128 shells and 154 pebbles. How many altogether?',
        ['272', '282', '292', '382'],
        '282',
        '8 + 4 = 12 (carry 1). Tens: 2 + 5 + 1 = 8. Hundreds: 1 + 1 = 2.',
        'Spot on! 128 + 154 = 282.',
        'Add ones: 8 + 4 = 12, then carry 1 ten.',
        undefined,
        'Word Sum'
      ),
      q(
        'plus-exam-4',
        'What is 350 + 250?',
        ['500', '550', '600', '650'],
        '600',
        '50 + 50 = 100. Then 300 + 200 + 100 = 600.',
        'Spot on! 350 + 250 = 600.',
        'Two 50s make an extra 100!',
        undefined,
        'Mental Maths'
      ),
      q(
        'plus-exam-5',
        'What is 419 + 165?',
        ['574', '584', '594', '684'],
        '584',
        '9 + 5 = 14 (write 4, carry 1). Tens: 1 + 6 + 1 = 8. Hundreds: 4 + 1 = 5.',
        'Well done! 419 + 165 = 584.',
        'Check the ones column: 9 + 5 = 14.',
        undefined,
        '3-Digit Addition'
      ),
    ],
  },
  {
    id: 'minus',
    order: 3,
    name: 'Minus Mountain',
    subtitle: 'Take away & borrowing',
    icon: 'landscape',
    bgColorClass: 'bg-land-minus',
    brickColorClass: 'bg-land-minus',
    levels: [
      {
        levelNumber: 1,
        title: 'Easy Take Away',
        subtitle: 'Subtract without borrowing',
        questions: [
          q('min-1-1', 'What is 48 - 15?', ['32', '33', '34', '63'], '33', 'Tens: 40 - 10 = 30. Ones: 8 - 5 = 3.', 'Spot on! 48 - 15 = 33.', 'Subtract 5 from 8, then 10 from 40.'),
          q('min-1-2', 'What is 67 - 24?', ['43', '44', '53', '33'], '43', '6 - 2 = 4 tens, and 7 - 4 = 3 ones.', 'Well done! 67 - 24 = 43.', 'Check 7 - 4 in the ones place.'),
          q('min-1-3', 'What is 85 - 30?', ['50', '55', '65', '45'], '55', 'Take away 3 tens from 8 tens. Keep the 5 ones.', 'Spot on! 85 - 30 = 55.', 'Only the tens change when subtracting 30.'),
          q('min-1-4', 'What is 79 - 42?', ['36', '37', '47', '27'], '37', '70 - 40 = 30, and 9 - 2 = 7.', 'Nice! 79 - 42 = 37.', '9 - 2 = 7 ones!'),
          q('min-1-5', 'What is 94 - 51?', ['42', '43', '45', '53'], '43', '9 - 5 = 4 tens, and 4 - 1 = 3 ones.', 'Spot on! 94 - 51 = 43.', 'Subtract ones first: 4 - 1.'),
        ],
      },
      {
        levelNumber: 2,
        title: 'Counting Back',
        subtitle: 'Find the difference',
        questions: [
          q('min-2-1', 'How much more is 56 than 32?', ['22', '24', '26', '88'], '24', 'Find 56 - 32: 50 - 30 = 20, 6 - 2 = 4.', 'Spot on! 56 is 24 more than 32.', 'Subtract 32 from 56.'),
          q('min-2-2', 'What is 70 - 18?', ['52', '58', '62', '42'], '52', '70 - 10 = 60, then 60 - 8 = 52.', 'Well done! 70 - 18 = 52.', 'Count back 10 then 8 from 70.'),
          q('min-2-3', 'What is 100 - 35?', ['65', '75', '55', '70'], '65', '35 + 65 = 100!', 'Spot on! 100 - 35 = 65.', 'Think: what adds to 35 to make 100?'),
          q('min-2-4', 'A hiker climbs 45 steps and walks down 15. How far up is she?', ['20', '25', '30', '60'], '30', '45 - 15: 5 - 5 = 0, 40 - 10 = 30.', 'Spot on! 30 steps up.', 'Subtract 15 from 45.'),
          q('min-2-5', 'What is 82 - 22?', ['50', '60', '64', '70'], '60', '2 - 2 = 0 ones, and 80 - 20 = 60.', 'Yes! 82 - 22 = 60.', 'Notice both end in 2!'),
        ],
      },
      {
        levelNumber: 3,
        title: 'Borrow a Ten',
        subtitle: 'Regroup 1 ten into 10 ones',
        questions: [
          q('min-3-1', 'What is 42 - 17?', ['25', '35', '27', '15'], '25', 'Borrow 1 ten from 4 tens: 12 - 7 = 5, and 3 - 1 = 2 tens.', 'Spot on! 42 - 17 = 25.', 'Borrow 1 ten so 2 becomes 12!', [{ color: 'land', text: '42 = 3 tens + 12 ones' }, { color: 'gold', text: '17 = 1 ten + 7 ones' }]),
          q('min-3-2', 'What is 53 - 28?', ['25', '35', '23', '33'], '25', '13 - 8 = 5 ones. Then 4 tens - 2 tens = 2 tens.', 'Great! 53 - 28 = 25.', 'Borrow 1 ten from 5 tens so 3 becomes 13.', [{ color: 'land', text: '53 = 4 tens + 13 ones' }, { color: 'gold', text: '28 = 2 tens + 8 ones' }]),
          q('min-3-3', 'What is 61 - 34?', ['27', '37', '33', '23'], '27', 'Borrow 1 ten: 11 - 4 = 7. Then 5 tens - 3 tens = 2 tens.', 'Spot on! 61 - 34 = 27.', '11 - 4 = 7!'),
          q('min-3-4', 'What is 74 - 29?', ['45', '55', '43', '53'], '45', '74 - 30 = 44, then add back 1 to get 45!', 'Clever! 74 - 29 = 45.', 'Try 14 - 9 = 5 and 6 tens - 2 tens.'),
          q('min-3-5', 'What is 80 - 46?', ['34', '44', '36', '46'], '34', 'Borrow 1 ten from 80: 10 - 6 = 4, and 7 tens - 4 tens = 3 tens.', 'Spot on! 80 - 46 = 34.', 'Turn 80 into 7 tens and 10 ones.', [{ color: 'land', text: '80 = 7 tens + 10 ones' }, { color: 'gold', text: '46 = 4 tens + 6 ones' }]),
        ],
      },
      {
        levelNumber: 4,
        title: 'Mountain Trails',
        subtitle: 'Take away word stories',
        questions: [
          q('min-4-1', 'A mountain goat had 52 berries and ate 19. How many left?', ['33', '37', '43', '23'], '33', '52 - 20 = 32, add 1 back = 33.', 'Spot on! 33 berries left.', 'Borrow 1 ten: 12 - 9 = 3.'),
          q('min-4-2', 'There were 65 birds on a cliff. 28 flew away. How many stayed?', ['37', '43', '47', '33'], '37', '15 - 8 = 7 ones, and 5 tens - 2 tens = 3 tens.', 'Well done! 37 birds stayed.', 'Check 15 - 8 = 7.'),
          q('min-4-3', 'Musa has 90 pebbles. He gives 37 to Neema. How many left?', ['53', '63', '57', '43'], '53', '10 - 7 = 3, and 8 - 3 = 5 tens.', 'Spot on! 53 pebbles left.', 'Borrow 1 ten from 9 tens.'),
          q('min-4-4', 'A trail is 71 metres long. Neema walked 45 metres. How much farther?', ['26', '34', '36', '24'], '26', '11 - 5 = 6, and 6 - 4 = 2 tens.', 'Awesome! 26 metres to go.', 'Borrow 1 ten so 1 becomes 11.'),
          q('min-4-5', '54 lanterns were lit, and 26 blew out. How many are still lit?', ['28', '32', '38', '22'], '28', '14 - 6 = 8, and 4 - 2 = 2 tens.', 'Spot on! 28 lanterns are still lit.', 'Check 14 - 6 = 8.'),
        ],
      },
      {
        levelNumber: 5,
        title: '3-Digit Subtraction',
        subtitle: 'Subtract big numbers',
        questions: [
          q('min-5-1', 'What is 358 - 124?', ['234', '224', '244', '134'], '234', '3-1=2 hundreds, 5-2=3 tens, 8-4=4 ones.', 'Spot on! 358 - 124 = 234.', 'Subtract each column from right to left.'),
          q('min-5-2', 'What is 462 - 135?', ['327', '337', '323', '227'], '327', '12 - 5 = 7. Tens: 5 - 3 = 2. Hundreds: 4 - 1 = 3.', 'Well done! 462 - 135 = 327.', 'Borrow 1 ten so 2 becomes 12.'),
          q('min-5-3', 'What is 500 - 150?', ['350', '450', '250', '300'], '350', '500 - 100 = 400, minus 50 = 350.', 'Spot on! 500 - 150 = 350.', 'Take away 100 first, then 50.'),
          q('min-5-4', 'What is 643 - 218?', ['425', '435', '423', '325'], '425', '13 - 8 = 5. Tens: 3 - 1 = 2. Hundreds: 6 - 2 = 4.', 'Spot on! 643 - 218 = 425.', 'Borrow 1 ten from 4 tens!'),
          q('min-5-5', 'What is 725 - 419?', ['306', '316', '206', '314'], '306', '15 - 9 = 6. Tens: 1 - 1 = 0. Hundreds: 7 - 4 = 3.', 'Brilliant! 725 - 419 = 306.', 'Remember 1 ten - 1 ten = 0 tens!'),
        ],
      },
    ],
    examQuestions: [
      q('min-exam-1', 'What is 63 - 27?', ['36', '44', '46', '34'], '36', 'Borrow 1 ten: 13 - 7 = 6, 5 - 2 = 3 tens.', 'Spot on! 63 - 27 = 36.', 'Borrow 1 ten from 6 tens!', undefined, 'Borrowing'),
      q('min-exam-2', 'What is 485 - 231?', ['254', '244', '256', '354'], '254', '8-3=5 tens, 5-1=4 ones, 4-2=2 hundreds.', 'Spot on! 485 - 231 = 254.', 'Subtract ones, tens, then hundreds.', undefined, '3-Digit'),
      q('min-exam-3', 'What is 100 - 48?', ['52', '62', '58', '42'], '52', '100 - 40 = 60, minus 8 = 52.', 'Well done! 100 - 48 = 52.', 'What adds to 48 to make 100?', undefined, 'Mental Maths'),
      q('min-exam-4', 'A cable car has 72 seats. 45 are full. How many empty?', ['27', '37', '33', '23'], '27', '12 - 5 = 7, and 6 - 4 = 2 tens.', 'Spot on! 27 empty seats.', 'Borrow 1 ten: 12 - 5 = 7.', undefined, 'Word Sum'),
      q('min-exam-5', 'What is 534 - 219?', ['315', '325', '313', '215'], '315', '14 - 9 = 5, 2 - 1 = 1 ten, 5 - 2 = 3 hundreds.', 'Spot on! 534 - 219 = 315.', 'Check 14 - 9 = 5.', undefined, '3-Digit'),
    ],
  },
  {
    id: 'times',
    order: 4,
    name: 'Times Table Forest',
    subtitle: 'Groups of 2, 3, 4, 5 & 10',
    icon: 'park',
    bgColorClass: 'bg-land-times',
    brickColorClass: 'bg-land-times',
    levels: [
      {
        levelNumber: 1,
        title: 'Groups of 2 & 10',
        subtitle: 'Pairs and tens',
        questions: [
          q('tim-1-1', 'What is 4 × 2?', ['6', '8', '10', '12'], '8', '4 groups of 2: 2 + 2 + 2 + 2 = 8.', 'Spot on! 4 × 2 = 8.', 'Count by 2s four times: 2, 4, 6, 8.'),
          q('tim-1-2', 'What is 6 × 10?', ['16', '50', '60', '70'], '60', '6 tens is 60!', 'Spot on! 6 × 10 = 60.', '6 groups of 10 makes 60.'),
          q('tim-1-3', '7 pairs of shoes. How many shoes?', ['9', '12', '14', '16'], '14', 'A pair is 2 shoes, so 7 × 2 = 14.', 'Well done! 14 shoes.', 'Count by 2s seven times.'),
          q('tim-1-4', 'What is 9 × 2?', ['16', '18', '20', '11'], '18', 'Double 9 is 9 + 9 = 18.', 'Spot on! 9 × 2 = 18.', 'Multiply by 2 means double it!'),
          q('tim-1-5', 'What is 8 × 10?', ['18', '70', '80', '90'], '80', '8 tens = 80.', 'Spot on! 8 × 10 = 80.', 'Add a 0 after 8 when multiplying by 10.'),
        ],
      },
      {
        levelNumber: 2,
        title: 'Fives in the Trees',
        subtitle: 'Multiply by 5',
        questions: [
          q('tim-2-1', 'What is 3 × 5?', ['10', '15', '20', '25'], '15', 'Count by 5s three times: 5, 10, 15.', 'Spot on! 3 × 5 = 15.', '5 + 5 + 5 = ?'),
          q('tim-2-2', 'What is 6 × 5?', ['25', '30', '35', '40'], '30', '5, 10, 15, 20, 25, 30!', 'Well done! 6 × 5 = 30.', 'Count six fingers by 5s.'),
          q('tim-2-3', '4 hands each have 5 fingers. How many fingers?', ['15', '20', '25', '9'], '20', '4 × 5 = 20.', 'Spot on! 20 fingers.', '5 + 5 + 5 + 5 = 20.'),
          q('tim-2-4', 'What is 7 × 5?', ['30', '35', '40', '45'], '35', '6 × 5 = 30, plus one more 5 is 35.', 'Spot on! 7 × 5 = 35.', 'Add 5 to 30!'),
          q('tim-2-5', 'What is 9 × 5?', ['40', '45', '50', '55'], '45', '10 × 5 = 50, minus one 5 is 45.', 'Brilliant! 9 × 5 = 45.', 'Multiples of 5 always end in 0 or 5.'),
        ],
      },
      {
        levelNumber: 3,
        title: 'Threes & Fours',
        subtitle: 'Groups of 3 and 4',
        questions: [
          q('tim-3-1', 'What is 4 × 3?', ['7', '9', '12', '15'], '12', 'Count by 3s four times: 3, 6, 9, 12.', 'Spot on! 4 × 3 = 12.', '3 + 3 + 3 + 3 = ?'),
          q('tim-3-2', 'What is 3 × 4?', ['7', '12', '14', '16'], '12', '3 × 4 is the same as 4 × 3!', 'Spot on! 3 × 4 = 12.', '4 + 4 + 4 = 12.'),
          q('tim-3-3', '5 stools each have 3 legs. How many legs?', ['12', '15', '18', '8'], '15', '5 × 3 = 15.', 'Spot on! 15 legs.', 'Count by 5s three times!'),
          q('tim-3-4', 'What is 6 × 4?', ['20', '24', '28', '10'], '24', 'Double 6 is 12; double 12 is 24!', 'Well done! 6 × 4 = 24.', 'Multiply by 4 = double twice!'),
          q('tim-3-5', 'What is 7 × 3?', ['18', '21', '24', '27'], '21', '6 × 3 = 18, plus 3 more = 21.', 'Spot on! 7 × 3 = 21.', 'Add 3 to 18.'),
        ],
      },
      {
        levelNumber: 4,
        title: 'Forest Arrays',
        subtitle: 'Rows and columns',
        questions: [
          q('tim-4-1', '4 rows of 5 pine trees. How many trees?', ['9', '16', '20', '25'], '20', '4 × 5 = 20.', 'Spot on! 20 pine trees.', 'Multiply rows × trees in each row.', undefined, undefined, { kind: 'array', rows: 4, cols: 5, label: '4 rows × 5 trees' }),
          q('tim-4-2', '3 rows of 6 flowers. How many flowers?', ['9', '15', '18', '21'], '18', '6 + 6 + 6 = 18.', 'Well done! 18 flowers.', 'Add 6 three times.', undefined, undefined, { kind: 'array', rows: 3, cols: 6, label: '3 rows × 6 flowers' }),
          q('tim-4-3', '8 × 4 = ?', ['28', '32', '36', '24'], '32', 'Double 8 = 16; double 16 = 32.', 'Spot on! 8 × 4 = 32.', '8 + 8 + 8 + 8 = 32.'),
          q('tim-4-4', 'What is 9 × 3?', ['24', '27', '30', '18'], '27', '10 × 3 = 30, minus 3 = 27.', 'Spot on! 9 × 3 = 27.', 'Count 3 less than 30!'),
          q('tim-4-5', '5 boxes with 4 acorns each. How many acorns?', ['9', '16', '20', '24'], '20', '5 × 4 = 20.', 'Spot on! 20 acorns.', 'Count by 5s four times.', undefined, undefined, { kind: 'array', rows: 5, cols: 4, label: '5 boxes × 4 acorns' }),
        ],
      },
      {
        levelNumber: 5,
        title: 'Forest Champions',
        subtitle: 'Mixed times tables',
        questions: [
          q('tim-5-1', 'What is 7 × 4?', ['24', '28', '32', '21'], '28', 'Double 7 = 14, double 14 = 28.', 'Spot on! 7 × 4 = 28.', 'Double 7 twice!'),
          q('tim-5-2', 'What is 8 × 5?', ['35', '40', '45', '50'], '40', 'Half of 8 is 4, times 10 is 40!', 'Spot on! 8 × 5 = 40.', 'Count by 5s eight times.'),
          q('tim-5-3', 'What is 9 × 4?', ['32', '36', '40', '27'], '36', '10 × 4 = 40, minus 4 = 36.', 'Awesome! 9 × 4 = 36.', 'Take 4 away from 40.'),
          q('tim-5-4', '6 × 3 = ?', ['15', '18', '21', '24'], '18', '6 + 6 + 6 = 18.', 'Spot on! 6 × 3 = 18.', '3 groups of 6 is 18.'),
          q('tim-5-5', 'What is 10 × 10?', ['20', '90', '100', '110'], '100', '10 tens make 1 hundred!', 'Spot on! 10 × 10 = 100.', 'Count by 10s ten times.'),
        ],
      },
    ],
    examQuestions: [
      q('tim-exam-1', 'What is 6 × 4?', ['20', '22', '24', '28'], '24', 'Double 6 = 12, double 12 = 24.', 'Spot on! 6 × 4 = 24.', '6 + 6 + 6 + 6.', undefined, '4 Times Table'),
      q('tim-exam-2', 'What is 7 × 5?', ['30', '35', '40', '25'], '35', 'Count by 5s seven times.', 'Spot on! 7 × 5 = 35.', 'Add 5 to 6 × 5 (30).', undefined, '5 Times Table'),
      q('tim-exam-3', '8 bicycles each have 2 wheels. Total wheels?', ['10', '14', '16', '18'], '16', '8 × 2 = 16.', 'Well done! 16 wheels.', 'Double 8!', undefined, 'Word Sum'),
      q('tim-exam-4', 'What is 9 × 3?', ['21', '24', '27', '30'], '27', '30 - 3 = 27.', 'Spot on! 9 × 3 = 27.', '10 × 3 minus 3.', undefined, '3 Times Table'),
      q('tim-exam-5', 'What is 5 × 10?', ['15', '40', '50', '60'], '50', '5 tens = 50.', 'Spot on! 5 × 10 = 50.', 'Five groups of ten.', undefined, '10 Times Table'),
    ],
  },
  {
    id: 'sharing',
    order: 5,
    name: 'Sharing Farm',
    subtitle: 'Fair shares & division',
    icon: 'agriculture',
    bgColorClass: 'bg-land-sharing',
    brickColorClass: 'bg-land-sharing',
    levels: [
      {
        levelNumber: 1,
        title: 'Sharing by 2',
        subtitle: 'Split equally in half',
        questions: [
          q('sha-1-1', 'Share 12 eggs equally between 2 baskets. How many in each?', ['4', '5', '6', '8'], '6', 'Half of 12 is 6 because 6 + 6 = 12.', 'Spot on! 12 ÷ 2 = 6 eggs.', 'What number doubled makes 12?'),
          q('sha-1-2', 'What is 16 ÷ 2?', ['6', '7', '8', '9'], '8', '8 × 2 = 16.', 'Well done! 16 ÷ 2 = 8.', 'Split 16 into 2 equal halves.'),
          q('sha-1-3', '10 carrots shared fairly between 2 rabbits:', ['2', '4', '5', '8'], '5', '10 ÷ 2 = 5.', 'Spot on! 5 carrots each.', '5 + 5 = 10!'),
          q('sha-1-4', 'What is 18 ÷ 2?', ['8', '9', '10', '6'], '9', '9 + 9 = 18.', 'Spot on! 18 ÷ 2 = 9.', 'Think: 2 × ? = 18.'),
          q('sha-1-5', 'Share 14 apples between 2 friends:', ['6', '7', '8', '12'], '7', '14 ÷ 2 = 7.', 'Spot on! 7 apples each.', '7 + 7 = 14.'),
        ],
      },
      {
        levelNumber: 2,
        title: 'Sharing by 5 & 10',
        subtitle: 'Fair groups of 5 and 10',
        questions: [
          q('sha-2-1', 'What is 25 ÷ 5?', ['4', '5', '6', '10'], '5', '5 × 5 = 25.', 'Spot on! 25 ÷ 5 = 5.', 'Count by 5s until you reach 25.'),
          q('sha-2-2', '40 seeds shared equally into 10 pots:', ['4', '5', '10', '30'], '4', '4 × 10 = 40.', 'Well done! 4 seeds per pot.', 'How many tens are in 40?'),
          q('sha-2-3', 'What is 35 ÷ 5?', ['5', '6', '7', '8'], '7', '7 × 5 = 35.', 'Spot on! 35 ÷ 5 = 7.', 'Count by 5s to 35!'),
          q('sha-2-4', '60 oranges packed in bags of 10. How many bags?', ['5', '6', '7', '10'], '6', '60 ÷ 10 = 6.', 'Spot on! 6 bags.', '6 tens make 60.'),
          q('sha-2-5', 'What is 45 ÷ 5?', ['7', '8', '9', '10'], '9', '9 × 5 = 45.', 'Spot on! 45 ÷ 5 = 9.', '50 ÷ 5 is 10, so 45 ÷ 5 is 9.'),
        ],
      },
      {
        levelNumber: 3,
        title: 'Sharing by 3 & 4',
        subtitle: 'Equal farm pens',
        questions: [
          q('sha-3-1', '12 goats put into 3 equal pens. How many in each pen?', ['3', '4', '6', '9'], '4', '3 × 4 = 12.', 'Spot on! 4 goats per pen.', 'Think: 3 × ? = 12.'),
          q('sha-3-2', 'What is 20 ÷ 4?', ['4', '5', '6', '10'], '5', '4 × 5 = 20.', 'Well done! 20 ÷ 4 = 5.', 'Count by 4s to 20: 4, 8, 12, 16, 20.'),
          q('sha-3-3', 'What is 18 ÷ 3?', ['4', '5', '6', '9'], '6', '3 × 6 = 18.', 'Spot on! 18 ÷ 3 = 6.', '3 groups of 6 make 18.'),
          q('sha-3-4', '24 chicks shared among 4 coops:', ['4', '5', '6', '8'], '6', '4 × 6 = 24.', 'Spot on! 6 chicks per coop.', 'Think: 4 × ? = 24.'),
          q('sha-3-5', 'What is 21 ÷ 3?', ['6', '7', '8', '9'], '7', '3 × 7 = 21.', 'Spot on! 21 ÷ 3 = 7.', 'Count by 3s to 21.'),
        ],
      },
      {
        levelNumber: 4,
        title: 'Grouping Stories',
        subtitle: 'How many boxes?',
        questions: [
          q('sha-4-1', '28 tomatoes packed 4 per tray. How many trays?', ['6', '7', '8', '9'], '7', '4 × 7 = 28.', 'Spot on! 7 trays.', '28 ÷ 4 = 7.'),
          q('sha-4-2', '30 yams shared equally among 5 stalls:', ['5', '6', '7', '10'], '6', '5 × 6 = 30.', 'Spot on! 6 yams per stall.', '30 ÷ 5 = 6.'),
          q('sha-4-3', '27 flowers put in 3 vases equally:', ['7', '8', '9', '10'], '9', '3 × 9 = 27.', 'Well done! 9 flowers per vase.', '27 ÷ 3 = ?'),
          q('sha-4-4', '32 pears shared among 4 baskets:', ['6', '7', '8', '9'], '8', '4 × 8 = 32.', 'Spot on! 8 pears per basket.', 'Half of 32 is 16; half of 16 is 8!'),
          q('sha-4-5', '50 corn cobs in bundles of 5. How many bundles?', ['5', '8', '10', '15'], '10', '5 × 10 = 50.', 'Spot on! 10 bundles.', '50 ÷ 5 = 10.'),
        ],
      },
      {
        levelNumber: 5,
        title: 'Fact Families',
        subtitle: 'Link × and ÷',
        questions: [
          q('sha-5-1', 'If 4 × 9 = 36, what is 36 ÷ 4?', ['4', '8', '9', '12'], '9', 'Multiply and divide are opposites! 36 ÷ 4 = 9.', 'Spot on! 36 ÷ 4 = 9.', 'Use the other number in 4 × 9 = 36.'),
          q('sha-5-2', 'What is 40 ÷ 5?', ['6', '7', '8', '9'], '8', '5 × 8 = 40.', 'Spot on! 40 ÷ 5 = 8.', 'Count by 5s to 40.'),
          q('sha-5-3', 'What is 24 ÷ 3?', ['6', '7', '8', '9'], '8', '3 × 8 = 24.', 'Well done! 24 ÷ 3 = 8.', 'Think: 3 × ? = 24.'),
          q('sha-5-4', 'What is 36 ÷ 4?', ['7', '8', '9', '10'], '9', '4 × 9 = 36.', 'Spot on! 36 ÷ 4 = 9.', '4 × 10 = 40, minus 4 is 36!'),
          q('sha-5-5', 'What is 90 ÷ 10?', ['8', '9', '10', '19'], '9', '9 tens make 90.', 'Spot on! 90 ÷ 10 = 9.', 'How many 10s are in 90?'),
        ],
      },
    ],
    examQuestions: [
      q('sha-exam-1', 'What is 28 ÷ 4?', ['6', '7', '8', '9'], '7', '4 × 7 = 28.', 'Spot on! 28 ÷ 4 = 7.', 'Think: 4 × ? = 28.', undefined, 'Division'),
      q('sha-exam-2', 'Share 35 mangoes among 5 friends:', ['5', '6', '7', '8'], '7', '5 × 7 = 35.', 'Spot on! 7 mangoes each.', 'Count by 5s to 35.', undefined, 'Fair Share'),
      q('sha-exam-3', 'What is 24 ÷ 3?', ['6', '7', '8', '9'], '8', '3 × 8 = 24.', 'Well done! 24 ÷ 3 = 8.', '3 groups of 8 make 24.', undefined, 'Division'),
      q('sha-exam-4', '70 eggs packed 10 per box. How many boxes?', ['6', '7', '8', '10'], '7', '7 × 10 = 70.', 'Spot on! 7 boxes.', 'How many tens in 70?', undefined, 'Word Sum'),
      q('sha-exam-5', 'What is 18 ÷ 2?', ['7', '8', '9', '10'], '9', '9 + 9 = 18.', 'Spot on! 18 ÷ 2 = 9.', 'Split 18 in half.', undefined, 'Halving'),
    ],
  },
  {
    id: 'fraction',
    order: 6,
    name: 'Fraction Bakery',
    subtitle: 'Halves, quarters & thirds',
    icon: 'pie_chart',
    bgColorClass: 'bg-land-fraction',
    brickColorClass: 'bg-land-fraction',
    levels: [
      {
        levelNumber: 1,
        title: 'Equal Parts & Halves',
        subtitle: 'Split into 2 equal pieces',
        questions: [
          q('fra-1-1', 'A pie is cut into 2 equal pieces. What is 1 piece called?', ['One third', 'One half', 'One quarter', 'One whole'], 'One half', '2 equal parts make halves: 1/2.', 'Spot on! One half (1/2).', '2 equal pieces = half!', undefined, undefined, { kind: 'fraction', numerator: 1, denominator: 2, label: '1 shaded out of 2 equal parts' }),
          q('fra-1-2', 'How many halves make 1 whole cake?', ['1', '2', '3', '4'], '2', 'Two halves put back together make 1 whole!', 'Spot on! 2 halves.', '2/2 = 1 whole.', undefined, undefined, { kind: 'fraction', numerator: 2, denominator: 2, label: '1 whole cake' }),
          q('fra-1-3', 'What is half of 12 cookies?', ['4', '5', '6', '8'], '6', '12 ÷ 2 = 6.', 'Well done! Half of 12 is 6.', 'Split 12 into 2 equal piles.'),
          q('fra-1-4', 'Which fraction means one half?', ['1/3', '1/2', '1/4', '2/4'], '1/2', '1 out of 2 equal parts is 1/2.', 'Spot on! 1/2.', 'Look for 2 on the bottom!', undefined, undefined, { kind: 'fraction', numerator: 1, denominator: 2 }),
          q('fra-1-5', 'What is half of 20 buns?', ['5', '8', '10', '12'], '10', '10 + 10 = 20.', 'Spot on! 10 buns.', '20 ÷ 2 = 10.'),
        ],
      },
      {
        levelNumber: 2,
        title: 'Quarters',
        subtitle: '4 equal slices',
        questions: [
          q('fra-2-1', 'A pizza is cut into 4 equal slices. What is 1 slice?', ['1/2', '1/3', '1/4', '4/1'], '1/4', '4 equal parts = quarters (1/4).', 'Spot on! 1/4 (one quarter).', 'Bottom number shows total equal parts (4).', undefined, undefined, { kind: 'fraction', numerator: 1, denominator: 4, label: '1 slice out of 4' }),
          q('fra-2-2', 'How many quarters make 1 whole loaf?', ['2', '3', '4', '8'], '4', '4 quarters (4/4) = 1 whole.', 'Spot on! 4 quarters.', 'Count all 4 equal slices.', undefined, undefined, { kind: 'fraction', numerator: 4, denominator: 4 }),
          q('fra-2-3', 'What is 1/4 of 16 muffins?', ['2', '4', '6', '8'], '4', 'Divide 16 by 4: 16 ÷ 4 = 4.', 'Well done! 1/4 of 16 is 4.', 'Share 16 equally into 4 boxes.'),
          q('fra-2-4', 'Neema eats 2 slices out of 4 equal slices. That is the same as:', ['1/4', '1/2', '1/3', '3/4'], '1/2', '2 out of 4 is half of the pizza!', 'Spot on! 2/4 = 1/2.', '2 is half of 4!', undefined, undefined, { kind: 'fraction', numerator: 2, denominator: 4, label: '2 out of 4 slices' }),
          q('fra-2-5', 'What is 1/4 of 20 scones?', ['4', '5', '6', '10'], '5', '20 ÷ 4 = 5.', 'Spot on! 5 scones.', '4 × 5 = 20.'),
        ],
      },
      {
        levelNumber: 3,
        title: 'Thirds',
        subtitle: '3 equal slices',
        questions: [
          q('fra-3-1', 'A bread roll is cut into 3 equal pieces. Each piece is:', ['1/2', '1/3', '1/4', '3/3'], '1/3', '3 equal parts = thirds (1/3).', 'Spot on! 1/3.', 'Look for 3 as the total parts.', undefined, undefined, { kind: 'fraction', numerator: 1, denominator: 3, label: '1 piece out of 3' }),
          q('fra-3-2', 'What is 1/3 of 12 tarts?', ['3', '4', '6', '9'], '4', '12 ÷ 3 = 4.', 'Spot on! 4 tarts.', '3 × 4 = 12.'),
          q('fra-3-3', 'What is 1/3 of 15 pies?', ['3', '5', '6', '10'], '5', '15 ÷ 3 = 5.', 'Well done! 5 pies.', '3 × 5 = 15.'),
          q('fra-3-4', 'A cake has 3 equal slices. Neema eats 2 slices. What fraction did she eat?', ['1/3', '2/3', '3/3', '1/2'], '2/3', '2 out of 3 slices is 2/3.', 'Spot on! 2/3.', 'Top number = slices eaten (2), bottom = total (3).', undefined, undefined, { kind: 'fraction', numerator: 2, denominator: 3, label: '2 out of 3 slices' }),
          q('fra-3-5', 'How many thirds make 1 whole?', ['2', '3', '4', '6'], '3', '3/3 = 1 whole.', 'Spot on! 3 thirds.', 'All 3 out of 3 pieces!'),
        ],
      },
      {
        levelNumber: 4,
        title: 'Comparing Fractions',
        subtitle: 'Which slice is bigger?',
        questions: [
          q('fra-4-1', 'Which is bigger: 1/2 of a cake or 1/4 of the same cake?', ['1/2', '1/4', 'They are equal', '1/8'], '1/2', 'Sharing with 2 people gives bigger pieces than sharing with 4!', 'Spot on! 1/2 is bigger than 1/4.', 'Fewer slices = bigger piece!'),
          q('fra-4-2', 'Which is smaller: 1/3 or 1/2?', ['1/2', '1/3', 'Equal', '2/2'], '1/3', 'Cutting into 3 pieces makes smaller slices than cutting into 2.', 'Spot on! 1/3 is smaller.', 'More equal pieces = smaller slice.'),
          q('fra-4-3', 'Which fraction is bigger: 3/4 or 1/4?', ['1/4', '3/4', 'Equal', '1/2'], '3/4', '3 slices out of 4 is more than 1 slice out of 4!', 'Well done! 3/4 is bigger.', 'Compare 3 slices vs 1 slice.', undefined, undefined, { kind: 'fraction', numerator: 3, denominator: 4, label: '3 out of 4 slices' }),
          q('fra-4-4', 'What is 1/2 + 1/2?', ['1/4', '2/4', '1 whole', '1/3'], '1 whole', 'Two halves together make 1 whole!', 'Spot on! 1/2 + 1/2 = 1 whole.', 'Put two half-cakes together.'),
          q('fra-4-5', 'If you eat 1/4 of a pie, how much is left?', ['1/4', '2/4', '3/4', '1/2'], '3/4', '4/4 minus 1/4 leaves 3/4.', 'Spot on! 3/4 is left.', '4 slices minus 1 slice = 3 slices.', undefined, undefined, { kind: 'fraction', numerator: 3, denominator: 4, label: 'Remaining pie slices' }),
        ],
      },
      {
        levelNumber: 5,
        title: 'Bakery Orders',
        subtitle: 'Fractions of a set',
        questions: [
          q('fra-5-1', 'What is 1/2 of 24 cupcakes?', ['8', '10', '12', '14'], '12', '24 ÷ 2 = 12.', 'Spot on! 12 cupcakes.', 'Half of 20 is 10, half of 4 is 2.'),
          q('fra-5-2', 'What is 1/4 of 24 cupcakes?', ['4', '6', '8', '12'], '6', '24 ÷ 4 = 6.', 'Spot on! 6 cupcakes.', '4 × 6 = 24.'),
          q('fra-5-3', 'What is 1/3 of 24 cupcakes?', ['6', '8', '9', '12'], '8', '24 ÷ 3 = 8.', 'Well done! 8 cupcakes.', '3 × 8 = 24.'),
          q('fra-5-4', 'What is 3/4 of 8 biscuits?', ['2', '4', '6', '8'], '6', '1/4 of 8 is 2, so 3/4 is 3 × 2 = 6.', 'Spot on! 6 biscuits.', 'Find 1/4 first (8 ÷ 4 = 2), then multiply by 3.'),
          q('fra-5-5', 'Which fraction equals 1 whole?', ['1/4', '2/3', '4/4', '3/4'], '4/4', 'When top and bottom are the same, you have all the parts = 1 whole!', 'Spot on! 4/4 = 1 whole.', 'All 4 pieces out of 4!'),
        ],
      },
    ],
    examQuestions: [
      q('fra-exam-1', 'What is 1/4 of 20 buns?', ['4', '5', '10', '15'], '5', '20 ÷ 4 = 5.', 'Spot on! 5 buns.', 'Divide 20 into 4 equal groups.', undefined, 'Unit Fractions'),
      q('fra-exam-2', 'Which slice is bigger: 1/2 or 1/3?', ['1/2', '1/3', 'Equal', '1/4'], '1/2', 'Cutting into 2 pieces gives bigger slices than 3.', 'Spot on! 1/2 is bigger.', 'Fewer slices means a bigger share.', undefined, 'Comparing'),
      q('fra-exam-3', 'A pie has 4 slices. Neema eats 1. What fraction is left?', ['1/4', '2/4', '3/4', '4/4'], '3/4', '4 - 1 = 3 slices left out of 4.', 'Well done! 3/4 is left.', 'Count the remaining slices out of 4.', undefined, 'Fractions'),
      q('fra-exam-4', 'What is 1/3 of 18 tarts?', ['3', '6', '9', '12'], '6', '18 ÷ 3 = 6.', 'Spot on! 6 tarts.', '3 × 6 = 18.', undefined, 'Thirds'),
      q('fra-exam-5', '2/4 of a cake is the same as:', ['1/3', '1/2', '3/4', '1 whole'], '1/2', '2 is half of 4.', 'Spot on! 2/4 = 1/2.', 'Think about 2 slices out of 4.', undefined, 'Equivalence'),
    ],
  },
  {
    id: 'naira',
    order: 7,
    name: 'Naira Market',
    subtitle: 'Counting Naira & change',
    icon: 'storefront',
    bgColorClass: 'bg-land-naira',
    brickColorClass: 'bg-land-naira',
    levels: [
      {
        levelNumber: 1,
        title: 'Naira Notes',
        subtitle: 'Add ₦50, ₦100 & ₦200',
        questions: [
          q('nai-1-1', 'You have one ₦100 note and one ₦50 note. How much money?', ['₦105', '₦150', '₦200', '₦250'], '₦150', '100 + 50 = 150.', 'Spot on! ₦150.', 'Add 100 and 50.', undefined, undefined, { kind: 'naira', notes: [100, 50] }),
          q('nai-1-2', 'Two ₦100 notes make how much?', ['₦100', '₦150', '₦200', '₦300'], '₦200', '100 + 100 = 200.', 'Well done! ₦200.', 'Count two hundreds.', undefined, undefined, { kind: 'naira', notes: [100, 100] }),
          q('nai-1-3', '₦200 + ₦50 + ₦20 = ?', ['₦250', '₦270', '₦300', '₦220'], '₦270', '200 + 50 = 250, plus 20 = 270.', 'Spot on! ₦270.', 'Add 50 + 20 = 70, then add 200.', undefined, undefined, { kind: 'naira', notes: [200, 50, 20] }),
          q('nai-1-4', 'How many ₦50 notes make ₦200?', ['2', '3', '4', '5'], '4', '50 + 50 = 100; 100 + 100 = 200 (that is 4 notes!).', 'Spot on! 4 notes.', 'Count by 50s: 50, 100, 150, 200.'),
          q('nai-1-5', 'What is ₦500 + ₦200?', ['₦600', '₦700', '₦800', '₦300'], '₦700', '5 hundreds + 2 hundreds = 7 hundreds.', 'Spot on! ₦700.', '5 + 2 = 7!', undefined, undefined, { kind: 'naira', notes: [500, 200] }),
        ],
      },
      {
        levelNumber: 2,
        title: 'Market Shopping',
        subtitle: 'Total cost of two items',
        questions: [
          q('nai-2-1', 'A pencil costs ₦45 and an eraser costs ₦30. Total cost?', ['₦65', '₦75', '₦85', '₦15'], '₦75', '45 + 30 = 75.', 'Spot on! ₦75.', 'Add 3 tens to 45.'),
          q('nai-2-2', 'An orange is ₦80 and a banana is ₦60. How much altogether?', ['₦120', '₦140', '₦150', '₦20'], '₦140', '80 + 60 = 140.', 'Well done! ₦140.', '8 + 6 = 14 tens = 140.'),
          q('nai-2-3', 'A notebook costs ₦150 and a ruler costs ₦50. Total?', ['₦100', '₦200', '₦250', '₦180'], '₦200', '150 + 50 = 200.', 'Spot on! ₦200.', '50 + 50 makes another 100.'),
          q('nai-2-4', 'A meat pie is ₦250 and juice is ₦150. How much?', ['₦300', '₦350', '₦400', '₦450'], '₦400', '200 + 100 = 300, and 50 + 50 = 100. 300 + 100 = 400.', 'Spot on! ₦400.', 'Add the 50s first to make 100!'),
          q('nai-2-5', 'Two mangoes cost ₦75 each. What is ₦75 + ₦75?', ['₦140', '₦150', '₦160', '₦125'], '₦150', '70 + 70 = 140, and 5 + 5 = 10. 140 + 10 = 150.', 'Spot on! ₦150.', 'Double 75!'),
        ],
      },
      {
        levelNumber: 3,
        title: 'Getting Change',
        subtitle: 'Subtract from ₦100 & ₦500',
        questions: [
          q('nai-3-1', 'You pay ₦100 for a ₦65 sweet. What is your change?', ['₦25', '₦35', '₦45', '₦165'], '₦35', '100 - 60 = 40, minus 5 = 35.', 'Spot on! ₦35 change.', 'Count up from 65 to 100!'),
          q('nai-3-2', 'You pay ₦200 for a ₦120 book. Change?', ['₦60', '₦80', '₦90', '₦100'], '₦80', '200 - 120 = 80.', 'Well done! ₦80 change.', '120 + 80 = 200.'),
          q('nai-3-3', 'You pay ₦500 for a ₦350 ball. Change?', ['₦100', '₦150', '₦250', '₦50'], '₦150', '500 - 300 = 200, minus 50 = 150.', 'Spot on! ₦150 change.', '350 + 150 = 500.'),
          q('nai-3-4', 'You pay ₦100 for a ₦40 badge. Change?', ['₦40', '₦50', '₦60', '₦70'], '₦60', '100 - 40 = 60.', 'Spot on! ₦60 change.', '10 tens minus 4 tens = 6 tens.'),
          q('nai-3-5', 'You pay ₦500 for a ₦280 cap. Change?', ['₦120', '₦220', '₦280', '₦320'], '₦220', '500 - 200 = 300, minus 80 = 220.', 'Awesome! ₦220 change.', '280 + 20 = 300, then + 200 = 500.'),
        ],
      },
      {
        levelNumber: 4,
        title: 'Comparing Prices',
        subtitle: 'Enough money or more?',
        questions: [
          q('nai-4-1', 'Neema has ₦300. A toy costs ₦240. How much will she have left?', ['₦40', '₦60', '₦80', '₦160'], '₦60', '300 - 240 = 60.', 'Spot on! ₦60 left.', 'Count up from 240 to 300.'),
          q('nai-4-2', 'Which costs more: 3 pens at ₦40 each, or 1 book at ₦100?', ['3 pens', '1 book', 'Same price', 'Cannot tell'], '3 pens', '3 × ₦40 = ₦120, which is more than ₦100!', 'Spot on! 3 pens cost ₦120.', 'Calculate 3 × 40 first.'),
          q('nai-4-3', '₦1,000 is the same as how many ₦500 notes?', ['1', '2', '4', '5'], '2', '500 + 500 = 1,000.', 'Well done! Two ₦500 notes.', 'Double 500 makes 1,000.'),
          q('nai-4-4', 'Tobi has ₦180. He wants a ₦250 game. How much more does he need?', ['₦50', '₦70', '₦80', '₦130'], '₦70', '180 + 20 = 200, plus 50 = 250. 20 + 50 = 70!', 'Spot on! ₦70 more.', 'Find 250 - 180.'),
          q('nai-4-5', '4 stickers cost ₦25 each. Total cost?', ['₦75', '₦100', '₦125', '₦50'], '₦100', '25 + 25 = 50, and 50 + 50 = 100.', 'Spot on! ₦100.', '4 quarters of 100 make 100!'),
        ],
      },
      {
        levelNumber: 5,
        title: 'Market Boss',
        subtitle: 'Multi-step Naira problems',
        questions: [
          q('nai-5-1', 'Buy bread (₦250) and milk (₦150). Pay with ₦500. Change?', ['₦50', '₦100', '₦150', '₦200'], '₦100', '250 + 150 = 400. 500 - 400 = 100.', 'Spot on! ₦100 change.', 'Add the two items first, then subtract from ₦500.'),
          q('nai-5-2', 'Two ₦200 notes and three ₦50 notes equal:', ['₦450', '₦500', '₦550', '₦600'], '₦550', '200 + 200 = 400. 50 + 50 + 50 = 150. 400 + 150 = 550.', 'Well done! ₦550.', 'Add the ₦200 notes, then the ₦50 notes.'),
          q('nai-5-3', 'A mango is ₦60. How much do 5 mangoes cost?', ['₦250', '₦300', '₦350', '₦110'], '₦300', '5 × 6 = 30, so 5 × 60 = 300.', 'Spot on! ₦300.', 'Multiply 5 × 6 tens.'),
          q('nai-5-4', '₦1,000 - ₦650 = ?', ['₦250', '₦350', '₦450', '₦300'], '₦350', '650 + 50 = 700, plus 300 = 1,000.', 'Spot on! ₦350.', 'Count up from 650 to 1,000!'),
          q('nai-5-5', 'Share ₦400 equally among 4 cousins:', ['₦50', '₦100', '₦150', '₦200'], '₦100', '400 ÷ 4 = 100.', 'Spot on! ₦100 each.', '4 × 100 = 400.'),
        ],
      },
    ],
    examQuestions: [
      q('nai-exam-1', 'You pay ₦500 for a ₦320 shirt. Change?', ['₦160', '₦180', '₦220', '₦280'], '₦180', '320 + 80 = 400, plus 100 = 500.', 'Spot on! ₦180 change.', 'Find 500 - 320.', undefined, 'Change'),
      q('nai-exam-2', 'What is ₦250 + ₦150 + ₦100?', ['₦400', '₦450', '₦500', '₦550'], '₦500', '250 + 150 = 400, plus 100 = 500.', 'Spot on! ₦500.', 'Add 250 + 150 first.', undefined, 'Adding Money'),
      q('nai-exam-3', 'How many ₦100 notes make ₦1,000?', ['5', '10', '20', '100'], '10', '10 hundreds = 1,000.', 'Well done! 10 notes.', 'Count by 100s to 1,000.', undefined, 'Notes'),
      q('nai-exam-4', '3 apples cost ₦70 each. Total cost?', ['₦140', '₦210', '₦240', '₦100'], '₦210', '3 × 7 = 21, so 3 × 70 = 210.', 'Spot on! ₦210.', '70 + 70 + 70 = ?', undefined, 'Shopping'),
      q('nai-exam-5', 'Buy a ₦140 juice and ₦160 snack. Pay ₦500. Change?', ['₦100', '₦200', '₦250', '₦300'], '₦200', '140 + 160 = 300. 500 - 300 = 200.', 'Spot on! ₦200 change.', 'Add 140 + 160 first!', undefined, 'Word Sum'),
    ],
  },
  {
    id: 'clock',
    order: 8,
    name: 'Clock Tower',
    subtitle: 'Telling time & calendars',
    icon: 'schedule',
    bgColorClass: 'bg-land-clock',
    brickColorClass: 'bg-land-clock',
    levels: [
      {
        levelNumber: 1,
        title: "O'Clock & Half Past",
        subtitle: 'Hour and minute hands',
        questions: [
          q('clo-1-1', 'When the minute hand points to 12 and the hour hand points to 4, what time is it?', ['12:04', '4:00', '4:30', '4:12'], '4:00', 'Minute hand on 12 means o’clock!', 'Spot on! It is 4:00.', 'Check the hour hand (4) and 12 = o’clock.', undefined, undefined, { kind: 'clock', hours: 4, minutes: 0 }),
          q('clo-1-2', 'How many minutes are in 1 hour?', ['30', '45', '60', '100'], '60', 'One full turn of the minute hand takes 60 minutes.', 'Spot on! 60 minutes.', 'Think about 12 fives around the clock!'),
          q('clo-1-3', 'What time is half past 7?', ['7:15', '7:30', '7:45', '8:30'], '7:30', 'Half of 60 minutes is 30 minutes.', 'Well done! 7:30.', 'Half past means 30 minutes after the hour.', undefined, undefined, { kind: 'clock', hours: 7, minutes: 30 }),
          q('clo-1-4', 'At half past 2, which number does the minute hand point to?', ['2', '3', '6', '12'], '6', 'Halfway around the clock is at 6 (30 minutes).', 'Spot on! It points to 6.', '6 is at the bottom of the clock!', undefined, undefined, { kind: 'clock', hours: 2, minutes: 30 }),
          q('clo-1-5', 'School starts at 8:00. One hour later, what time is it?', ['7:00', '8:30', '9:00', '10:00'], '9:00', '8 + 1 = 9.', 'Spot on! 9:00.', 'Add 1 hour to 8:00.', undefined, undefined, { kind: 'clock', hours: 8, minutes: 0 }),
        ],
      },
      {
        levelNumber: 2,
        title: 'Quarter Past & To',
        subtitle: '15-minute steps',
        questions: [
          q('clo-2-1', 'How many minutes is quarter of an hour?', ['10', '15', '20', '30'], '15', '60 ÷ 4 = 15 minutes.', 'Spot on! 15 minutes.', 'Quarter means 1/4 of 60.'),
          q('clo-2-2', 'What is quarter past 5?', ['5:05', '5:15', '5:30', '5:45'], '5:15', 'Quarter past = 15 minutes past the hour.', 'Well done! 5:15.', 'Past 5 means 5 hours and 15 minutes.', undefined, undefined, { kind: 'clock', hours: 5, minutes: 15 }),
          q('clo-2-3', 'What is quarter to 9?', ['8:15', '8:45', '9:15', '9:45'], '8:45', '15 minutes before 9:00 is 8:45!', 'Spot on! 8:45.', 'It is not 9:00 yet—it is 15 minutes before 9!', undefined, undefined, { kind: 'clock', hours: 8, minutes: 45 }),
          q('clo-2-4', 'At quarter past 3, the minute hand points to:', ['3', '6', '9', '12'], '3', '3 × 5 = 15 minutes.', 'Spot on! Points to 3.', 'Count by 5s: 1(5), 2(10), 3(15).', undefined, undefined, { kind: 'clock', hours: 3, minutes: 15 }),
          q('clo-2-5', 'At quarter to 6, the minute hand points to:', ['3', '6', '9', '12'], '9', '9 × 5 = 45 minutes.', 'Spot on! Points to 9.', '9 is 15 minutes before 12.', undefined, undefined, { kind: 'clock', hours: 5, minutes: 45 }),
        ],
      },
      {
        levelNumber: 3,
        title: 'Elapsed Time',
        subtitle: 'How long did it take?',
        questions: [
          q('clo-3-1', 'Maths starts at 9:00 and ends at 9:45. How long is the lesson?', ['30 mins', '45 mins', '50 mins', '60 mins'], '45 mins', 'From :00 to :45 is 45 minutes.', 'Spot on! 45 minutes.', 'Count the minutes from 9:00 to 9:45.'),
          q('clo-3-2', 'Break begins at 10:15 and lasts 30 minutes. When does it end?', ['10:30', '10:45', '11:00', '11:15'], '10:45', '15 + 30 = 45 minutes.', 'Spot on! 10:45.', 'Add 30 minutes to 15 minutes.'),
          q('clo-3-3', 'A bus leaves at 2:30 and arrives at 4:00. How long is the trip?', ['1 hour', '1 hr 30 mins', '2 hours', '45 mins'], '1 hr 30 mins', '2:30 to 3:30 is 1 hour; 3:30 to 4:00 is 30 minutes.', 'Well done! 1 hr 30 mins.', 'Count 1 hour first, then the extra minutes.'),
          q('clo-3-4', 'Neema reads from 5:10 to 5:35. How many minutes?', ['15', '20', '25', '35'], '25', '35 - 10 = 25 minutes.', 'Spot on! 25 minutes.', 'Subtract 10 from 35.'),
          q('clo-3-5', '2 hours after 11:00 AM is:', ['1:00 PM', '12:00 PM', '2:00 PM', '10:00 AM'], '1:00 PM', '11 -> 12 (1 hour) -> 1:00 PM (2 hours).', 'Spot on! 1:00 PM.', 'After 12 noon comes 1:00 PM!'),
        ],
      },
      {
        levelNumber: 4,
        title: 'Days & Weeks',
        subtitle: 'Calendar rhythm',
        questions: [
          q('clo-4-1', 'How many days are in 1 week?', ['5', '6', '7', '10'], '7', 'Monday to Sunday is 7 days!', 'Spot on! 7 days.', 'Count Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday.'),
          q('clo-4-2', 'How many days are in 3 weeks?', ['14', '21', '28', '30'], '21', '3 × 7 = 21 days.', 'Well done! 21 days.', '7 + 7 + 7 = 21.'),
          q('clo-4-3', 'If today is Wednesday, what day is 2 days later?', ['Thursday', 'Friday', 'Saturday', 'Tuesday'], 'Friday', 'Wednesday -> Thursday (1) -> Friday (2).', 'Spot on! Friday.', 'Count two days forward from Wednesday.'),
          q('clo-4-4', 'How many hours are in 1 whole day?', ['12', '24', '30', '60'], '24', '12 hours AM + 12 hours PM = 24 hours.', 'Spot on! 24 hours.', 'The clock goes around twice in 1 day.'),
          q('clo-4-5', 'Which day comes right before Monday?', ['Friday', 'Saturday', 'Sunday', 'Tuesday'], 'Sunday', 'Sunday is the last day before Monday starts.', 'Spot on! Sunday.', 'Think of the weekend days!'),
        ],
      },
      {
        levelNumber: 5,
        title: 'Months & Year',
        subtitle: 'Seasons and calendars',
        questions: [
          q('clo-5-1', 'How many months are in 1 year?', ['10', '12', '24', '52'], '12', 'January to December is 12 months.', 'Spot on! 12 months.', 'Count from January to December.'),
          q('clo-5-2', 'Which month has 28 days (or 29 in a leap year)?', ['January', 'February', 'April', 'June'], 'February', 'February is the shortest month!', 'Well done! February.', 'It is the second month of the year.'),
          q('clo-5-3', 'Which month comes right after August?', ['July', 'September', 'October', 'November'], 'September', 'July, August, September, October.', 'Spot on! September.', 'Recite the months after July.'),
          q('clo-5-4', 'April, June, September, and November each have how many days?', ['28', '30', '31', '32'], '30', 'Thirty days hath September, April, June, and November!', 'Spot on! 30 days.', 'Remember the rhyme: Thirty days hath September...'),
          q('clo-5-5', 'How many months are in half a year?', ['4', '5', '6', '12'], '6', 'Half of 12 is 6.', 'Spot on! 6 months.', '12 ÷ 2 = 6.'),
        ],
      },
    ],
    examQuestions: [
      q('clo-exam-1', 'What time is quarter past 6?', ['6:05', '6:15', '6:30', '6:45'], '6:15', 'Quarter past = 15 minutes after the hour.', 'Spot on! 6:15.', 'Quarter of an hour is 15 minutes.', undefined, 'Telling Time'),
      q('clo-exam-2', 'How many minutes are in 1 hour?', ['30', '45', '60', '100'], '60', '60 minutes = 1 hour.', 'Spot on! 60 minutes.', 'Think of 12 × 5 minutes.', undefined, 'Units of Time'),
      q('clo-exam-3', 'A cartoon starts at 4:15 and ends at 4:50. How long is it?', ['25 mins', '30 mins', '35 mins', '45 mins'], '35 mins', '50 - 15 = 35 minutes.', 'Well done! 35 minutes.', 'Subtract 15 from 50.', undefined, 'Elapsed Time'),
      q('clo-exam-4', 'How many days are in 2 weeks?', ['7', '10', '14', '21'], '14', '2 × 7 = 14 days.', 'Spot on! 14 days.', '1 week has 7 days.', undefined, 'Calendars'),
      q('clo-exam-5', 'What time is 15 minutes before 3:00?', ['2:15', '2:30', '2:45', '3:15'], '2:45', '60 - 15 = 45 minutes into hour 2.', 'Spot on! 2:45.', 'It is quarter to 3!', undefined, 'Telling Time'),
    ],
  },
  {
    id: 'measuring',
    order: 9,
    name: 'Measuring Workshop',
    subtitle: 'Length, weight & litres',
    icon: 'straighten',
    bgColorClass: 'bg-land-measuring',
    brickColorClass: 'bg-land-measuring',
    levels: [
      {
        levelNumber: 1,
        title: 'Centimetres & Metres',
        subtitle: 'Measuring length',
        questions: [
          q('mea-1-1', 'How many centimetres (cm) are in 1 metre (m)?', ['10', '50', '100', '1000'], '100', 'Centi means 100! 1 m = 100 cm.', 'Spot on! 100 cm.', 'Think: centipede = 100 legs, 1 m = 100 cm.'),
          q('mea-1-2', 'Which unit is best to measure the length of a pencil?', ['Kilometres', 'Metres', 'Centimetres', 'Litres'], 'Centimetres', 'A pencil is small, around 15 cm long.', 'Well done! Centimetres.', 'Metres are too big for a pencil!'),
          q('mea-1-3', 'A ribbon is 45 cm long and another is 35 cm long. Total length?', ['70 cm', '80 cm', '90 cm', '10 cm'], '80 cm', '45 + 35 = 80 cm.', 'Spot on! 80 cm.', 'Add 40 + 30 = 70, and 5 + 5 = 10.'),
          q('mea-1-4', 'A plank is 2 m long. How many centimetres is that?', ['20 cm', '100 cm', '200 cm', '2000 cm'], '200 cm', '2 × 100 cm = 200 cm.', 'Spot on! 200 cm.', '1 m = 100 cm, so 2 m = 200 cm.'),
          q('mea-1-5', 'Which is longer: 150 cm or 1 m?', ['150 cm', '1 m', 'Equal', '100 cm'], '150 cm', '1 m is 100 cm, and 150 cm is more than 100 cm.', 'Spot on! 150 cm is longer.', 'Change 1 m into 100 cm to compare.'),
        ],
      },
      {
        levelNumber: 2,
        title: 'Kilometres',
        subtitle: 'Long journeys',
        questions: [
          q('mea-2-1', 'How many metres (m) are in 1 kilometre (km)?', ['10', '100', '500', '1000'], '1000', 'Kilo means 1,000! 1 km = 1,000 m.', 'Spot on! 1,000 m.', 'Kilo = thousand!'),
          q('mea-2-2', 'Which unit measures the distance between two cities?', ['cm', 'm', 'km', 'g'], 'km', 'Long road trips are measured in kilometres (km).', 'Spot on! km.', 'Cities are many thousands of metres apart!'),
          q('mea-2-3', 'A runner runs 3 km on Monday and 4 km on Tuesday. Total distance?', ['1 km', '7 km', '12 km', '34 km'], '7 km', '3 + 4 = 7 km.', 'Well done! 7 km.', 'Add 3 and 4.'),
          q('mea-2-4', 'Half a kilometre is how many metres?', ['100 m', '250 m', '500 m', '1000 m'], '500 m', 'Half of 1,000 m is 500 m.', 'Spot on! 500 m.', '1,000 ÷ 2 = 500.'),
          q('mea-2-5', 'A track is 400 m around. How far is 2 laps?', ['600 m', '800 m', '1000 m', '200 m'], '800 m', '400 + 400 = 800 m.', 'Spot on! 800 m.', 'Double 400!'),
        ],
      },
      {
        levelNumber: 3,
        title: 'Grams & Kilograms',
        subtitle: 'Measuring weight',
        questions: [
          q('mea-3-1', 'How many grams (g) are in 1 kilogram (kg)?', ['100', '500', '1000', '10000'], '1000', 'Kilo means 1,000! 1 kg = 1,000 g.', 'Spot on! 1,000 g.', 'Just like 1 km = 1,000 m!'),
          q('mea-3-2', 'Which is heavier: a 2 kg yam or a 500 g mango?', ['2 kg yam', '500 g mango', 'Equal', '100 g'], '2 kg yam', '2 kg = 2,000 g, which is much heavier than 500 g.', 'Spot on! 2 kg yam.', 'Change 2 kg into 2,000 g!'),
          q('mea-3-3', 'A bag of rice is 5 kg and beans are 3 kg. Total weight?', ['2 kg', '8 kg', '15 kg', '53 kg'], '8 kg', '5 + 3 = 8 kg.', 'Well done! 8 kg.', 'Add 5 and 3.'),
          q('mea-3-4', 'Half a kilogram is how many grams?', ['50 g', '250 g', '500 g', '1000 g'], '500 g', 'Half of 1,000 g = 500 g.', 'Spot on! 500 g.', '1,000 ÷ 2 = 500.'),
          q('mea-3-5', 'A feather is best weighed in:', ['Kilograms', 'Grams', 'Litres', 'Metres'], 'Grams', 'Very light things are weighed in grams (g).', 'Spot on! Grams.', 'Kilograms are for heavy things!'),
        ],
      },
      {
        levelNumber: 4,
        title: 'Litres & Millilitres',
        subtitle: 'Measuring liquids',
        questions: [
          q('mea-4-1', 'How many millilitres (mL) are in 1 litre (L)?', ['10', '100', '500', '1000'], '1000', 'Milli means thousandth! 1 L = 1,000 mL.', 'Spot on! 1,000 mL.', '1 litre holds 1,000 millilitres.'),
          q('mea-4-2', 'A jug holds 2 L of water. How many millilitres is that?', ['200 mL', '500 mL', '1000 mL', '2000 mL'], '2000 mL', '2 × 1,000 mL = 2,000 mL.', 'Well done! 2,000 mL.', 'Multiply 2 by 1,000.'),
          q('mea-4-3', 'A bucket holds 10 L. You pour out 4 L. How much is left?', ['4 L', '6 L', '10 L', '14 L'], '6 L', '10 - 4 = 6 L.', 'Spot on! 6 L left.', 'Subtract 4 from 10.'),
          q('mea-4-4', 'What is half of 1 litre in millilitres?', ['250 mL', '500 mL', '750 mL', '100 mL'], '500 mL', 'Half of 1,000 mL is 500 mL.', 'Spot on! 500 mL.', '1,000 ÷ 2 = 500.'),
          q('mea-4-5', 'Which holds more: a spoon (5 mL) or a bottle (1 L)?', ['Spoon', 'Bottle', 'Equal', 'Neither'], 'Bottle', '1 L = 1,000 mL, much more than 5 mL!', 'Spot on! The bottle.', 'Compare 5 mL and 1,000 mL.'),
        ],
      },
      {
        levelNumber: 5,
        title: 'Perimeter Practice',
        subtitle: 'Distance around shapes',
        questions: [
          q('mea-5-1', 'A square has sides of 5 cm. What is its perimeter?', ['10 cm', '15 cm', '20 cm', '25 cm'], '20 cm', 'Perimeter = all 4 sides added: 5 + 5 + 5 + 5 = 20 cm.', 'Spot on! 20 cm.', 'A square has 4 equal sides!'),
          q('mea-5-2', 'A rectangle is 6 cm long and 3 cm wide. Perimeter?', ['9 cm', '12 cm', '18 cm', '24 cm'], '18 cm', 'Add all 4 sides: 6 + 3 + 6 + 3 = 18 cm.', 'Well done! 18 cm.', 'Don’t forget all 4 sides of the rectangle!'),
          q('mea-5-3', 'A triangle has sides 4 cm, 5 cm, and 6 cm. Perimeter?', ['12 cm', '15 cm', '18 cm', '20 cm'], '15 cm', '4 + 5 + 6 = 15 cm.', 'Spot on! 15 cm.', 'Add the 3 sides together.'),
          q('mea-5-4', 'A square garden has a perimeter of 24 m. How long is 1 side?', ['4 m', '6 m', '8 m', '12 m'], '6 m', '24 ÷ 4 = 6 m.', 'Spot on! 6 m.', 'Divide 24 by 4 equal sides.'),
          q('mea-5-5', '1 m 25 cm is how many centimetres in total?', ['35 cm', '125 cm', '250 cm', '1025 cm'], '125 cm', '1 m = 100 cm, plus 25 cm = 125 cm.', 'Spot on! 125 cm.', '100 + 25 = 125.'),
        ],
      },
    ],
    examQuestions: [
      q('mea-exam-1', 'How many centimetres are in 3 metres?', ['30 cm', '100 cm', '300 cm', '3000 cm'], '300 cm', '3 × 100 cm = 300 cm.', 'Spot on! 300 cm.', '1 m = 100 cm.', undefined, 'Length'),
      q('mea-exam-2', 'What is half a kilogram in grams?', ['250 g', '500 g', '750 g', '1000 g'], '500 g', 'Half of 1,000 g = 500 g.', 'Spot on! 500 g.', '1 kg = 1,000 g.', undefined, 'Weight'),
      q('mea-exam-3', 'A square has sides of 7 cm. What is its perimeter?', ['14 cm', '21 cm', '28 cm', '49 cm'], '28 cm', '7 + 7 + 7 + 7 = 28 cm.', 'Well done! 28 cm.', '4 equal sides of 7 cm.', undefined, 'Perimeter'),
      q('mea-exam-4', 'A jug has 1 L of juice. You drink 300 mL. How much is left?', ['500 mL', '600 mL', '700 mL', '800 mL'], '700 mL', '1,000 mL - 300 mL = 700 mL.', 'Spot on! 700 mL.', 'Change 1 L to 1,000 mL first.', undefined, 'Capacity'),
      q('mea-exam-5', 'How many metres are in 1 kilometre?', ['10 m', '100 m', '500 m', '1000 m'], '1000 m', 'Kilo means 1,000!', 'Spot on! 1,000 m.', '1 km = 1,000 m.', undefined, 'Distance'),
    ],
  },
  {
    id: 'shape',
    order: 10,
    name: 'Shape & Chart Palace',
    subtitle: '2D, 3D shapes & bar charts',
    icon: 'category',
    bgColorClass: 'bg-land-shape',
    brickColorClass: 'bg-land-shape',
    levels: [
      {
        levelNumber: 1,
        title: '2D Flat Shapes',
        subtitle: 'Sides and corners',
        questions: [
          q('shp-1-1', 'How many sides does a triangle have?', ['2', '3', '4', '5'], '3', 'Tri means three! Like a tricycle.', 'Spot on! 3 sides.', 'Count the sides of a triangle.', undefined, undefined, { kind: 'shape', shape: 'triangle' }),
          q('shp-1-2', 'How many sides does a pentagon have?', ['4', '5', '6', '8'], '5', 'Penta means 5!', 'Well done! 5 sides.', 'Pentagon = 5, Hexagon = 6.', undefined, undefined, { kind: 'shape', shape: 'pentagon' }),
          q('shp-1-3', 'How many sides does a hexagon have?', ['5', '6', '7', '8'], '6', 'Hex has an X like six!', 'Spot on! 6 sides.', 'Hexagon = 6 sides.', undefined, undefined, { kind: 'shape', shape: 'hexagon' }),
          q('shp-1-4', 'Which shape has 4 equal sides and 4 square corners?', ['Triangle', 'Circle', 'Square', 'Oval'], 'Square', 'A square has 4 equal sides and 4 right angles.', 'Spot on! A square.', 'All 4 sides must be the exact same length!', undefined, undefined, { kind: 'shape', shape: 'square' }),
          q('shp-1-5', 'How many straight sides does a circle have?', ['0', '1', '2', '4'], '0', 'A circle is curved all the way around—no straight sides!', 'Spot on! 0 straight sides.', 'Does a circle have any corners or straight lines?', undefined, undefined, { kind: 'shape', shape: 'circle' }),
        ],
      },
      {
        levelNumber: 2,
        title: '3D Solid Shapes',
        subtitle: 'Cubes, spheres & cones',
        questions: [
          q('shp-2-1', 'Which 3D shape looks like a football?', ['Cube', 'Cone', 'Sphere', 'Cylinder'], 'Sphere', 'A sphere is round like a ball.', 'Spot on! A sphere.', 'Balls are spheres!'),
          q('shp-2-2', 'How many flat faces does a cube have?', ['4', '6', '8', '12'], '6', 'Think of a dice: numbers 1 to 6 are on its 6 faces!', 'Well done! 6 faces.', 'Top, bottom, front, back, left, right = 6.'),
          q('shp-2-3', 'Which shape looks like a tin of milk?', ['Cone', 'Cube', 'Cylinder', 'Pyramid'], 'Cylinder', 'A cylinder has 2 flat circles and 1 curved side.', 'Spot on! A cylinder.', 'Cans and drums are cylinders!'),
          q('shp-2-4', 'An ice cream cone has 1 flat circle base and 1 point. It is a:', ['Sphere', 'Cube', 'Cone', 'Cuboid'], 'Cone', 'It is named right in the question—a cone!', 'Spot on! A cone.', '1 flat circle + 1 point = cone.'),
          q('shp-2-5', 'A cereal box is an example of a:', ['Cuboid', 'Sphere', 'Cone', 'Triangle'], 'Cuboid', 'A box with rectangular faces is a cuboid.', 'Spot on! A cuboid.', 'Its faces are rectangles!'),
        ],
      },
      {
        levelNumber: 3,
        title: 'Lines of Symmetry',
        subtitle: 'Mirror halves',
        questions: [
          q('shp-3-1', 'When you fold a shape and both halves match exactly, the fold is a:', ['Line of symmetry', 'Corner', 'Perimeter', 'Edge'], 'Line of symmetry', 'Both sides look like mirror twins!', 'Spot on! Line of symmetry.', 'Think of butterfly wings like Mimi’s!', undefined, undefined, { kind: 'shape', shape: 'square', showSymmetry: true }),
          q('shp-3-2', 'How many lines of symmetry does a square have?', ['1', '2', '4', '6'], '4', 'Up-down, left-right, and 2 diagonal folds!', 'Well done! 4 lines.', 'Count horizontal, vertical, and two diagonals.', undefined, undefined, { kind: 'shape', shape: 'square', showSymmetry: true }),
          q('shp-3-3', 'Which letter has a vertical line of symmetry: A, F, G, J?', ['A', 'F', 'G', 'J'], 'A', 'Fold A down the middle and both sides match!', 'Spot on! The letter A.', 'Look for the letter that looks the same left and right.'),
          q('shp-3-4', 'How many lines of symmetry does an equal-sided triangle have?', ['1', '2', '3', '4'], '3', 'One line from each of the 3 corners!', 'Spot on! 3 lines.', 'Each corner folds straight across.', undefined, undefined, { kind: 'shape', shape: 'triangle', showSymmetry: true }),
          q('shp-3-5', 'A circle has how many lines of symmetry?', ['2', '4', '8', 'Countless (infinite)'], 'Countless (infinite)', 'Any line through the centre splits a circle evenly!', 'Spot on! Countless lines.', 'You can fold a circle in half any way through the middle!', undefined, undefined, { kind: 'shape', shape: 'circle', showSymmetry: true }),
        ],
      },
      {
        levelNumber: 4,
        title: 'Reading Bar Charts',
        subtitle: 'Compare bar heights',
        questions: [
          q('shp-4-1', 'In a fruit chart: Mango = 8, Orange = 5, Banana = 7. Which is most popular?', ['Mango', 'Orange', 'Banana', 'Equal'], 'Mango', '8 is higher than 5 and 7!', 'Spot on! Mango (8).', 'Pick the biggest number.', undefined, undefined, { kind: 'barchart', bars: [{ label: 'Mango', value: 8 }, { label: 'Orange', value: 5 }, { label: 'Banana', value: 7 }] }),
          q('shp-4-2', 'Mango = 8, Orange = 5. How many more children picked Mango than Orange?', ['2', '3', '4', '13'], '3', '8 - 5 = 3.', 'Well done! 3 more children.', 'Subtract 5 from 8.', undefined, undefined, { kind: 'barchart', bars: [{ label: 'Mango', value: 8 }, { label: 'Orange', value: 5 }, { label: 'Banana', value: 7 }] }),
          q('shp-4-3', 'In a tally chart, |||| with a slash across means:', ['4', '5', '6', '10'], '5', 'Four upright lines and one diagonal slash make a bundle of 5!', 'Spot on! 5.', 'Tally marks group in 5s!'),
          q('shp-4-4', 'Mango = 8, Orange = 5, Banana = 7. How many children voted in total?', ['15', '18', '20', '22'], '20', '8 + 5 + 7 = 20.', 'Spot on! 20 children.', 'Add 8 + 7 = 15, then + 5.', undefined, undefined, { kind: 'barchart', bars: [{ label: 'Mango', value: 8 }, { label: 'Orange', value: 5 }, { label: 'Banana', value: 7 }] }),
          q('shp-4-5', 'In a pictogram, 1 star = 2 books. How many books do 4 stars show?', ['4', '6', '8', '10'], '8', '4 × 2 = 8 books.', 'Spot on! 8 books.', 'Each star counts for 2!'),
        ],
      },
      {
        levelNumber: 5,
        title: 'Palace Masters',
        subtitle: 'Shapes & data challenge',
        questions: [
          q('shp-5-1', 'How many corners (vertices) does a hexagon have?', ['4', '5', '6', '8'], '6', 'A hexagon has 6 sides and 6 corners.', 'Spot on! 6 corners.', 'Number of corners = number of sides!'),
          q('shp-5-2', 'Which shape has 8 sides like a stop sign?', ['Hexagon', 'Pentagon', 'Octagon', 'Square'], 'Octagon', 'Octo means 8, like an octopus!', 'Well done! Octagon.', 'Octo = 8!'),
          q('shp-5-3', 'How many edges does a cube have?', ['6', '8', '10', '12'], '12', '4 on top, 4 on bottom, 4 going up and down = 12!', 'Spot on! 12 edges.', 'Count top 4 + bottom 4 + 4 side edges.'),
          q('shp-5-4', 'A pictogram uses 1 apple = 5 fruits. How many symbols show 15 fruits?', ['2', '3', '4', '5'], '3', '15 ÷ 5 = 3 symbols.', 'Spot on! 3 symbols.', 'Count by 5s to 15: 5, 10, 15.'),
          q('shp-5-5', 'Which 3D shape can roll smoothly in any direction?', ['Cube', 'Cuboid', 'Sphere', 'Pyramid'], 'Sphere', 'A sphere is completely round with no flat faces.', 'Spot on! A sphere.', 'Think of a rolling ball!'),
        ],
      },
    ],
    examQuestions: [
      q('shp-exam-1', 'How many sides does a pentagon have?', ['4', '5', '6', '8'], '5', 'Penta means 5!', 'Spot on! 5 sides.', 'Triangle=3, Square=4, Pentagon=5.', undefined, '2D Shapes'),
      q('shp-exam-2', 'How many flat faces does a cube have?', ['4', '6', '8', '12'], '6', 'A dice is a cube with 6 faces.', 'Spot on! 6 faces.', 'Top, bottom, and 4 sides.', undefined, '3D Shapes'),
      q('shp-exam-3', 'In a pictogram, 1 star = 2 books. What do 6 stars mean?', ['6', '8', '10', '12'], '12', '6 × 2 = 12 books.', 'Well done! 12 books.', 'Multiply 6 by 2.', undefined, 'Charts'),
      q('shp-exam-4', 'Which shape has 8 sides?', ['Hexagon', 'Pentagon', 'Octagon', 'Triangle'], 'Octagon', 'Octo = 8!', 'Spot on! Octagon.', 'Think of an octopus with 8 arms.', undefined, '2D Shapes'),
      q('shp-exam-5', 'How many lines of symmetry does a square have?', ['1', '2', '4', '8'], '4', 'Vertical, horizontal, and 2 diagonals = 4.', 'Spot on! 4 lines.', 'Count all the ways to fold a square evenly.', undefined, 'Symmetry'),
    ],
  },
];

export interface LandColorTheme {
  cardBgClass: string;
  cardBorderClass: string;
  activeRingClass: string;
  dividerClass: string;
  accentTextClass: string;
  scrimClass: string;
}

export const LAND_COLOR_THEMES: Record<string, LandColorTheme> = {
  number: {
    cardBgClass: 'bg-[#FFF1F3] dark:bg-[#331820]',
    cardBorderClass: 'border-[#E03E52]/65 dark:border-[#E03E52]/75 hover:border-[#E03E52]',
    activeRingClass: 'border-[#E03E52] ring-2 ring-[#E03E52]/35',
    dividerClass: 'border-[#E03E52]/20 dark:border-[#E03E52]/30',
    accentTextClass: 'text-[#C82338] dark:text-[#FF8FA0]',
    scrimClass:
      'bg-gradient-to-r from-[#FFF1F3]/95 via-[#FFF1F3]/82 to-[#FFF1F3]/10 dark:from-[#2B131A]/95 dark:via-[#2B131A]/85 dark:to-[#2B131A]/35',
  },
  plus: {
    cardBgClass: 'bg-[#EFF8FF] dark:bg-[#13293D]',
    cardBorderClass: 'border-[#0284C7]/65 dark:border-[#38BDF8]/70 hover:border-[#0284C7]',
    activeRingClass: 'border-[#0284C7] ring-2 ring-[#0284C7]/35',
    dividerClass: 'border-[#0284C7]/20 dark:border-[#38BDF8]/30',
    accentTextClass: 'text-[#0369A1] dark:text-[#7DD3FC]',
    scrimClass:
      'bg-gradient-to-r from-[#EFF8FF]/95 via-[#EFF8FF]/82 to-[#EFF8FF]/10 dark:from-[#102436]/95 dark:via-[#102436]/85 dark:to-[#102436]/35',
  },
  minus: {
    cardBgClass: 'bg-[#EFFCF9] dark:bg-[#123331]',
    cardBorderClass: 'border-[#0D9488]/65 dark:border-[#2DD4BF]/70 hover:border-[#0D9488]',
    activeRingClass: 'border-[#0D9488] ring-2 ring-[#0D9488]/35',
    dividerClass: 'border-[#0D9488]/20 dark:border-[#2DD4BF]/30',
    accentTextClass: 'text-[#0F766E] dark:text-[#5EEAD4]',
    scrimClass:
      'bg-gradient-to-r from-[#EFFCF9]/95 via-[#EFFCF9]/82 to-[#EFFCF9]/10 dark:from-[#0F2B29]/95 dark:via-[#0F2B29]/85 dark:to-[#0F2B29]/35',
  },
  times: {
    cardBgClass: 'bg-[#F0FDF4] dark:bg-[#143321]',
    cardBorderClass: 'border-[#16A34A]/65 dark:border-[#4ADE80]/70 hover:border-[#16A34A]',
    activeRingClass: 'border-[#16A34A] ring-2 ring-[#16A34A]/35',
    dividerClass: 'border-[#16A34A]/20 dark:border-[#4ADE80]/30',
    accentTextClass: 'text-[#15803D] dark:text-[#86EFAC]',
    scrimClass:
      'bg-gradient-to-r from-[#F0FDF4]/95 via-[#F0FDF4]/82 to-[#F0FDF4]/10 dark:from-[#112B1C]/95 dark:via-[#112B1C]/85 dark:to-[#112B1C]/35',
  },
  sharing: {
    cardBgClass: 'bg-[#FFFBEB] dark:bg-[#362811]',
    cardBorderClass: 'border-[#D97706]/65 dark:border-[#FBBF24]/70 hover:border-[#D97706]',
    activeRingClass: 'border-[#D97706] ring-2 ring-[#D97706]/35',
    dividerClass: 'border-[#D97706]/20 dark:border-[#FBBF24]/30',
    accentTextClass: 'text-[#B45309] dark:text-[#FCD34D]',
    scrimClass:
      'bg-gradient-to-r from-[#FFFBEB]/95 via-[#FFFBEB]/82 to-[#FFFBEB]/10 dark:from-[#2E210E]/95 dark:via-[#2E210E]/85 dark:to-[#2E210E]/35',
  },
  fraction: {
    cardBgClass: 'bg-[#FDF2F8] dark:bg-[#38162B]',
    cardBorderClass: 'border-[#DB2777]/65 dark:border-[#F472B6]/70 hover:border-[#DB2777]',
    activeRingClass: 'border-[#DB2777] ring-2 ring-[#DB2777]/35',
    dividerClass: 'border-[#DB2777]/20 dark:border-[#F472B6]/30',
    accentTextClass: 'text-[#BE185D] dark:text-[#F9A8D4]',
    scrimClass:
      'bg-gradient-to-r from-[#FDF2F8]/95 via-[#FDF2F8]/82 to-[#FDF2F8]/10 dark:from-[#2E1123]/95 dark:via-[#2E1123]/85 dark:to-[#2E1123]/35',
  },
  naira: {
    cardBgClass: 'bg-[#F5F3FF] dark:bg-[#251A42]',
    cardBorderClass: 'border-[#7C3AED]/65 dark:border-[#A78BFA]/70 hover:border-[#7C3AED]',
    activeRingClass: 'border-[#7C3AED] ring-2 ring-[#7C3AED]/35',
    dividerClass: 'border-[#7C3AED]/20 dark:border-[#A78BFA]/30',
    accentTextClass: 'text-[#6D28D9] dark:text-[#C4B5FD]',
    scrimClass:
      'bg-gradient-to-r from-[#F5F3FF]/95 via-[#F5F3FF]/82 to-[#F5F3FF]/10 dark:from-[#1F1538]/95 dark:via-[#1F1538]/85 dark:to-[#1F1538]/35',
  },
  clock: {
    cardBgClass: 'bg-[#EEF2FF] dark:bg-[#191E45]',
    cardBorderClass: 'border-[#4338CA]/65 dark:border-[#818CF8]/70 hover:border-[#4338CA]',
    activeRingClass: 'border-[#4338CA] ring-2 ring-[#4338CA]/35',
    dividerClass: 'border-[#4338CA]/20 dark:border-[#818CF8]/30',
    accentTextClass: 'text-[#3730A3] dark:text-[#A5B4FC]',
    scrimClass:
      'bg-gradient-to-r from-[#EEF2FF]/95 via-[#EEF2FF]/82 to-[#EEF2FF]/10 dark:from-[#141838]/95 dark:via-[#141838]/85 dark:to-[#141838]/35',
  },
  measuring: {
    cardBgClass: 'bg-[#FFF7ED] dark:bg-[#382012]',
    cardBorderClass: 'border-[#EA580C]/65 dark:border-[#FB923C]/70 hover:border-[#EA580C]',
    activeRingClass: 'border-[#EA580C] ring-2 ring-[#EA580C]/35',
    dividerClass: 'border-[#EA580C]/20 dark:border-[#FB923C]/30',
    accentTextClass: 'text-[#C2410C] dark:text-[#FDBA74]',
    scrimClass:
      'bg-gradient-to-r from-[#FFF7ED]/95 via-[#FFF7ED]/82 to-[#FFF7ED]/10 dark:from-[#2E1A0E]/95 dark:via-[#2E1A0E]/85 dark:to-[#2E1A0E]/35',
  },
  shape: {
    cardBgClass: 'bg-[#FDF4FF] dark:bg-[#35163B]',
    cardBorderClass: 'border-[#A21CAF]/65 dark:border-[#E879F9]/70 hover:border-[#A21CAF]',
    activeRingClass: 'border-[#A21CAF] ring-2 ring-[#A21CAF]/35',
    dividerClass: 'border-[#A21CAF]/20 dark:border-[#E879F9]/30',
    accentTextClass: 'text-[#86198F] dark:text-[#F0ABFC]',
    scrimClass:
      'bg-gradient-to-r from-[#FDF4FF]/95 via-[#FDF4FF]/82 to-[#FDF4FF]/10 dark:from-[#2B1130]/95 dark:via-[#2B1130]/85 dark:to-[#2B1130]/35',
  },
};
export const FULL_QUEST_PRICE_NAIRA = 30000;

export const FRESH_PROGRESS: QuestProgress = {
  levelStars: {},
  examPassed: {},
  collectedBricks: [],
  unlockedLandIds: ['number'],
  hasFullQuestPass: false,
  fullQuestExpiresAt: null,
  paymentReceipts: [],
};

export function isFullQuestActive(progress: QuestProgress): boolean {
  return Boolean(progress.hasFullQuestPass);
}

export function isLandUnlocked(landId: string, progress: QuestProgress): boolean {
  if (landId === 'number') return true;
  if (isFullQuestActive(progress)) return true;
  return progress.unlockedLandIds.includes(landId as QuestProgress['unlockedLandIds'][number]);
}

export function getLockedLands(progress: QuestProgress): MathsLand[] {
  return MATHS_LANDS.filter((land) => !isLandUnlocked(land.id, progress));
}

export function getTotalStars(progress: QuestProgress): number {
  return Object.values(progress.levelStars).reduce((a, b) => a + b, 0);
}
