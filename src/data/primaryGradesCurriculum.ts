import type { LandId, MathsLand, MathsQuestion, PrimaryGrade } from '../types/quest';
import { MATHS_LANDS } from './curriculum';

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

export const TOTAL_ALL_GRADES_BRICKS = 180;

export const PRIMARY_GRADE_META: Record<
  PrimaryGrade,
  {
    grade: PrimaryGrade;
    label: string;
    shortLabel: string;
    ageRange: string;
    description: string;
  }
> = {
  1: {
    grade: 1,
    label: 'Grade 3',
    shortLabel: 'Grade 3',
    ageRange: 'Ages 5–7',
    description: 'Numbers to 50, sums to 20, halves & o’clock time',
  },
  2: {
    grade: 2,
    label: 'Grade 4',
    shortLabel: 'Grade 4',
    ageRange: 'Ages 7–8',
    description: 'Hundreds, 2-digit sums, 2–5× tables & Naira change',
  },
  3: {
    grade: 3,
    label: 'Grade 5',
    shortLabel: 'Grade 5',
    ageRange: 'Ages 8–9',
    description: '3-digit mastery, times tables, fractions & perimeter',
  },
};

export const PRIMARY_1_LANDS: MathsLand[] = [
  {
    id: 'number',
    order: 1,
    name: 'Number Village',
    subtitle: 'Counting & numbers to 50',
    icon: 'cottage',
    bgColorClass: 'bg-land-number',
    brickColorClass: 'bg-land-number',
    levels: [
      {
        levelNumber: 1,
        title: 'Counting 1 to 20',
        subtitle: 'Count forward carefully',
        questions: [
          q('p1-num-1-1', 'Which number comes right after 14?', ['12', '13', '15', '16'], '15', 'Count up from 13: 13, 14, ...', 'Spot on! 15 comes right after 14.', 'Count one step forward from 14.'),
          q('p1-num-1-2', 'Which number is one less than 10?', ['8', '9', '11', '12'], '9', 'Count back 1 from 10.', 'Well done! 9 is one less than 10.', 'Take away 1 from 10.'),
          q('p1-num-1-3', 'Count on: 16, 17, 18, ___?', ['15', '19', '20', '21'], '19', 'Add 1 to 18.', 'Great! 19 comes next.', 'What number is right after 18?'),
          q('p1-num-1-4', 'How many fingers are on two hands?', ['5', '8', '10', '12'], '10', '5 fingers on one hand plus 5 on the other.', 'Yes! 5 + 5 = 10 fingers.', 'Count all fingers on both hands!'),
          q('p1-num-1-5', 'Which number word means 12?', ['Ten', 'Eleven', 'Twelve', 'Twenty'], 'Twelve', '11 is eleven, and 12 is ...', 'Spot on! 12 is Twelve.', 'Twenty is 20 — check 12 again.'),
        ],
      },
      {
        levelNumber: 2,
        title: 'Tens & Ones to 50',
        subtitle: 'Group sticks in tens',
        questions: [
          q('p1-num-2-1', 'Which number has 2 tens and 4 ones?', ['14', '24', '42', '20'], '24', '2 tens = 20, plus 4 ones = 24.', 'Yes! 20 + 4 = 24.', 'Put 2 in tens place and 4 in ones place.', [{ color: 'land', text: '2 tens = 20' }, { color: 'gold', text: '4 ones = 4' }]),
          q('p1-num-2-2', 'How many tens are in 35?', ['3', '5', '8', '30'], '3', 'Look at the first digit on the left of 35.', 'Spot on! 35 has 3 tens and 5 ones.', 'The left digit counts the tens.'),
          q('p1-num-2-3', 'What number is 30 + 8?', ['28', '38', '83', '308'], '38', '3 tens + 8 ones makes 38.', 'Great job! 30 + 8 = 38.', 'Put 3 tens and 8 ones together.'),
          q('p1-num-2-4', 'Which number has 4 tens and 0 ones?', ['4', '14', '40', '44'], '40', '4 tens with zero extra ones is 40.', 'Right! 4 tens = 40.', 'Count by tens four times: 10, 20, 30, 40.'),
          q('p1-num-2-5', 'In 19, how many ones are there?', ['1', '9', '10', '19'], '9', 'The right-hand digit shows ones.', 'Spot on! 19 has 9 ones.', 'Check the digit on the right.'),
        ],
      },
      {
        levelNumber: 3,
        title: 'Bigger or Smaller',
        subtitle: 'Compare numbers up to 50',
        questions: [
          q('p1-num-3-1', 'Which number is the biggest: 18, 25, 12, 21?', ['18', '25', '12', '21'], '25', '25 has 2 tens and 5 ones.', 'Spot on! 25 is the biggest.', 'Compare the tens first, then the ones.'),
          q('p1-num-3-2', 'Which number is the smallest: 34, 19, 43, 27?', ['34', '19', '43', '27'], '19', '19 only has 1 ten.', 'Great! 19 is the smallest.', 'Look for the smallest tens digit.'),
          q('p1-num-3-3', 'Which number is between 29 and 31?', ['28', '30', '32', '33'], '30', 'Count: 29, ___, 31.', 'Yes! 30 is right in the middle.', 'Count one step up from 29.'),
          q('p1-num-3-4', 'Which sign goes here: 42 ___ 24?', ['>', '<', '=', '+'], '>', '4 tens is greater than 2 tens.', 'Spot on! 42 > 24.', 'The wide mouth opens to the bigger number.'),
          q('p1-num-3-5', 'Which number is more than 39?', ['35', '38', '39', '41'], '41', 'Look for a number bigger than 39.', 'Well done! 41 is more than 39.', 'Only 41 comes after 39.'),
        ],
      },
      {
        levelNumber: 4,
        title: 'Skip Counting by 2s & 10s',
        subtitle: 'Jump along the path',
        questions: [
          q('p1-num-4-1', 'Count in 10s: 10, 20, 30, ___?', ['31', '35', '40', '50'], '40', 'Add 1 ten to 30.', 'Brilliant! 40 comes next.', 'Jump by 10 each time!'),
          q('p1-num-4-2', 'Count in 2s: 2, 4, 6, ___?', ['7', '8', '9', '10'], '8', 'Skip 7 and land on 8.', 'Spot on! 6 + 2 = 8.', 'Count by 2s: 2, 4, 6, 8.'),
          q('p1-num-4-3', 'Count in 5s: 5, 10, 15, ___?', ['16', '18', '20', '25'], '20', 'Add 5 to 15.', 'Yes! 15 + 5 = 20.', 'Jump forward by 5.'),
          q('p1-num-4-4', 'Which number is even?', ['5', '9', '12', '15'], '12', 'Even numbers can be shared by 2: 2, 4, 6, 8, 10, 12.', 'Spot on! 12 is even.', 'Even numbers end in 0, 2, 4, 6, or 8.'),
          q('p1-num-4-5', 'Count in 2s: 10, 12, 14, ___?', ['15', '16', '17', '18'], '16', 'Add 2 to 14.', 'Great! 16 comes next.', 'Skip 15 and add 2.'),
        ],
      },
      {
        levelNumber: 5,
        title: 'Number Puzzle Path',
        subtitle: 'Before, after & order',
        questions: [
          q('p1-num-5-1', 'What number comes right before 40?', ['38', '39', '41', '42'], '39', 'Count back 1 from 40.', 'Spot on! 39 is right before 40.', 'Say 38, ___, 40.'),
          q('p1-num-5-2', 'What is 10 more than 20?', ['10', '21', '30', '40'], '30', '20 + 10 = ?', 'Yes! 20 + 10 = 30.', 'Add 1 ten to 20.'),
          q('p1-num-5-3', 'Which list is in order from smallest to biggest?', ['15, 12, 19', '12, 15, 19', '19, 15, 12', '15, 19, 12'], '12, 15, 19', 'Start with the smallest (12) and end with 19.', 'Spot on! 12, 15, 19 goes up.', 'Check that each number grows bigger.'),
          q('p1-num-5-4', 'Neema has 1 ten and 7 ones. What is her number?', ['7', '17', '71', '10'], '17', '10 + 7 = 17.', 'Great! 1 ten and 7 ones = 17.', 'Combine 10 and 7.'),
          q('p1-num-5-5', 'Count in 10s: 20, 30, ___, 50', ['35', '40', '45', '60'], '40', 'Between 30 and 50 when counting by 10s.', 'Spot on! 40 fits in the middle.', 'Add 10 to 30.'),
        ],
      },
    ],
    examQuestions: [
      q('p1-num-ex-1', 'Which number has 3 tens and 2 ones?', ['23', '32', '30', '13'], '32', '3 tens = 30, 2 ones = 2.', 'Spot on! 32!', 'Tens digit first, ones digit second.'),
      q('p1-num-ex-2', 'Count in 2s: 8, 10, 12, ___?', ['13', '14', '15', '16'], '14', 'Add 2 to 12.', 'Yes! 14!', 'Skip one number and add 2.'),
      q('p1-num-ex-3', 'Which number is biggest: 29, 41, 37, 19?', ['29', '41', '37', '19'], '41', '4 tens is more than 1, 2, or 3 tens.', 'Great! 41 is the biggest.', 'Compare the first digits!'),
      q('p1-num-ex-4', 'What number comes right after 49?', ['48', '50', '51', '40'], '50', 'After 49 comes 5 tens!', 'Spot on! 50!', 'Count: 48, 49, ___'),
      q('p1-num-ex-5', 'What is 10 more than 35?', ['25', '36', '45', '55'], '45', 'Add 1 ten to 3 tens: 4 tens and 5 ones.', 'Brilliant! 35 + 10 = 45.', 'Only the tens digit goes up by 1!'),
    ],
  },
  {
    id: 'plus',
    order: 2,
    name: 'Plus River',
    subtitle: 'Adding numbers up to 20',
    icon: 'add_circle',
    bgColorClass: 'bg-land-plus',
    brickColorClass: 'bg-land-plus',
    levels: [
      {
        levelNumber: 1,
        title: 'Adding Within 10',
        subtitle: 'Put small groups together',
        questions: [
          q('p1-plus-1-1', 'What is 3 + 4?', ['6', '7', '8', '9'], '7', 'Start at 4 and count on 3: 5, 6, 7.', 'Spot on! 3 + 4 = 7.', 'Count 3 fingers plus 4 fingers.'),
          q('p1-plus-1-2', 'What is 5 + 3?', ['7', '8', '9', '6'], '8', '5, 6, 7, 8!', 'Great! 5 + 3 = 8.', 'Start at 5 and count up 3.'),
          q('p1-plus-1-3', 'What is 2 + 6?', ['7', '8', '9', '10'], '8', 'Start at 6 and add 2.', 'Yes! 6 + 2 = 8.', 'Count 2 up from 6.'),
          q('p1-plus-1-4', 'What is 4 + 5?', ['8', '9', '10', '7'], '9', '4 + 4 is 8, plus 1 more is 9.', 'Spot on! 4 + 5 = 9.', 'Start at 5 and count 4 more.'),
          q('p1-plus-1-5', 'What is 7 + 0?', ['0', '6', '7', '8'], '7', 'Adding zero keeps the number the same.', 'Well done! 7 + 0 = 7.', 'Zero means nothing added!'),
        ],
      },
      {
        levelNumber: 2,
        title: 'Making 10 Pairs',
        subtitle: 'Number bonds to 10',
        questions: [
          q('p1-plus-2-1', '6 + ___ = 10', ['2', '3', '4', '5'], '4', 'Count from 6 up to 10.', 'Spot on! 6 + 4 = 10.', 'Use 10 fingers: put 6 down, how many stay up?'),
          q('p1-plus-2-2', '7 + ___ = 10', ['2', '3', '4', '5'], '3', '7, 8, 9, 10 — that is 3 steps!', 'Great! 7 + 3 = 10.', 'Count up from 7 to 10.'),
          q('p1-plus-2-3', '2 + ___ = 10', ['6', '7', '8', '9'], '8', '8 + 2 makes 10.', 'Yes! 2 + 8 = 10.', 'Start at 2 and count to 10.'),
          q('p1-plus-2-4', '5 + 5 = ___', ['8', '9', '10', '11'], '10', 'Two hands of 5 fingers make 10.', 'Spot on! 5 + 5 = 10.', 'Double 5 is 10!'),
          q('p1-plus-2-5', '9 + 1 = ___', ['8', '9', '10', '11'], '10', 'One more than 9 is 10.', 'Right! 9 + 1 = 10.', 'Count 1 up from 9.'),
        ],
      },
      {
        levelNumber: 3,
        title: 'Adding Within 20',
        subtitle: 'Bridge past 10',
        questions: [
          q('p1-plus-3-1', 'What is 10 + 6?', ['14', '15', '16', '17'], '16', '1 ten and 6 ones make 16.', 'Spot on! 10 + 6 = 16.', 'Just put 6 in the ones place!'),
          q('p1-plus-3-2', 'What is 8 + 4?', ['11', '12', '13', '14'], '12', '8 + 2 = 10, then + 2 = 12.', 'Yes! 8 + 4 = 12.', 'Start at 8 and count on 4.'),
          q('p1-plus-3-3', 'What is 9 + 5?', ['13', '14', '15', '16'], '14', '9 + 1 = 10, then + 4 = 14.', 'Great! 9 + 5 = 14.', 'Make 10 first with 9 + 1.'),
          q('p1-plus-3-4', 'What is 12 + 5?', ['16', '17', '18', '15'], '17', '2 + 5 = 7, so 12 + 5 = 17.', 'Spot on! 12 + 5 = 17.', 'Count 5 up from 12.'),
          q('p1-plus-3-5', 'What is 7 + 7?', ['12', '13', '14', '15'], '14', 'Double 7!', 'Well done! 7 + 7 = 14.', '7 + 3 = 10, plus 4 more = 14.'),
        ],
      },
      {
        levelNumber: 4,
        title: 'Adding Tens',
        subtitle: 'Count tens together',
        questions: [
          q('p1-plus-4-1', 'What is 10 + 10?', ['10', '20', '30', '100'], '20', '1 ten + 1 ten = 2 tens.', 'Spot on! 10 + 10 = 20.', 'Count by tens: 10, 20.'),
          q('p1-plus-4-2', 'What is 20 + 10?', ['21', '30', '40', '25'], '30', '2 tens + 1 ten = 3 tens.', 'Yes! 20 + 10 = 30.', 'Jump up one ten from 20.'),
          q('p1-plus-4-3', 'What is 30 + 20?', ['40', '50', '60', '32'], '50', '3 tens + 2 tens = 5 tens.', 'Great! 30 + 20 = 50.', '3 + 2 = 5, so 30 + 20 = 50.'),
          q('p1-plus-4-4', 'What is 14 + 10?', ['15', '20', '24', '34'], '24', 'Add 1 ten to 14.', 'Spot on! 14 + 10 = 24.', 'Only the tens digit increases by 1!'),
          q('p1-plus-4-5', 'What is 25 + 10?', ['26', '35', '45', '30'], '35', '2 tens + 1 ten = 3 tens, keep 5 ones.', 'Right! 25 + 10 = 35.', 'Add 1 to the tens digit of 25.'),
        ],
      },
      {
        levelNumber: 5,
        title: 'River Story Sums',
        subtitle: 'Word problems to 20',
        questions: [
          q('p1-plus-5-1', 'Tobi finds 6 river pebbles and Neema finds 5. How many in total?', ['10', '11', '12', '13'], '11', '6 + 5 = ?', 'Spot on! 6 + 5 = 11 pebbles.', 'Add 6 and 5 together.'),
          q('p1-plus-5-2', '9 frogs sit on a log and 4 more hop on. How many frogs now?', ['12', '13', '14', '15'], '13', '9 + 4: 9 + 1 = 10, + 3 = 13.', 'Yes! 13 frogs!', 'Start at 9 and count on 4.'),
          q('p1-plus-5-3', 'A basket has 8 mangoes and 7 bananas. How many fruits in all?', ['14', '15', '16', '17'], '15', '8 + 7 = ?', 'Great! 8 + 7 = 15 fruits.', '8 + 2 = 10, plus 5 more = 15.'),
          q('p1-plus-5-4', '11 ducks swim and 6 more join them. How many ducks altogether?', ['16', '17', '18', '19'], '17', '11 + 6 = ?', 'Spot on! 17 ducks!', '1 + 6 = 7, so 11 + 6 = 17.'),
          q('p1-plus-5-5', 'Zuri reads 10 pages today and 9 pages tomorrow. How many pages in total?', ['18', '19', '20', '21'], '19', '10 + 9 = 19.', 'Well done! 19 pages!', 'Put 1 ten and 9 ones together.'),
        ],
      },
    ],
    examQuestions: [
      q('p1-plus-ex-1', 'What is 6 + 7?', ['12', '13', '14', '15'], '13', '6 + 6 = 12, plus 1 more!', 'Spot on! 13!', 'Count on 7 from 6.'),
      q('p1-plus-ex-2', '8 + ___ = 10', ['1', '2', '3', '4'], '2', '8, 9, 10!', 'Yes! 8 + 2 = 10.', 'How many more to reach 10?'),
      q('p1-plus-ex-3', 'What is 20 + 20?', ['30', '40', '50', '22'], '40', '2 tens + 2 tens = 4 tens.', 'Great! 40!', '2 + 2 = 4, so 20 + 20 = 40.'),
      q('p1-plus-ex-4', 'What is 13 + 5?', ['17', '18', '19', '16'], '18', '3 + 5 = 8, so 13 + 5 = 18.', 'Spot on! 18!', 'Count 5 up from 13.'),
      q('p1-plus-ex-5', 'There are 9 red beads and 6 blue beads. How many beads in all?', ['14', '15', '16', '17'], '15', '9 + 6: make 10 first (9 + 1 = 10), then + 5.', 'Brilliant! 15 beads!', 'Add 9 and 6.'),
    ],
  },
  {
    id: 'minus',
    order: 3,
    name: 'Minus Mountain',
    subtitle: 'Taking away within 20',
    icon: 'remove_circle',
    bgColorClass: 'bg-land-minus',
    brickColorClass: 'bg-land-minus',
    levels: [
      {
        levelNumber: 1,
        title: 'Take Away Within 10',
        subtitle: 'Subtract small numbers',
        questions: [
          q('p1-min-1-1', 'What is 8 - 3?', ['4', '5', '6', '7'], '5', 'Hold up 8 fingers and fold down 3.', 'Spot on! 8 - 3 = 5.', 'Count back 3 from 8: 7, 6, 5.'),
          q('p1-min-1-2', 'What is 9 - 4?', ['4', '5', '6', '3'], '5', '9 take away 4 leaves 5.', 'Yes! 9 - 4 = 5.', 'Count back 4 from 9.'),
          q('p1-min-1-3', 'What is 7 - 2?', ['4', '5', '6', '3'], '5', '7, 6, 5!', 'Great! 7 - 2 = 5.', 'Take away 2 from 7.'),
          q('p1-min-1-4', 'What is 10 - 6?', ['3', '4', '5', '6'], '4', 'Since 6 + 4 = 10, 10 - 6 = 4.', 'Spot on! 10 - 6 = 4.', 'Use your 10 fingers and fold down 6.'),
          q('p1-min-1-5', 'What is 6 - 6?', ['0', '1', '6', '12'], '0', 'When you take away everything, nothing is left.', 'Right! 6 - 6 = 0.', 'Same minus same equals 0!'),
        ],
      },
      {
        levelNumber: 2,
        title: 'Count Back',
        subtitle: 'Hop down the mountain',
        questions: [
          q('p1-min-2-1', 'What is 10 - 3?', ['6', '7', '8', '9'], '7', '7 + 3 = 10.', 'Spot on! 10 - 3 = 7.', 'Count back 3: 9, 8, 7.'),
          q('p1-min-2-2', 'What is 12 - 2?', ['9', '10', '11', '8'], '10', 'Take the 2 ones away from 12.', 'Yes! 12 - 2 = 10.', '12 minus 2 brings you back to 10.'),
          q('p1-min-2-3', 'What is 15 - 5?', ['5', '10', '11', '9'], '10', 'Take the 5 ones from 15.', 'Great! 15 - 5 = 10.', '15 has 1 ten and 5 ones.'),
          q('p1-min-2-4', 'What is 11 - 3?', ['7', '8', '9', '10'], '8', 'Count back 3 from 11: 10, 9, 8.', 'Spot on! 11 - 3 = 8.', '8 + 3 = 11.'),
          q('p1-min-2-5', 'What is 14 - 4?', ['9', '10', '11', '12'], '10', 'Take away 4 ones from 14.', 'Right! 14 - 4 = 10.', '14 without 4 ones is 10.'),
        ],
      },
      {
        levelNumber: 3,
        title: 'Subtracting Within 20',
        subtitle: 'Find what is left',
        questions: [
          q('p1-min-3-1', 'What is 16 - 4?', ['11', '12', '13', '14'], '12', '6 - 4 = 2, so 16 - 4 = 12.', 'Spot on! 16 - 4 = 12.', 'Subtract the ones: 6 - 4 = 2.'),
          q('p1-min-3-2', 'What is 18 - 5?', ['12', '13', '14', '15'], '13', '8 - 5 = 3, so 18 - 5 = 13.', 'Yes! 18 - 5 = 13.', 'Keep the 1 ten and take 5 from 8.'),
          q('p1-min-3-3', 'What is 13 - 6?', ['6', '7', '8', '9'], '7', '13 - 3 = 10, then 10 - 3 = 7.', 'Great! 13 - 6 = 7.', 'Check: 7 + 6 = 13.'),
          q('p1-min-3-4', 'What is 19 - 7?', ['11', '12', '13', '14'], '12', '9 - 7 = 2, so 19 - 7 = 12.', 'Spot on! 19 - 7 = 12.', 'Take 7 from 9 ones.'),
          q('p1-min-3-5', 'What is 20 - 5?', ['14', '15', '16', '17'], '15', 'Count back 5 from 20.', 'Well done! 20 - 5 = 15.', '15 + 5 = 20.'),
        ],
      },
      {
        levelNumber: 4,
        title: 'Subtracting Tens',
        subtitle: 'Take away whole tens',
        questions: [
          q('p1-min-4-1', 'What is 30 - 10?', ['10', '20', '25', '40'], '20', '3 tens minus 1 ten = 2 tens.', 'Spot on! 30 - 10 = 20.', '3 - 1 = 2, so 30 - 10 = 20.'),
          q('p1-min-4-2', 'What is 40 - 20?', ['10', '20', '30', '60'], '20', '4 tens minus 2 tens = 2 tens.', 'Yes! 40 - 20 = 20.', '20 + 20 = 40.'),
          q('p1-min-4-3', 'What is 50 - 10?', ['30', '40', '45', '49'], '40', '5 tens minus 1 ten = 4 tens.', 'Great! 50 - 10 = 40.', 'Jump down one ten from 50.'),
          q('p1-min-4-4', 'What is 28 - 10?', ['18', '19', '27', '38'], '18', 'Take 1 ten from 28.', 'Spot on! 28 - 10 = 18.', 'Keep 8 ones, reduce tens by 1.'),
          q('p1-min-4-5', 'What is 35 - 10?', ['15', '25', '34', '45'], '25', '3 tens minus 1 ten = 2 tens, keep 5 ones.', 'Right! 35 - 10 = 25.', 'Only the tens digit goes down by 1.'),
        ],
      },
      {
        levelNumber: 5,
        title: 'Mountain Story Sums',
        subtitle: 'Take-away word problems',
        questions: [
          q('p1-min-5-1', 'Neema had 12 biscuits and ate 4. How many are left?', ['7', '8', '9', '10'], '8', '12 - 4 = ?', 'Spot on! 8 biscuits left.', 'Count back 4 from 12.'),
          q('p1-min-5-2', '15 birds sat on a tree. 5 flew away. How many stayed?', ['8', '9', '10', '11'], '10', '15 - 5 = 10.', 'Yes! 10 birds stayed.', 'Take 5 away from 15.'),
          q('p1-min-5-3', 'A box holds 14 crayons. 3 are broken. How many are good?', ['10', '11', '12', '13'], '11', '14 - 3 = ?', 'Great! 11 good crayons.', '4 - 3 = 1, so 14 - 3 = 11.'),
          q('p1-min-5-4', '20 balloons were blown up and 2 popped. How many left?', ['16', '17', '18', '19'], '18', 'Count back 2 from 20: 19, 18.', 'Spot on! 18 balloons!', '20 minus 2 is 18.'),
          q('p1-min-5-5', 'Daniel has 17 stickers and gives 7 to Ada. How many left?', ['9', '10', '11', '12'], '10', '17 - 7 = 10.', 'Well done! 10 stickers left.', 'Take the 7 ones away from 17.'),
        ],
      },
    ],
    examQuestions: [
      q('p1-min-ex-1', 'What is 10 - 4?', ['5', '6', '7', '8'], '6', '6 + 4 = 10.', 'Spot on! 6!', 'Count back 4 from 10.'),
      q('p1-min-ex-2', 'What is 17 - 5?', ['11', '12', '13', '14'], '12', '7 - 5 = 2, so 17 - 5 = 12.', 'Yes! 12!', 'Subtract the ones first.'),
      q('p1-min-ex-3', 'What is 40 - 10?', ['20', '30', '39', '50'], '30', '4 tens minus 1 ten = 3 tens.', 'Great! 30!', 'Count down one ten from 40.'),
      q('p1-min-ex-4', 'What is 14 - 6?', ['7', '8', '9', '10'], '8', '8 + 6 = 14.', 'Spot on! 8!', '14 - 4 = 10, then 10 - 2 = 8.'),
      q('p1-min-ex-5', '18 mangoes were in a basket. 6 were eaten. How many remain?', ['10', '11', '12', '13'], '12', '18 - 6: 8 - 6 = 2, so 12.', 'Brilliant! 12 mangoes remain!', 'Subtract 6 from 18.'),
    ],
  },
  {
    id: 'times',
    order: 4,
    name: 'Times Table Forest',
    subtitle: 'Doubles & counting in groups',
    icon: 'close',
    bgColorClass: 'bg-land-times',
    brickColorClass: 'bg-land-times',
    levels: [
      {
        levelNumber: 1,
        title: 'Doubles Fun',
        subtitle: 'Add a number to itself',
        questions: [
          q('p1-tim-1-1', 'What is double 3 (3 + 3)?', ['5', '6', '7', '9'], '6', '3 + 3 = 6.', 'Spot on! Double 3 is 6.', 'Add 3 and 3 together.'),
          q('p1-tim-1-2', 'What is double 5 (5 + 5)?', ['8', '10', '12', '15'], '10', '5 fingers + 5 fingers = 10.', 'Yes! Double 5 is 10.', 'Count two 5s.'),
          q('p1-tim-1-3', 'What is double 4 (4 + 4)?', ['6', '8', '10', '12'], '8', '4 + 4 = 8.', 'Great! Double 4 is 8.', 'Count 4 and 4 more.'),
          q('p1-tim-1-4', 'What is double 6 (6 + 6)?', ['10', '11', '12', '14'], '12', '6 + 6 = 12.', 'Spot on! Double 6 is 12.', 'Add 6 and 6.'),
          q('p1-tim-1-5', 'What is double 10 (10 + 10)?', ['15', '20', '25', '30'], '20', '10 + 10 = 20.', 'Well done! Double 10 is 20.', 'Two tens make 20!'),
        ],
      },
      {
        levelNumber: 2,
        title: 'Counting in 2s',
        subtitle: 'Pairs of woodland socks',
        questions: [
          q('p1-tim-2-1', 'How many acorns are in 2 rows of 2?', ['2', '4', '6', '8'], '4', '2 + 2 = 4.', 'Spot on! 2 × 2 = 4 acorns.', 'Count all the dots!', undefined, 'Counting in 2s', { kind: 'array', rows: 2, cols: 2, label: '2 × 2' }),
          q('p1-tim-2-2', 'How many acorns are in 3 rows of 2?', ['4', '5', '6', '8'], '6', 'Count by 2s three times: 2, 4, 6.', 'Yes! 3 × 2 = 6 acorns.', '2 + 2 + 2 = 6.', undefined, 'Counting in 2s', { kind: 'array', rows: 3, cols: 2, label: '3 × 2' }),
          q('p1-tim-2-3', 'What is 4 × 2?', ['6', '8', '10', '12'], '8', 'Count in 2s four times: 2, 4, 6, 8.', 'Great! 4 × 2 = 8.', 'Four pairs equal 8.'),
          q('p1-tim-2-4', 'What is 5 × 2?', ['8', '10', '12', '15'], '10', 'Five groups of 2 = 10.', 'Spot on! 5 × 2 = 10.', 'Count by 2s five times.'),
          q('p1-tim-2-5', 'What is 1 × 2?', ['1', '2', '3', '4'], '2', 'One group of 2 is just 2.', 'Right! 1 × 2 = 2.', 'Any number × 1 stays itself.'),
        ],
      },
      {
        levelNumber: 3,
        title: 'Counting in 5s',
        subtitle: 'Hands of 5 fingers',
        questions: [
          q('p1-tim-3-1', 'How many fingers on 2 hands (2 × 5)?', ['5', '10', '15', '20'], '10', '5 + 5 = 10.', 'Spot on! 2 × 5 = 10.', 'Count by 5s two times.'),
          q('p1-tim-3-2', 'What is 3 × 5?', ['10', '15', '20', '25'], '15', '5, 10, 15!', 'Yes! 3 × 5 = 15.', 'Add 5 + 5 + 5.'),
          q('p1-tim-3-3', 'What is 4 × 5?', ['15', '20', '25', '30'], '20', 'Count in 5s four times: 5, 10, 15, 20.', 'Great! 4 × 5 = 20.', 'Four 5s make 20!'),
          q('p1-tim-3-4', 'How many acorns in 2 rows of 5?', ['7', '10', '12', '15'], '10', '2 rows with 5 in each row: 5 + 5 = 10.', 'Spot on! 2 × 5 = 10.', 'Count both rows of 5.', undefined, 'Arrays', { kind: 'array', rows: 2, cols: 5, label: '2 × 5' }),
          q('p1-tim-3-5', 'What is 5 × 5?', ['20', '25', '30', '10'], '25', 'Count in 5s five times: 5, 10, 15, 20, 25.', 'Well done! 5 × 5 = 25.', 'Add one more 5 to 20.'),
        ],
      },
      {
        levelNumber: 4,
        title: 'Counting in 10s',
        subtitle: 'Bundles of 10 acorns',
        questions: [
          q('p1-tim-4-1', 'What is 2 × 10?', ['12', '20', '30', '10'], '20', '2 tens = 20.', 'Spot on! 2 × 10 = 20.', '10 + 10 = 20.'),
          q('p1-tim-4-2', 'What is 3 × 10?', ['13', '20', '30', '40'], '30', '3 tens = 30.', 'Yes! 3 × 10 = 30.', 'Count by 10s three times.'),
          q('p1-tim-4-3', 'What is 5 × 10?', ['15', '40', '50', '60'], '50', '5 tens = 50.', 'Great! 5 × 10 = 50.', 'Put a 0 after 5: 50!'),
          q('p1-tim-4-4', 'What is 4 × 10?', ['14', '30', '40', '44'], '40', '4 tens = 40.', 'Spot on! 4 × 10 = 40.', 'Count by 10s four times.'),
          q('p1-tim-4-5', 'What is 0 × 10?', ['0', '1', '10', '100'], '0', 'Zero groups of 10 is 0.', 'Right! 0 × 10 = 0.', 'Zero times anything is 0!'),
        ],
      },
      {
        levelNumber: 5,
        title: 'Forest Group Stories',
        subtitle: 'Equal groups word sums',
        questions: [
          q('p1-tim-5-1', '3 bicycles each have 2 wheels. How many wheels in all?', ['5', '6', '8', '4'], '6', '2 + 2 + 2 = 6 wheels.', 'Spot on! 3 × 2 = 6 wheels.', 'Count by 2s three times.'),
          q('p1-tim-5-2', '4 owls each hold 2 acorns. How many acorns altogether?', ['6', '8', '10', '12'], '8', '4 groups of 2 = 8.', 'Yes! 4 × 2 = 8 acorns.', '2 + 2 + 2 + 2 = 8.'),
          q('p1-tim-5-3', '3 bags each have 5 oranges. How many oranges in total?', ['10', '15', '20', '8'], '15', '3 × 5 = 15.', 'Great! 15 oranges!', 'Count by 5s: 5, 10, 15.'),
          q('p1-tim-5-4', '6 pairs of shoes sit by the door. How many shoes in all?', ['8', '10', '12', '14'], '12', '6 × 2 = 12 shoes.', 'Spot on! 12 shoes!', 'Each pair has 2 shoes: count by 2s six times.'),
          q('p1-tim-5-5', '4 plates each have 3 apples. How many apples in total?', ['7', '10', '12', '15'], '12', '3 + 3 + 3 + 3 = 12.', 'Well done! 4 × 3 = 12 apples.', 'Count 3 four times.'),
        ],
      },
    ],
    examQuestions: [
      q('p1-tim-ex-1', 'What is double 8 (8 + 8)?', ['14', '16', '18', '10'], '16', '8 + 8 = 16.', 'Spot on! 16!', 'Add 8 and 8.'),
      q('p1-tim-ex-2', 'What is 5 × 2?', ['7', '10', '12', '15'], '10', 'Count by 2s five times.', 'Yes! 10!', '5 pairs = 10.'),
      q('p1-tim-ex-3', 'What is 4 × 5?', ['9', '15', '20', '25'], '20', '5, 10, 15, 20!', 'Great! 20!', 'Count by 5s four times.'),
      q('p1-tim-ex-4', 'What is 3 × 10?', ['13', '20', '30', '40'], '30', '3 tens = 30.', 'Spot on! 30!', '10 + 10 + 10 = 30.'),
      q('p1-tim-ex-5', '5 tricycles each have 3 wheels. How many wheels in total?', ['8', '12', '15', '18'], '15', '5 groups of 3 (same as 3 × 5) = 15.', 'Brilliant! 15 wheels!', 'Add 3 five times: 3, 6, 9, 12, 15.'),
    ],
  },
  {
    id: 'sharing',
    order: 5,
    name: 'Sharing Farm',
    subtitle: 'Fair sharing & halves',
    icon: 'pie_chart',
    bgColorClass: 'bg-land-sharing',
    brickColorClass: 'bg-land-sharing',
    levels: [
      {
        levelNumber: 1,
        title: 'Sharing Between 2',
        subtitle: 'Make 2 equal groups',
        questions: [
          q('p1-sha-1-1', 'Share 4 apples equally between 2 chicks. How many each?', ['1', '2', '3', '4'], '2', '2 + 2 = 4.', 'Spot on! 4 ÷ 2 = 2 apples each.', 'Give one to each chick until none remain.'),
          q('p1-sha-1-2', 'Share 6 seeds equally between 2 hens. How many each?', ['2', '3', '4', '6'], '3', '3 + 3 = 6.', 'Yes! 6 ÷ 2 = 3 seeds each.', 'Half of 6 is 3.'),
          q('p1-sha-1-3', 'Share 10 berries equally between 2 children. How many each?', ['4', '5', '6', '8'], '5', '5 + 5 = 10.', 'Great! 10 ÷ 2 = 5 each.', 'Half of 10 is 5.'),
          q('p1-sha-1-4', 'Share 8 carrots equally between 2 rabbits. How many each?', ['2', '3', '4', '6'], '4', '4 + 4 = 8.', 'Spot on! 8 ÷ 2 = 4 each.', 'What number doubled makes 8?'),
          q('p1-sha-1-5', 'Share 12 eggs into 2 equal baskets. How many in each basket?', ['4', '5', '6', '8'], '6', '6 + 6 = 12.', 'Right! 12 ÷ 2 = 6 eggs each.', 'Half of 12 is 6.'),
        ],
      },
      {
        levelNumber: 2,
        title: 'Halves of Numbers',
        subtitle: 'Find half cleanly',
        questions: [
          q('p1-sha-2-1', 'What is half of 2?', ['0', '1', '2', '4'], '1', 'Share 2 into 2 equal parts.', 'Spot on! Half of 2 is 1.', '1 + 1 = 2.'),
          q('p1-sha-2-2', 'What is half of 14?', ['5', '6', '7', '8'], '7', '7 + 7 = 14.', 'Yes! Half of 14 is 7.', 'Double what makes 14?'),
          q('p1-sha-2-3', 'What is half of 16?', ['6', '7', '8', '9'], '8', '8 + 8 = 16.', 'Great! Half of 16 is 8.', 'Divide 16 by 2.'),
          q('p1-sha-2-4', 'What is half of 20?', ['5', '10', '12', '15'], '10', '10 + 10 = 20.', 'Spot on! Half of 20 is 10.', 'Split 2 tens into 2 equal halves.'),
          q('p1-sha-2-5', 'What is half of 18?', ['7', '8', '9', '10'], '9', '9 + 9 = 18.', 'Well done! Half of 18 is 9.', 'Double 9 equals 18.'),
        ],
      },
      {
        levelNumber: 3,
        title: 'Sharing Among 3',
        subtitle: 'Three equal shares',
        questions: [
          q('p1-sha-3-1', 'Share 6 mangoes equally among 3 friends. How many each?', ['1', '2', '3', '4'], '2', '2 + 2 + 2 = 6.', 'Spot on! 6 ÷ 3 = 2 each.', '3 groups of 2 make 6.'),
          q('p1-sha-3-2', 'Share 9 bananas equally among 3 monkeys. How many each?', ['2', '3', '4', '5'], '3', '3 + 3 + 3 = 9.', 'Yes! 9 ÷ 3 = 3 each.', 'What times 3 makes 9?'),
          q('p1-sha-3-3', 'Share 12 oranges into 3 equal bowls. How many per bowl?', ['3', '4', '5', '6'], '4', '4 + 4 + 4 = 12.', 'Great! 12 ÷ 3 = 4 oranges.', '3 × 4 = 12.'),
          q('p1-sha-3-4', 'Share 15 nuts among 3 squirrels. How many each?', ['3', '4', '5', '6'], '5', '5 + 5 + 5 = 15.', 'Spot on! 15 ÷ 3 = 5 each.', '3 × 5 = 15.'),
          q('p1-sha-3-5', 'Share 3 plums among 3 chicks. How many each?', ['0', '1', '2', '3'], '1', 'Each chick gets 1 plum!', 'Right! 3 ÷ 3 = 1 each.', '3 divided by 3 is 1.'),
        ],
      },
      {
        levelNumber: 4,
        title: 'Sharing Among 4 & 5',
        subtitle: 'Fair farm baskets',
        questions: [
          q('p1-sha-4-1', 'Share 8 apples equally among 4 kids. How many each?', ['1', '2', '3', '4'], '2', '2 + 2 + 2 + 2 = 8.', 'Spot on! 8 ÷ 4 = 2 each.', '4 × 2 = 8.'),
          q('p1-sha-4-2', 'Share 10 plums among 5 ducks. How many each?', ['1', '2', '3', '5'], '2', '5 × 2 = 10.', 'Yes! 10 ÷ 5 = 2 each.', 'Give 2 to each of the 5 ducks.'),
          q('p1-sha-4-3', 'Share 15 sweets among 5 children. How many each?', ['2', '3', '4', '5'], '3', '5 × 3 = 15.', 'Great! 15 ÷ 5 = 3 each.', 'Count by 3s five times or 5s to 15.'),
          q('p1-sha-4-4', 'Share 12 toy cars into 4 equal boxes. How many in each?', ['2', '3', '4', '6'], '3', '4 × 3 = 12.', 'Spot on! 12 ÷ 4 = 3 cars.', 'What times 4 makes 12?'),
          q('p1-sha-4-5', 'Share 20 stickers among 5 friends. How many each?', ['2', '3', '4', '5'], '4', '5 × 4 = 20.', 'Well done! 20 ÷ 5 = 4 each.', 'Count in 5s to 20: 5, 10, 15, 20.'),
        ],
      },
      {
        levelNumber: 5,
        title: 'Farm Sharing Stories',
        subtitle: 'Equal baskets & teams',
        questions: [
          q('p1-sha-5-1', 'Mother Hen has 16 corn grains for 4 chicks. How many each?', ['3', '4', '5', '6'], '4', '4 + 4 + 4 + 4 = 16.', 'Spot on! 16 ÷ 4 = 4 grains each.', '4 × 4 = 16.'),
          q('p1-sha-5-2', '10 children line up in pairs of 2. How many pairs?', ['3', '4', '5', '6'], '5', '10 ÷ 2 = 5 pairs.', 'Yes! 5 pairs!', 'Count by 2s to 10.'),
          q('p1-sha-5-3', '14 eggs are shared into 2 trays equally. How many per tray?', ['6', '7', '8', '9'], '7', '7 + 7 = 14.', 'Great! 7 eggs per tray.', 'Half of 14 is 7.'),
          q('p1-sha-5-4', '20 flowers are put into 2 equal vases. How many in each vase?', ['5', '8', '10', '12'], '10', 'Half of 20 is 10.', 'Spot on! 10 flowers each.', '10 + 10 = 20.'),
          q('p1-sha-5-5', '9 biscuits are shared equally by 3 friends. How many each?', ['2', '3', '4', '5'], '3', '3 × 3 = 9.', 'Well done! 3 biscuits each.', 'Divide 9 by 3.'),
        ],
      },
    ],
    examQuestions: [
      q('p1-sha-ex-1', 'What is half of 12?', ['4', '5', '6', '8'], '6', '6 + 6 = 12.', 'Spot on! 6!', 'Split 12 into 2 equal parts.'),
      q('p1-sha-ex-2', 'Share 10 apples between 2 children. How many each?', ['3', '4', '5', '6'], '5', '10 ÷ 2 = 5.', 'Yes! 5 apples each!', '5 + 5 = 10.'),
      q('p1-sha-ex-3', 'Share 12 berries among 3 chicks. How many each?', ['3', '4', '5', '6'], '4', '3 × 4 = 12.', 'Great! 4 berries each!', 'Divide 12 by 3.'),
      q('p1-sha-ex-4', 'Share 15 grapes among 5 friends. How many each?', ['2', '3', '4', '5'], '3', '5 × 3 = 15.', 'Spot on! 3 grapes each!', 'Count in 5s to 15.'),
      q('p1-sha-ex-5', 'What is half of 20?', ['5', '10', '12', '15'], '10', '10 + 10 = 20.', 'Brilliant! 10!', '20 ÷ 2 = 10.'),
    ],
  },
  {
    id: 'fraction',
    order: 6,
    name: 'Fraction Bakery',
    subtitle: 'Whole, halves & quarters',
    icon: 'bakery_dining',
    bgColorClass: 'bg-land-fraction',
    brickColorClass: 'bg-land-fraction',
    levels: [
      {
        levelNumber: 1,
        title: 'Whole & Half',
        subtitle: 'Cut cakes into 2 equal parts',
        questions: [
          q('p1-fra-1-1', 'A cake is cut into 2 equal slices. What is 1 slice called?', ['A whole', 'One half', 'One quarter', 'Two wholes'], 'One half', '2 equal parts make halves!', 'Spot on! 1 out of 2 equal slices is one half.', 'Look at the shaded piece out of 2.', undefined, 'Halves', { kind: 'fraction', numerator: 1, denominator: 2, label: 'Cake' }),
          q('p1-fra-1-2', 'How many halves make 1 whole pie?', ['1', '2', '3', '4'], '2', 'Cut 1 pie down the middle: you get 2 halves.', 'Yes! 2 halves make 1 whole.', 'Count the 2 equal sides of a whole pie.'),
          q('p1-fra-1-3', 'Which fraction writes one half?', ['1/2', '1/3', '1/4', '2/1'], '1/2', '1 part out of 2 equal parts = 1/2.', 'Great! 1/2 means one half.', 'Bottom number = total equal parts (2).'),
          q('p1-fra-1-4', 'To share a bread loaf in half, both pieces must be ___?', ['Different sizes', 'Equal sizes', 'Broken', 'Tiny'], 'Equal sizes', 'Halves are always fair and equal!', 'Spot on! Halves must be equal sizes.', 'Fair sharing means the same size.'),
          q('p1-fra-1-5', '2/2 of a pizza is the same as ___?', ['Half a pizza', '1 whole pizza', 'A quarter', 'Nothing'], '1 whole pizza', 'Both of the 2 slices together make the whole!', 'Right! 2/2 = 1 whole.', 'Put both halves back together!'),
        ],
      },
      {
        levelNumber: 2,
        title: 'Quarters (1/4)',
        subtitle: 'Four equal bakery slices',
        questions: [
          q('p1-fra-2-1', 'What fraction of this pie is shaded?', ['1/2', '1/3', '1/4', '3/4'], '1/4', 'Count 1 shaded slice out of 4 equal slices.', 'Spot on! 1/4 is shaded!', 'Top = shaded (1), Bottom = total slices (4).', undefined, 'Quarters', { kind: 'fraction', numerator: 1, denominator: 4, label: 'Pie' }),
          q('p1-fra-2-2', 'How many quarters make 1 whole tart?', ['2', '3', '4', '5'], '4', 'A tart cut in quarters has 4 equal pieces.', 'Yes! 4 quarters = 1 whole.', 'Quarter means 4 equal parts.'),
          q('p1-fra-2-3', 'Which fraction means one quarter?', ['1/2', '1/4', '4/1', '2/4'], '1/4', '1 out of 4 equal pieces.', 'Great! 1/4 is one quarter.', 'Quarter starts with 4 on the bottom!'),
          q('p1-fra-2-4', '4 friends share 1 pizza equally. Each gets ___?', ['1/2', '1/3', '1/4', '2/4'], '1/4', '1 pizza cut into 4 equal slices gives 1/4 each.', 'Spot on! Each friend gets 1/4.', '4 friends means 4 equal parts.'),
          q('p1-fra-2-5', 'Look at the pie: what fraction is shaded?', ['1/4', '2/4', '3/4', '4/4'], '3/4', 'Count the shaded slices: 3 out of 4.', 'Well done! 3/4 is shaded!', '3 shaded out of 4 total.', undefined, 'Quarters', { kind: 'fraction', numerator: 3, denominator: 4, label: 'Pie' }),
        ],
      },
      {
        levelNumber: 3,
        title: 'Comparing Halves & Quarters',
        subtitle: 'Which slice is bigger?',
        questions: [
          q('p1-fra-3-1', 'Which slice of the same cake is bigger: 1/2 or 1/4?', ['1/2', '1/4', 'Both equal', 'Cannot tell'], '1/2', 'Sharing between 2 gives bigger slices than sharing among 4!', 'Spot on! 1/2 is bigger than 1/4.', 'Think: 2 slices vs 4 slices of the same cake.'),
          q('p1-fra-3-2', 'How many quarters equal one half (1/2)?', ['1', '2', '3', '4'], '2', 'Look at 2/4 of a circle — it fills half!', 'Yes! 2 quarters = 1 half.', 'Cut each half in two: 2 quarters!'),
          q('p1-fra-3-3', 'What fraction of this biscuit is shaded?', ['1/2', '2/4', '3/4', '1/3'], '1/2', '1 out of 2 equal halves.', 'Great! 1/2!', 'Count shaded vs total equal parts.', undefined, 'Compare', { kind: 'fraction', numerator: 1, denominator: 2, label: 'Biscuit' }),
          q('p1-fra-3-4', 'If you eat 1/4 of a tart, how much is left?', ['1/4', '2/4', '3/4', '4/4'], '3/4', '4 quarters take away 1 quarter leaves 3 quarters.', 'Spot on! 3/4 is left.', '4 - 1 = 3 quarters remaining.'),
          q('p1-fra-3-5', 'What fraction of a shape has 4 out of 4 parts shaded?', ['1/4', '2/4', '3/4', '1 whole'], '1 whole', 'All 4 quarters make 1 whole!', 'Right! 4/4 = 1 whole.', 'Every piece is shaded!'),
        ],
      },
      {
        levelNumber: 4,
        title: 'Bakery Parts',
        subtitle: 'Count equal pieces',
        questions: [
          q('p1-fra-4-1', 'Bear Chef cuts a loaf into 2 equal pieces and gives 1 away. How much is left?', ['1/2', '1/4', '3/4', '1 whole'], '1/2', '1 out of 2 equal pieces left.', 'Spot on! 1/2 of the loaf is left.', '2 halves minus 1 half = 1 half.'),
          q('p1-fra-4-2', 'What is half of 8 cupcakes?', ['2', '4', '6', '8'], '4', 'Split 8 into 2 equal boxes: 4 each.', 'Yes! Half of 8 is 4 cupcakes.', '4 + 4 = 8.'),
          q('p1-fra-4-3', 'What is half of 4 muffins?', ['1', '2', '3', '4'], '2', '2 + 2 = 4.', 'Great! Half of 4 is 2 muffins.', 'Share 4 muffins equally between 2.'),
          q('p1-fra-4-4', 'What is 1/4 of 4 cookies?', ['1', '2', '3', '4'], '1', 'Share 4 cookies equally into 4 parts: 1 cookie each!', 'Spot on! 1/4 of 4 is 1 cookie.', '4 ÷ 4 = 1.'),
          q('p1-fra-4-5', 'What is 1/4 of 8 strawberries?', ['1', '2', '3', '4'], '2', 'Share 8 strawberries into 4 equal groups: 2 each.', 'Well done! 1/4 of 8 is 2.', '4 × 2 = 8.'),
        ],
      },
      {
        levelNumber: 5,
        title: 'Bakery Story Puzzles',
        subtitle: 'Halves & quarters in real life',
        questions: [
          q('p1-fra-5-1', 'Tobi eats half of 10 biscuits. How many did he eat?', ['2', '4', '5', '6'], '5', 'Half of 10 is 5.', 'Spot on! 5 biscuits!', '5 + 5 = 10.'),
          q('p1-fra-5-2', 'A square sandwich is cut diagonally into 2 equal triangles. Each triangle is ___?', ['1/2', '1/4', '1/3', '2/2'], '1/2', '2 equal parts of 1 sandwich = 1/2 each.', 'Yes! Each triangle is 1/2.', 'Count how many equal pieces!'),
          q('p1-fra-5-3', '4 children share 1 big pancake equally. What fraction does each get?', ['1/2', '1/3', '1/4', '2/4'], '1/4', '1 pancake shared among 4 = 1/4 each.', 'Great! 1/4 each!', '4 equal parts = quarters.'),
          q('p1-fra-5-4', 'What is half of 6 jam tarts?', ['2', '3', '4', '6'], '3', '3 + 3 = 6.', 'Spot on! 3 jam tarts!', 'Split 6 in half.'),
          q('p1-fra-5-5', 'Ada shades 2 parts of a 4-part bar. Which fraction is shaded?', ['1/4', '2/4', '3/4', '4/4'], '2/4', '2 shaded out of 4 equal parts = 2/4.', 'Well done! 2/4 (one half)!', 'Top = 2 shaded, Bottom = 4 total.'),
        ],
      },
    ],
    examQuestions: [
      q('p1-fra-ex-1', 'What fraction is shaded?', ['1/2', '1/3', '1/4', '3/4'], '1/4', '1 shaded out of 4 equal slices.', 'Spot on! 1/4!', 'Count shaded out of total parts.', undefined, 'Exam', { kind: 'fraction', numerator: 1, denominator: 4, label: 'Tart' }),
      q('p1-fra-ex-2', 'How many halves make 1 whole?', ['1', '2', '3', '4'], '2', '2 equal halves make 1 whole.', 'Yes! 2 halves!', 'Think of cutting 1 apple in half.'),
      q('p1-fra-ex-3', 'What is half of 10 cakes?', ['2', '4', '5', '6'], '5', '5 + 5 = 10.', 'Great! 5 cakes!', '10 ÷ 2 = 5.'),
      q('p1-fra-ex-4', 'Which is bigger: 1/2 or 1/4 of the same pizza?', ['1/2', '1/4', 'Equal', 'Neither'], '1/2', 'Fewer slices means bigger pieces!', 'Spot on! 1/2 is bigger!', 'Sharing by 2 gives larger pieces than 4.'),
      q('p1-fra-ex-5', '4 friends share 1 pie equally. Each gets ___?', ['1/2', '1/3', '1/4', '3/4'], '1/4', '1 out of 4 equal slices = 1/4.', 'Brilliant! 1/4!', 'Quarter means 4 equal shares.'),
    ],
  },
  {
    id: 'naira',
    order: 7,
    name: 'Naira Market',
    subtitle: '₦5, ₦10, ₦20 & ₦50 notes',
    icon: 'payments',
    bgColorClass: 'bg-land-naira',
    brickColorClass: 'bg-land-naira',
    levels: [
      {
        levelNumber: 1,
        title: 'Knowing Naira Notes',
        subtitle: 'Count ₦5, ₦10 & ₦20 notes',
        questions: [
          q('p1-nai-1-1', 'How much money is shown here?', ['₦10', '₦15', '₦20', '₦25'], '₦15', '₦10 + ₦5 = ₦15.', 'Spot on! ₦10 + ₦5 = ₦15.', 'Add both Naira notes.', undefined, 'Naira', { kind: 'naira', notes: [10, 5] }),
          q('p1-nai-1-2', 'How much is two ₦10 notes?', ['₦10', '₦15', '₦20', '₦30'], '₦20', '10 + 10 = 20.', 'Yes! ₦20!', 'Count by 10s twice.', undefined, 'Naira', { kind: 'naira', notes: [10, 10] }),
          q('p1-nai-1-3', 'How much is two ₦5 notes?', ['₦5', '₦10', '₦15', '₦20'], '₦10', '5 + 5 = 10.', 'Great! ₦10!', 'Double ₦5.'),
          q('p1-nai-1-4', 'Which note has the biggest value: ₦5, ₦10, ₦20, ₦50?', ['₦5', '₦10', '₦20', '₦50'], '₦50', '50 is larger than 5, 10, and 20.', 'Spot on! ₦50 is the biggest.', 'Compare the numbers on the notes.'),
          q('p1-nai-1-5', 'How much is ₦20 + ₦10?', ['₦25', '₦30', '₦40', '₦50'], '₦30', '20 + 10 = 30.', 'Right! ₦30!', '2 tens + 1 ten = 3 tens.', undefined, 'Naira', { kind: 'naira', notes: [20, 10] }),
        ],
      },
      {
        levelNumber: 2,
        title: 'Counting ₦5 & ₦10 Notes',
        subtitle: 'Skip count money',
        questions: [
          q('p1-nai-2-1', 'How much is three ₦5 notes?', ['₦10', '₦15', '₦20', '₦25'], '₦15', '5, 10, 15!', 'Spot on! ₦15!', 'Add ₦5 + ₦5 + ₦5.'),
          q('p1-nai-2-2', 'How much is three ₦10 notes?', ['₦20', '₦30', '₦40', '₦50'], '₦30', '10, 20, 30!', 'Yes! ₦30!', 'Count by 10s three times.'),
          q('p1-nai-2-3', 'How much is ₦20 + ₦20?', ['₦20', '₦30', '₦40', '₦50'], '₦40', '20 + 20 = 40.', 'Great! ₦40!', '2 tens + 2 tens = 4 tens.', undefined, 'Naira', { kind: 'naira', notes: [20, 20] }),
          q('p1-nai-2-4', 'How many ₦10 notes make ₦50?', ['2', '4', '5', '10'], '5', '10, 20, 30, 40, 50 — that is 5 notes!', 'Spot on! Five ₦10 notes make ₦50.', 'Count by 10s up to 50.'),
          q('p1-nai-2-5', 'How much is ₦20 + ₦5?', ['₦20', '₦25', '₦30', '₦35'], '₦25', '20 + 5 = 25.', 'Well done! ₦25!', 'Count 5 on from 20.'),
        ],
      },
      {
        levelNumber: 3,
        title: 'Small Market Shopping',
        subtitle: 'Add two prices',
        questions: [
          q('p1-nai-3-1', 'A pencil is ₦10 and an eraser is ₦5. Total cost?', ['₦10', '₦15', '₦20', '₦25'], '₦15', '10 + 5 = 15.', 'Spot on! ₦15 total.', 'Add ₦10 and ₦5.'),
          q('p1-nai-3-2', 'An orange costs ₦20 and a banana costs ₦10. Total cost?', ['₦20', '₦25', '₦30', '₦40'], '₦30', '20 + 10 = 30.', 'Yes! ₦30 total.', 'Add ₦20 and ₦10.'),
          q('p1-nai-3-3', 'A sweet is ₦5 and a biscuit is ₦20. How much altogether?', ['₦15', '₦20', '₦25', '₦30'], '₦25', '20 + 5 = 25.', 'Great! ₦25!', 'Start at 20 and count on 5.'),
          q('p1-nai-3-4', 'Two apples cost ₦20 each. Total cost?', ['₦20', '₦30', '₦40', '₦50'], '₦40', '20 + 20 = 40.', 'Spot on! ₦40!', 'Double ₦20.'),
          q('p1-nai-3-5', 'A ruler costs ₦15 and a sticker costs ₦5. Total?', ['₦15', '₦20', '₦25', '₦30'], '₦20', '15 + 5 = 20.', 'Right! ₦20!', 'Count 5 up from 15.'),
        ],
      },
      {
        levelNumber: 4,
        title: 'Change from ₦20 & ₦50',
        subtitle: 'Subtract to find change',
        questions: [
          q('p1-nai-4-1', 'You pay ₦20 for a ₦10 sweet. What is your change?', ['₦5', '₦10', '₦15', '₦20'], '₦10', '20 - 10 = 10.', 'Spot on! ₦10 change.', 'Take away 10 from 20.'),
          q('p1-nai-4-2', 'You pay ₦20 for a ₦15 pencil. What is your change?', ['₦5', '₦10', '₦15', '₦20'], '₦5', '20 - 15 = 5.', 'Yes! ₦5 change.', 'Count up from 15 to 20.'),
          q('p1-nai-4-3', 'You pay ₦50 for a ₦30 snack. What is your change?', ['₦10', '₦20', '₦30', '₦40'], '₦20', '50 - 30 = 20.', 'Great! ₦20 change.', '5 tens minus 3 tens = 2 tens.'),
          q('p1-nai-4-4', 'You pay ₦50 for a ₦40 book. What is your change?', ['₦5', '₦10', '₦15', '₦20'], '₦10', '50 - 40 = 10.', 'Spot on! ₦10 change.', 'Count from 40 to 50.'),
          q('p1-nai-4-5', 'You pay ₦10 for a ₦5 candy. What is your change?', ['₦2', '₦5', '₦8', '₦10'], '₦5', '10 - 5 = 5.', 'Well done! ₦5 change.', 'Half of 10 is 5.'),
        ],
      },
      {
        levelNumber: 5,
        title: 'Market Day Stories',
        subtitle: 'Naira puzzles',
        questions: [
          q('p1-nai-5-1', 'Neema has ₦50. She buys juice for ₦20. How much is left?', ['₦20', '₦25', '₦30', '₦40'], '₦30', '50 - 20 = 30.', 'Spot on! ₦30 left.', 'Subtract 20 from 50.'),
          q('p1-nai-5-2', 'How much is ₦20 + ₦20 + ₦10?', ['₦30', '₦40', '₦50', '₦60'], '₦50', '20 + 20 = 40, plus 10 = 50.', 'Yes! ₦50!', 'Add all three notes.'),
          q('p1-nai-5-3', 'Tobi buys 3 sweets at ₦5 each. How much does he pay?', ['₦10', '₦15', '₦20', '₦25'], '₦15', '5 + 5 + 5 = 15.', 'Great! ₦15!', 'Count by 5s three times.'),
          q('p1-nai-5-4', 'Which is more: ₦50 or two ₦20 notes?', ['₦50', 'Two ₦20 notes', 'Both equal', '₦20'], '₦50', 'Two ₦20 notes = ₦40, and ₦50 > ₦40.', 'Spot on! ₦50 is more!', 'Add 20 + 20 first, then compare with 50.'),
          q('p1-nai-5-5', 'Ada has ₦35 and gets ₦10 more. How much now?', ['₦40', '₦45', '₦50', '₦25'], '₦45', '35 + 10 = 45.', 'Well done! ₦45!', 'Add 1 ten to 35.'),
        ],
      },
    ],
    examQuestions: [
      q('p1-nai-ex-1', 'How much money is shown here?', ['₦25', '₦30', '₦35', '₦40'], '₦30', '20 + 10 = 30.', 'Spot on! ₦30!', 'Add both notes together.', undefined, 'Exam', { kind: 'naira', notes: [20, 10] }),
      q('p1-nai-ex-2', 'You pay ₦50 for a ₦20 notebook. What is your change?', ['₦20', '₦25', '₦30', '₦40'], '₦30', '50 - 20 = 30.', 'Yes! ₦30 change!', '5 tens minus 2 tens = 3 tens.'),
      q('p1-nai-ex-3', 'A ball costs ₦20 and chalk costs ₦5. Total?', ['₦15', '₦20', '₦25', '₦30'], '₦25', '20 + 5 = 25.', 'Great! ₦25!', 'Add 20 and 5.'),
      q('p1-nai-ex-4', 'How many ₦10 notes make ₦40?', ['2', '3', '4', '5'], '4', '10, 20, 30, 40 = 4 notes!', 'Spot on! 4 notes!', 'Count by 10s to 40.'),
      q('p1-nai-ex-5', 'Zuri buys 2 pencils at ₦10 each. She pays ₦50. Change?', ['₦20', '₦30', '₦40', '₦10'], '₦30', '2 pencils = ₦20; 50 - 20 = ₦30.', 'Brilliant! ₦30 change!', 'Find total cost (10+10=20) then subtract from 50.'),
    ],
  },
  {
    id: 'clock',
    order: 8,
    name: 'Clock Tower',
    subtitle: "O'clock, half past & days",
    icon: 'schedule',
    bgColorClass: 'bg-land-clock',
    brickColorClass: 'bg-land-clock',
    levels: [
      {
        levelNumber: 1,
        title: "Reading O'Clock",
        subtitle: 'Short hand & long hand',
        questions: [
          q('p1-clo-1-1', 'What time does the clock show?', ['2:00', '3:00', '6:00', '12:00'], '3:00', 'Short hand points to 3, long hand points to 12.', 'Spot on! 3:00 (3 o’clock)!', 'Look where the short hour hand points!', undefined, "O'clock", { kind: 'clock', hours: 3, minutes: 0 }),
          q('p1-clo-1-2', 'What time does the clock show?', ['6:00', '7:00', '8:00', '12:00'], '7:00', 'Short hand points to 7, long hand to 12.', 'Yes! 7:00 (7 o’clock)!', 'Check the short hand.', undefined, "O'clock", { kind: 'clock', hours: 7, minutes: 0 }),
          q('p1-clo-1-3', 'At 5 o’clock, where does the long minute hand point?', ['12', '3', '5', '6'], '12', 'For every o’clock time, the long hand points to 12!', 'Great! Straight up at 12.', 'O’clock always points straight up to 12.'),
          q('p1-clo-1-4', 'What time does the clock show?', ['9:00', '10:00', '11:00', '12:00'], '9:00', 'Short hand points to 9, long hand to 12.', 'Spot on! 9:00!', 'Read the short hour hand.', undefined, "O'clock", { kind: 'clock', hours: 9, minutes: 0 }),
          q('p1-clo-1-5', 'What time does the clock show?', ['12:00', '1:00', '6:00', '11:00'], '12:00', 'Both hands point up to 12!', 'Right! 12:00 (12 o’clock)!', 'Look at both hands pointing to 12.', undefined, "O'clock", { kind: 'clock', hours: 12, minutes: 0 }),
        ],
      },
      {
        levelNumber: 2,
        title: 'Half Past',
        subtitle: 'Long hand at 6',
        questions: [
          q('p1-clo-2-1', 'What time does the clock show?', ['2:00', '2:30', '6:00', '3:30'], '2:30', 'Long hand on 6 means :30 (half past 2).', 'Spot on! 2:30 (half past 2)!', 'Short hand is past 2 and long hand is on 6.', undefined, 'Half past', { kind: 'clock', hours: 2, minutes: 30 }),
          q('p1-clo-2-2', 'What time does the clock show?', ['4:00', '4:30', '6:30', '5:30'], '4:30', 'Long hand on 6 = half past, short hand past 4 = 4:30.', 'Yes! 4:30 (half past 4)!', 'Look at the hour hand just past 4.', undefined, 'Half past', { kind: 'clock', hours: 4, minutes: 30 }),
          q('p1-clo-2-3', 'At half past, where does the long minute hand point?', ['12', '3', '6', '9'], '6', 'Halfway around the clock is 6!', 'Great! The long hand points to 6.', 'Half of 12 on the clock face is 6.'),
          q('p1-clo-2-4', 'How many minutes are in half an hour?', ['15', '30', '45', '60'], '30', 'A full hour is 60 minutes, so half is 30!', 'Spot on! 30 minutes.', 'Half of 60 is 30.'),
          q('p1-clo-2-5', 'What time does the clock show?', ['8:00', '8:30', '9:30', '6:30'], '8:30', 'Short hand past 8, long hand on 6.', 'Right! 8:30!', 'Check both hands carefully.', undefined, 'Half past', { kind: 'clock', hours: 8, minutes: 30 }),
        ],
      },
      {
        levelNumber: 3,
        title: 'Morning, Noon & Night',
        subtitle: 'Daily time order',
        questions: [
          q('p1-clo-3-1', 'When do you usually wake up for school?', ['Morning', 'Midnight', 'Evening', 'Late night'], 'Morning', 'The sun rises in the morning!', 'Spot on! Morning!', 'School starts in the morning.'),
          q('p1-clo-3-2', 'Which comes right after morning?', ['Midnight', 'Afternoon', 'Yesterday', 'Last week'], 'Afternoon', 'Morning, then afternoon, then evening.', 'Yes! Afternoon comes after morning.', 'Lunchtime is around noon/afternoon.'),
          q('p1-clo-3-3', 'When do the stars and moon shine brightest?', ['Morning', 'Noon', 'Night', 'Breakfast'], 'Night', 'Stars shine in the night sky!', 'Great! Night time.', 'Look for when it is dark outside.'),
          q('p1-clo-3-4', 'What time is 1 hour after 4:00?', ['3:00', '5:00', '6:00', '4:30'], '5:00', '4 + 1 = 5 o’clock.', 'Spot on! 5:00!', 'Add 1 hour to 4:00.'),
          q('p1-clo-3-5', 'What time is 1 hour before 10:00?', ['8:00', '9:00', '11:00', '10:30'], '9:00', '10 - 1 = 9 o’clock.', 'Well done! 9:00!', 'Count back 1 hour from 10:00.'),
        ],
      },
      {
        levelNumber: 4,
        title: 'Days of the Week',
        subtitle: '7 days in every week',
        questions: [
          q('p1-clo-4-1', 'How many days are in 1 week?', ['5', '6', '7', '10'], '7', 'Monday to Sunday makes 7 days.', 'Spot on! 7 days in a week.', 'Count: Mon, Tue, Wed, Thu, Fri, Sat, Sun.'),
          q('p1-clo-4-2', 'Which day comes right after Monday?', ['Sunday', 'Tuesday', 'Wednesday', 'Friday'], 'Tuesday', 'Monday, Tuesday, Wednesday...', 'Yes! Tuesday!', 'Say the days of the week in order.'),
          q('p1-clo-4-3', 'Which day comes right before Friday?', ['Wednesday', 'Thursday', 'Saturday', 'Monday'], 'Thursday', 'Monday, Tuesday, Wednesday, Thursday, Friday!', 'Great! Thursday!', 'Count from Monday up to Friday.'),
          q('p1-clo-4-4', 'If today is Saturday, what day is tomorrow?', ['Friday', 'Sunday', 'Monday', 'Tuesday'], 'Sunday', 'Saturday then Sunday!', 'Spot on! Sunday!', 'What comes after Saturday?'),
          q('p1-clo-4-5', 'Which two days are the weekend?', ['Monday & Tuesday', 'Wednesday & Thursday', 'Saturday & Sunday', 'Tuesday & Friday'], 'Saturday & Sunday', 'No school on Saturday and Sunday!', 'Right! Saturday & Sunday.', 'Which days do we rest from school?'),
        ],
      },
      {
        levelNumber: 5,
        title: 'Clock Tower Puzzles',
        subtitle: 'Telling time stories',
        questions: [
          q('p1-clo-5-1', 'Maths starts at 9:00 and lasts 1 hour. When does it end?', ['9:30', '10:00', '11:00', '8:00'], '10:00', '9:00 + 1 hour = 10:00.', 'Spot on! 10:00!', 'Add 1 to 9.'),
          q('p1-clo-5-2', 'What time does the clock show?', ['5:00', '6:00', '7:00', '12:00'], '6:00', 'Short hand points down to 6, long hand up to 12.', 'Yes! 6:00!', 'Short hand on 6, long hand on 12.', undefined, 'Time', { kind: 'clock', hours: 6, minutes: 0 }),
          q('p1-clo-5-3', 'If today is Wednesday, what day was yesterday?', ['Tuesday', 'Thursday', 'Friday', 'Monday'], 'Tuesday', 'The day before Wednesday is Tuesday.', 'Great! Tuesday!', 'Go one day back from Wednesday.'),
          q('p1-clo-5-4', 'How many minutes are in 1 full hour?', ['30', '45', '60', '100'], '60', '60 minutes make 1 full hour.', 'Spot on! 60 minutes.', 'Half hour is 30, full hour is double 30!'),
          q('p1-clo-5-5', 'What time does the clock show?', ['10:00', '10:30', '11:30', '6:30'], '10:30', 'Short hand past 10, long hand on 6.', 'Well done! 10:30!', 'Half past 10!', undefined, 'Time', { kind: 'clock', hours: 10, minutes: 30 }),
        ],
      },
    ],
    examQuestions: [
      q('p1-clo-ex-1', 'What time does the clock show?', ['4:00', '5:00', '6:00', '12:00'], '5:00', 'Short hand on 5, long hand on 12.', 'Spot on! 5:00!', 'Check the short hour hand.', undefined, 'Exam', { kind: 'clock', hours: 5, minutes: 0 }),
      q('p1-clo-ex-2', 'What time does the clock show?', ['7:00', '7:30', '8:30', '6:30'], '7:30', 'Short hand past 7, long hand on 6 = 7:30.', 'Yes! 7:30 (half past 7)!', 'Long hand on 6 means :30.', undefined, 'Exam', { kind: 'clock', hours: 7, minutes: 30 }),
      q('p1-clo-ex-3', 'How many days are in 1 week?', ['5', '6', '7', '12'], '7', 'Count Monday through Sunday.', 'Great! 7 days!', 'There are 7 days in a week.'),
      q('p1-clo-ex-4', 'Which day comes right after Thursday?', ['Wednesday', 'Friday', 'Saturday', 'Sunday'], 'Friday', 'Thursday then Friday!', 'Spot on! Friday!', 'Say the days of the week.'),
      q('p1-clo-ex-5', 'Playtime starts at 11:00 for 1 hour. When does it end?', ['10:00', '11:30', '12:00', '1:00'], '12:00', '11:00 + 1 hour = 12:00.', 'Brilliant! 12:00!', 'Add 1 hour to 11:00.'),
    ],
  },
  {
    id: 'measuring',
    order: 9,
    name: 'Measuring Workshop',
    subtitle: 'Length, weight & capacity',
    icon: 'straighten',
    bgColorClass: 'bg-land-measuring',
    brickColorClass: 'bg-land-measuring',
    levels: [
      {
        levelNumber: 1,
        title: 'Long, Short & Tall',
        subtitle: 'Compare lengths',
        questions: [
          q('p1-mea-1-1', 'Which is usually longer: a school bus or a pencil?', ['School bus', 'Pencil', 'Same length', 'Eraser'], 'School bus', 'A bus can fit many children inside!', 'Spot on! A school bus is much longer.', 'Picture a bus next to a pencil.'),
          q('p1-mea-1-2', 'A red ribbon is 8 cubes long. A blue ribbon is 5 cubes long. Which is shorter?', ['Red ribbon', 'Blue ribbon', 'Same', 'Neither'], 'Blue ribbon', '5 is less than 8.', 'Yes! The blue ribbon is shorter.', 'Smaller number means shorter!'),
          q('p1-mea-1-3', 'What tool do we use to measure a book in centimetres?', ['Clock', 'Ruler', 'Cup', 'Spoon'], 'Ruler', 'Rulers have cm marks to measure length!', 'Great! A ruler!', 'Which tool has centimetres marked on it?'),
          q('p1-mea-1-4', 'A stick is 10 cm long and another is 6 cm long. How much longer is the first stick?', ['3 cm', '4 cm', '6 cm', '16 cm'], '4 cm', '10 - 6 = 4 cm.', 'Spot on! 4 cm longer.', 'Find the difference: 10 - 6.'),
          q('p1-mea-1-5', 'Two pencils end-to-end are 7 cm and 5 cm. Total length?', ['2 cm', '10 cm', '12 cm', '14 cm'], '12 cm', '7 + 5 = 12 cm.', 'Right! 12 cm total.', 'Add 7 and 5 together.'),
        ],
      },
      {
        levelNumber: 2,
        title: 'Heavy & Light',
        subtitle: 'Compare weights',
        questions: [
          q('p1-mea-2-1', 'Which is heavier: a watermelon or a feather?', ['Feather', 'Watermelon', 'Same weight', 'Leaf'], 'Watermelon', 'A watermelon feels heavy in your hands!', 'Spot on! A watermelon is much heavier.', 'Which one is harder to lift?'),
          q('p1-mea-2-2', 'Which is lighter: a paperclip or a brick?', ['Brick', 'Paperclip', 'Same weight', 'Stone'], 'Paperclip', 'A paperclip is tiny and easy to blow away!', 'Yes! A paperclip is lighter.', 'Lighter means weighs less.'),
          q('p1-mea-2-3', 'On a balance scale, the side that goes DOWN is ___?', ['Lighter', 'Heavier', 'Empty', 'Shorter'], 'Heavier', 'Like a seesaw, the heavier side sinks down!', 'Great! The heavier side goes down.', 'Think about sitting on a seesaw!'),
          q('p1-mea-2-4', 'A bag of rice weighs 5 kg and a yam weighs 2 kg. Total weight?', ['3 kg', '5 kg', '7 kg', '10 kg'], '7 kg', '5 + 2 = 7 kg.', 'Spot on! 7 kg!', 'Add 5 and 2.'),
          q('p1-mea-2-5', 'What unit do we use for heavy things like bags of rice?', ['Centimetres', 'Kilograms (kg)', 'Minutes', 'Naira'], 'Kilograms (kg)', 'Weight on scales is measured in kg!', 'Well done! Kilograms (kg)!', 'Minutes measure time; cm measures length.'),
        ],
      },
      {
        levelNumber: 3,
        title: 'Full & Empty',
        subtitle: 'Capacity in jugs & cups',
        questions: [
          q('p1-mea-3-1', 'Which holds more water: a bucket or a teacup?', ['Teacup', 'Bucket', 'Same', 'Spoon'], 'Bucket', 'A big bucket holds lots of cups of water!', 'Spot on! A bucket holds more.', 'Compare the size of a bucket and a cup.'),
          q('p1-mea-3-2', 'When a glass has no juice at all inside, it is ___?', ['Full', 'Half full', 'Empty', 'Heavy'], 'Empty', 'Zero juice means empty!', 'Yes! Empty!', 'Nothing inside = empty.'),
          q('p1-mea-3-3', 'A jug holds 4 cups of water. How many cups fill 2 jugs?', ['4', '6', '8', '10'], '8', '4 + 4 = 8 cups.', 'Great! 8 cups!', 'Double 4 cups.'),
          q('p1-mea-3-4', 'Which holds the LEAST water?', ['Swimming pool', 'Bucket', 'Teaspoon', 'Jug'], 'Teaspoon', 'A tiny teaspoon only holds a few drops!', 'Spot on! A teaspoon!', 'Pick the smallest container.'),
          q('p1-mea-3-5', 'If a bottle is full (10 cups) and you pour out 3 cups, how many cups remain?', ['6', '7', '8', '13'], '7', '10 - 3 = 7 cups.', 'Right! 7 cups remain.', 'Take 3 away from 10.'),
        ],
      },
      {
        levelNumber: 4,
        title: 'Using Centimetres',
        subtitle: 'Read ruler lengths',
        questions: [
          q('p1-mea-4-1', 'A crayon goes from 0 cm to 9 cm on a ruler. How long is it?', ['7 cm', '8 cm', '9 cm', '10 cm'], '9 cm', 'Starting at 0, look at the end number!', 'Spot on! 9 cm!', 'From 0 to 9 is 9 cm.'),
          q('p1-mea-4-2', 'A ribbon is 12 cm long. We cut off 2 cm. How long now?', ['8 cm', '10 cm', '12 cm', '14 cm'], '10 cm', '12 - 2 = 10 cm.', 'Yes! 10 cm!', 'Subtract 2 from 12.'),
          q('p1-mea-4-3', 'Which unit measures small lengths on your notebook?', ['Kilograms', 'Centimetres (cm)', 'Hours', 'Litres'], 'Centimetres (cm)', 'Your school ruler uses cm!', 'Great! Centimetres (cm)!', 'Look at the marks on a ruler.'),
          q('p1-mea-4-4', 'A block is 4 cm tall. How tall is a tower of 3 blocks?', ['7 cm', '10 cm', '12 cm', '16 cm'], '12 cm', '4 + 4 + 4 = 12 cm.', 'Spot on! 12 cm tall!', 'Add 4 three times.'),
          q('p1-mea-4-5', 'A leaf is 6 cm and a twig is 9 cm. How much longer is the twig?', ['2 cm', '3 cm', '4 cm', '15 cm'], '3 cm', '9 - 6 = 3 cm.', 'Well done! 3 cm longer.', 'Subtract 6 from 9.'),
        ],
      },
      {
        levelNumber: 5,
        title: 'Workshop Puzzles',
        subtitle: 'Mixed measuring sums',
        questions: [
          q('p1-mea-5-1', 'Which is taller: a giraffe or a puppy?', ['Puppy', 'Giraffe', 'Same height', 'Ant'], 'Giraffe', 'Giraffes have very long necks!', 'Spot on! A giraffe is taller.', 'Which animal reaches tree tops?'),
          q('p1-mea-5-2', 'Beaver stacks two planks: 8 cm and 7 cm. Total length?', ['14 cm', '15 cm', '16 cm', '1 cm'], '15 cm', '8 + 7 = 15 cm.', 'Yes! 15 cm!', 'Add 8 and 7.'),
          q('p1-mea-5-3', 'A pumpkin weighs 6 kg and a melon weighs 3 kg. How much heavier is the pumpkin?', ['2 kg', '3 kg', '6 kg', '9 kg'], '3 kg', '6 - 3 = 3 kg.', 'Great! 3 kg heavier.', 'Take 3 from 6.'),
          q('p1-mea-5-4', 'A beaker has 20 ml of water. You add 10 ml more. How much now?', ['10 ml', '20 ml', '30 ml', '40 ml'], '30 ml', '20 + 10 = 30 ml.', 'Spot on! 30 ml!', 'Add 20 and 10.'),
          q('p1-mea-5-5', 'Which tool tells us how heavy apples are?', ['Ruler', 'Weighing scale', 'Clock', 'Thermometer'], 'Weighing scale', 'Weighing scales measure weight!', 'Well done! Weighing scale!', 'Scales tell weight in kg.'),
        ],
      },
    ],
    examQuestions: [
      q('p1-mea-ex-1', 'A pencil goes from 0 cm to 11 cm. How long is it?', ['9 cm', '10 cm', '11 cm', '12 cm'], '11 cm', 'From 0 to 11 is 11 cm.', 'Spot on! 11 cm!', 'Read the number where it ends.'),
      q('p1-mea-ex-2', 'Which is heavier: a car or a balloon?', ['Balloon', 'Car', 'Same', 'Feather'], 'Car', 'A car is huge and heavy!', 'Yes! A car!', 'Pick the heaviest object.'),
      q('p1-mea-ex-3', 'A jug holds 5 cups. How many cups fill 2 jugs?', ['7', '8', '10', '12'], '10', '5 + 5 = 10 cups.', 'Great! 10 cups!', 'Double 5.'),
      q('p1-mea-ex-4', 'Ribbon A is 14 cm and Ribbon B is 9 cm. Difference?', ['4 cm', '5 cm', '6 cm', '23 cm'], '5 cm', '14 - 9 = 5 cm.', 'Spot on! 5 cm!', 'Subtract 9 from 14.'),
      q('p1-mea-ex-5', 'Two bags weigh 4 kg and 6 kg. Total weight?', ['2 kg', '8 kg', '10 kg', '12 kg'], '10 kg', '4 + 6 = 10 kg.', 'Brilliant! 10 kg!', 'Add 4 and 6.'),
    ],
  },
  {
    id: 'shape',
    order: 10,
    name: 'Shape & Chart Palace',
    subtitle: '2D shapes & picture charts',
    icon: 'category',
    bgColorClass: 'bg-land-shape',
    brickColorClass: 'bg-land-shape',
    levels: [
      {
        levelNumber: 1,
        title: 'Meet 2D Shapes',
        subtitle: 'Circles, triangles & squares',
        questions: [
          q('p1-sha2-1-1', 'What shape is this?', ['Circle', 'Square', 'Triangle', 'Octagon'], 'Triangle', 'It has 3 straight sides and 3 corners!', 'Spot on! A Triangle!', 'Count the sides: 1, 2, 3.', undefined, 'Shapes', { kind: 'shape', shape: 'triangle' }),
          q('p1-sha2-1-2', 'What shape is this?', ['Triangle', 'Square', 'Circle', 'Pentagon'], 'Square', 'It has 4 equal straight sides and 4 square corners!', 'Yes! A Square!', 'Count 4 equal sides.', undefined, 'Shapes', { kind: 'shape', shape: 'square' }),
          q('p1-sha2-1-3', 'What shape is this?', ['Square', 'Triangle', 'Circle', 'Hexagon'], 'Circle', 'It is completely round with 1 curved side and 0 corners!', 'Great! A Circle!', 'Look at the round curved edge.', undefined, 'Shapes', { kind: 'shape', shape: 'circle' }),
          q('p1-sha2-1-4', 'Which shape looks like a door or a chalkboard?', ['Circle', 'Rectangle', 'Triangle', 'Star'], 'Rectangle', 'A rectangle has 2 long sides and 2 short sides.', 'Spot on! A Rectangle!', 'Look at the shape of a door.'),
          q('p1-sha2-1-5', 'How many corners does a circle have?', ['0', '1', '3', '4'], '0', 'A circle is smooth and round — no sharp corners!', 'Right! 0 corners!', 'Can you feel any pointy corners on a circle?'),
        ],
      },
      {
        levelNumber: 2,
        title: 'Sides & Corners',
        subtitle: 'Count flat shape features',
        questions: [
          q('p1-sha2-2-1', 'How many sides does a triangle have?', ['2', '3', '4', '5'], '3', 'Tri means three!', 'Spot on! 3 sides!', 'Count the 3 straight lines of a triangle.'),
          q('p1-sha2-2-2', 'How many corners does a square have?', ['2', '3', '4', '6'], '4', 'Count the 4 corners of a square.', 'Yes! 4 corners!', 'Look at a square window.'),
          q('p1-sha2-2-3', 'How many sides does a rectangle have?', ['3', '4', '5', '6'], '4', 'A rectangle has 4 straight sides.', 'Great! 4 sides!', '2 long sides + 2 short sides = 4 sides.'),
          q('p1-sha2-2-4', 'What shape has 5 sides?', ['Triangle', 'Square', 'Pentagon', 'Circle'], 'Pentagon', 'Count the 5 sides of this shape!', 'Spot on! A Pentagon!', 'Count every side around the shape.', undefined, 'Shapes', { kind: 'shape', shape: 'pentagon' }),
          q('p1-sha2-2-5', 'How many sides are on 2 triangles altogether?', ['3', '5', '6', '8'], '6', '3 + 3 = 6 sides.', 'Well done! 6 sides!', 'Each triangle has 3 sides.'),
        ],
      },
      {
        levelNumber: 3,
        title: 'Sorting & Patterns',
        subtitle: 'What comes next?',
        questions: [
          q('p1-sha2-3-1', 'What comes next: Circle, Square, Circle, Square, ___?', ['Triangle', 'Circle', 'Rectangle', 'Star'], 'Circle', 'The pattern repeats Circle, Square!', 'Spot on! Circle comes next.', 'Say the pattern out loud!'),
          q('p1-sha2-3-2', 'Which shape can roll easily?', ['Cube', 'Ball (Sphere)', 'Box', 'Pyramid'], 'Ball (Sphere)', 'Round balls roll smoothly!', 'Yes! A ball (sphere) rolls!', 'Flat boxes slide, round shapes roll.'),
          q('p1-sha2-3-3', 'In a square, all 4 sides are ___?', ['Different lengths', 'Equal length', 'Curved', 'Missing'], 'Equal length', 'Every side of a square is the exact same length!', 'Great! Equal length!', 'That is what makes a square special.'),
          q('p1-sha2-3-4', 'What comes next: 2, 4, 2, 4, 2, ___?', ['2', '3', '4', '6'], '4', 'The numbers take turns: 2 then 4!', 'Spot on! 4!', 'Look at what follows 2.'),
          q('p1-sha2-3-5', 'How many corners do 2 squares have altogether?', ['4', '6', '8', '10'], '8', '4 + 4 = 8 corners.', 'Right! 8 corners!', 'Double 4 corners.'),
        ],
      },
      {
        levelNumber: 4,
        title: 'Reading Bar Charts',
        subtitle: 'Compare favourite fruits',
        questions: [
          q('p1-sha2-4-1', 'Which fruit got the MOST votes on the chart?', ['Apple', 'Mango', 'Pear', 'All equal'], 'Mango', 'Look for the tallest bar!', 'Spot on! Mango has 6 votes!', 'Compare the heights of the 3 bars.', undefined, 'Charts', { kind: 'barchart', bars: [{ label: 'Apple', value: 4 }, { label: 'Mango', value: 6 }, { label: 'Pear', value: 2 }] }),
          q('p1-sha2-4-2', 'How many children chose Apple on that chart?', ['2', '4', '5', '6'], '4', 'Read the number at the top of the Apple bar.', 'Yes! 4 children chose Apple!', 'Look at the first bar labeled Apple.', undefined, 'Charts', { kind: 'barchart', bars: [{ label: 'Apple', value: 4 }, { label: 'Mango', value: 6 }, { label: 'Pear', value: 2 }] }),
          q('p1-sha2-4-3', 'Which fruit got the FEWEST votes?', ['Apple', 'Mango', 'Pear', 'None'], 'Pear', 'Look for the shortest bar!', 'Great! Pear got only 2 votes.', 'Shortest bar = fewest votes.', undefined, 'Charts', { kind: 'barchart', bars: [{ label: 'Apple', value: 4 }, { label: 'Mango', value: 6 }, { label: 'Pear', value: 2 }] }),
          q('p1-sha2-4-4', 'How many more votes did Mango (6) get than Pear (2)?', ['2', '3', '4', '8'], '4', '6 - 2 = 4 more votes.', 'Spot on! 4 more votes!', 'Subtract 2 from 6.'),
          q('p1-sha2-4-5', 'How many votes in total: Apple (4) + Pear (2)?', ['4', '6', '8', '10'], '6', '4 + 2 = 6.', 'Well done! 6 votes!', 'Add 4 and 2.'),
        ],
      },
      {
        levelNumber: 5,
        title: 'Palace Puzzles',
        subtitle: 'Shapes & charts together',
        questions: [
          q('p1-sha2-5-1', 'Which shape is shown here?', ['Pentagon', 'Hexagon', 'Square', 'Triangle'], 'Hexagon', 'Count the 6 sides!', 'Spot on! Hexagon (6 sides)!', 'Count around the edge: 1, 2, 3, 4, 5, 6.', undefined, 'Shapes', { kind: 'shape', shape: 'hexagon' }),
          q('p1-sha2-5-2', 'How many total pets are on the chart?', ['8', '10', '12', '14'], '10', '5 + 3 + 2 = 10.', 'Yes! 10 pets altogether!', 'Add all three bars together.', undefined, 'Charts', { kind: 'barchart', bars: [{ label: 'Dogs', value: 5 }, { label: 'Cats', value: 3 }, { label: 'Birds', value: 2 }] }),
          q('p1-sha2-5-3', 'A shape has 4 sides, with 2 long sides and 2 short sides. What is it?', ['Triangle', 'Circle', 'Rectangle', 'Pentagon'], 'Rectangle', '2 long + 2 short sides = Rectangle!', 'Great! Rectangle!', 'Think of a notebook cover.'),
          q('p1-sha2-5-4', 'Which pet is the most popular on the chart?', ['Dogs', 'Cats', 'Birds', 'All same'], 'Dogs', 'Dogs have the tallest bar (5)!', 'Spot on! Dogs!', 'Look for the highest number.', undefined, 'Charts', { kind: 'barchart', bars: [{ label: 'Dogs', value: 5 }, { label: 'Cats', value: 3 }, { label: 'Birds', value: 2 }] }),
          q('p1-sha2-5-5', 'How many straight sides does a circle have?', ['0', '1', '2', '4'], '0', 'A circle only has 1 curved line — 0 straight sides.', 'Right! 0 straight sides!', 'Are any lines on a circle straight?'),
        ],
      },
    ],
    examQuestions: [
      q('p1-sha2-ex-1', 'What shape is this?', ['Square', 'Triangle', 'Circle', 'Hexagon'], 'Triangle', 'Count 3 sides and 3 corners.', 'Spot on! Triangle!', '3 straight sides!', undefined, 'Exam', { kind: 'shape', shape: 'triangle' }),
      q('p1-sha2-ex-2', 'How many corners does a rectangle have?', ['2', '3', '4', '5'], '4', 'A rectangle has 4 square corners.', 'Yes! 4 corners!', 'Same number of corners as a square.'),
      q('p1-sha2-ex-3', 'Which toy has the most votes?', ['Ball', 'Kite', 'Drum', 'Equal'], 'Kite', 'Look for the tallest bar!', 'Great! Kite (7)!', 'Compare the bar heights.', undefined, 'Exam', { kind: 'barchart', bars: [{ label: 'Ball', value: 4 }, { label: 'Kite', value: 7 }, { label: 'Drum', value: 3 }] }),
      q('p1-sha2-ex-4', 'How many sides does a square have?', ['2', '3', '4', '6'], '4', 'Count all 4 equal sides.', 'Spot on! 4 sides!', 'Square has 4 equal sides.'),
      q('p1-sha2-ex-5', 'How many votes did Ball (4) and Drum (3) get altogether?', ['6', '7', '8', '10'], '7', '4 + 3 = 7.', 'Brilliant! 7 votes!', 'Add 4 and 3.'),
    ],
  },
];

export const PRIMARY_2_LANDS: MathsLand[] = [
  {
    id: 'number',
    order: 1,
    name: 'Number Village',
    subtitle: 'Numbers to 500 & place value',
    icon: 'cottage',
    bgColorClass: 'bg-land-number',
    brickColorClass: 'bg-land-number',
    levels: [
      {
        levelNumber: 1,
        title: 'Tens & Ones to 100',
        subtitle: 'Build 2-digit numbers',
        questions: [
          q('p2-num-1-1', 'Which number has 6 tens and 8 ones?', ['60', '68', '86', '608'], '68', '6 tens = 60, plus 8 ones = 68.', 'Spot on! 68!', 'Tens digit first, ones digit second.'),
          q('p2-num-1-2', 'What comes right after 99?', ['98', '100', '101', '110'], '100', '99 + 1 makes 1 hundred!', 'Yes! 100!', 'Add 1 to 99.'),
          q('p2-num-1-3', 'How many tens are in 84?', ['4', '8', '12', '80'], '8', 'Look at the tens place on the left.', 'Great! 8 tens!', '84 = 80 + 4.'),
          q('p2-num-1-4', 'Which number equals 70 + 5?', ['57', '75', '705', '12'], '75', '7 tens + 5 ones = 75.', 'Spot on! 75!', 'Combine 70 and 5.'),
          q('p2-num-1-5', 'What is 10 more than 67?', ['57', '68', '77', '87'], '77', '6 tens + 1 ten = 7 tens, keep 7 ones.', 'Right! 77!', 'Add 1 to the tens digit.'),
        ],
      },
      {
        levelNumber: 2,
        title: 'Hundreds to 500',
        subtitle: 'Read 3-digit numbers',
        questions: [
          q('p2-num-2-1', 'What is 1 hundred, 4 tens, and 3 ones?', ['134', '143', '341', '413'], '143', '100 + 40 + 3 = 143.', 'Spot on! 143!', 'Write Hundreds (1), Tens (4), Ones (3).', [{ color: 'land', text: '1 hundred = 100' }, { color: 'gold', text: '4 tens + 3 ones = 43' }]),
          q('p2-num-2-2', 'In 265, what does the 2 stand for?', ['2', '20', '200', '26'], '200', 'The 2 is in the hundreds place!', 'Yes! 2 hundreds = 200.', 'Hundreds place is on the far left.'),
          q('p2-num-2-3', 'Which number equals 300 + 20 + 7?', ['327', '372', '237', '307'], '327', '3 hundreds, 2 tens, 7 ones.', 'Great! 327!', 'Put 3, 2, 7 in order.'),
          q('p2-num-2-4', 'In 409, how many tens are there?', ['0', '4', '9', '40'], '0', 'Look at the middle digit between 4 and 9.', 'Spot on! 0 tens!', 'Middle place is tens.'),
          q('p2-num-2-5', 'What is 100 more than 150?', ['160', '200', '250', '350'], '250', '1 hundred + 1 hundred = 2 hundreds.', 'Well done! 250!', 'Add 1 to the hundreds digit.'),
        ],
      },
      {
        levelNumber: 3,
        title: 'Comparing to 500',
        subtitle: 'Greater, smaller & order',
        questions: [
          q('p2-num-3-1', 'Which sign makes this true: 215 ___ 198?', ['<', '>', '=', '+'], '>', '2 hundreds is bigger than 1 hundred.', 'Spot on! 215 > 198.', 'Wide mouth points to the larger number.'),
          q('p2-num-3-2', 'Which number is smallest: 312, 132, 231, 321?', ['312', '132', '231', '321'], '132', 'Compare the hundreds digits first: 1 hundred is smallest.', 'Yes! 132!', 'Look at the first digit of each number.'),
          q('p2-num-3-3', 'Which sign makes this true: 245 ___ 254?', ['>', '<', '=', '-'], '<', 'Both have 2 hundreds, compare tens: 4 tens < 5 tens.', 'Great! 245 < 254.', 'Check the middle tens digit!'),
          q('p2-num-3-4', 'Which number is between 199 and 201?', ['198', '200', '202', '210'], '200', 'Count: 199, ___, 201.', 'Spot on! 200!', 'One more than 199 is 200.'),
          q('p2-num-3-5', 'Which number is biggest: 489, 498, 399, 479?', ['489', '498', '399', '479'], '498', 'All 400s have 4 hundreds — 9 tens is biggest!', 'Right! 498!', 'Compare tens: 8, 9, or 7.'),
        ],
      },
      {
        levelNumber: 4,
        title: 'Skip Counting & Patterns',
        subtitle: 'Count by 3s, 5s & 10s',
        questions: [
          q('p2-num-4-1', 'Count by 5s: 65, 70, 75, ___?', ['76', '80', '85', '90'], '80', 'Add 5 to 75.', 'Spot on! 80!', '5 + 75 = 80.'),
          q('p2-num-4-2', 'Count by 10s: 120, 130, 140, ___?', ['145', '150', '160', '240'], '150', 'Add 1 ten to 140.', 'Yes! 150!', 'Only the tens digit goes up by 1.'),
          q('p2-num-4-3', 'Count by 3s: 3, 6, 9, 12, ___?', ['14', '15', '16', '18'], '15', '12 + 3 = 15.', 'Great! 15!', 'Add 3 to 12.'),
          q('p2-num-4-4', 'Which number is odd?', ['24', '46', '53', '80'], '53', 'Odd numbers end in 1, 3, 5, 7, or 9.', 'Spot on! 53 is odd.', 'Check the last digit!'),
          q('p2-num-4-5', 'What is 10 less than 200?', ['100', '180', '190', '199'], '190', '200 - 10 = 190.', 'Well done! 190!', 'Count back 1 ten from 200.'),
        ],
      },
      {
        levelNumber: 5,
        title: 'Village Challenges',
        subtitle: 'Place value riddles',
        questions: [
          q('p2-num-5-1', 'Round 38 to the nearest 10.', ['30', '35', '40', '50'], '40', '38 is only 2 steps away from 40!', 'Spot on! 40!', 'Since 8 >= 5, round up to 40.'),
          q('p2-num-5-2', 'What is 300 + 50 + 4?', ['345', '354', '534', '304'], '354', '3 hundreds, 5 tens, 4 ones.', 'Yes! 354!', 'Put the digits in H-T-O order.'),
          q('p2-num-5-3', 'What is 100 less than 420?', ['310', '320', '410', '520'], '320', '4 hundreds minus 1 hundred = 3 hundreds.', 'Great! 320!', 'Take 1 from the hundreds digit.'),
          q('p2-num-5-4', 'Count by 50s: 50, 100, 150, ___?', ['160', '200', '250', '300'], '200', '150 + 50 = 200.', 'Spot on! 200!', 'Two 50s make 100, four 50s make 200.'),
          q('p2-num-5-5', 'Which number has 5 hundreds, 1 ten, and 6 ones?', ['156', '516', '561', '615'], '516', '5 hundreds = 500, 1 ten = 10, 6 ones = 6.', 'Right! 516!', 'Order: Hundreds (5), Tens (1), Ones (6).'),
        ],
      },
    ],
    examQuestions: [
      q('p2-num-ex-1', 'In 384, what is the value of the 8?', ['8', '80', '800', '38'], '80', '8 sits in the tens place.', 'Spot on! 80!', 'Hundreds, Tens, Ones — where is 8?'),
      q('p2-num-ex-2', 'Which sign goes here: 309 ___ 390?', ['>', '<', '=', '+'], '<', 'Both have 3 hundreds; 0 tens < 9 tens.', 'Yes! 309 < 390!', 'Compare the tens digit!'),
      q('p2-num-ex-3', 'What is 100 more than 245?', ['255', '345', '445', '246'], '345', '2 hundreds + 1 hundred = 3 hundreds.', 'Great! 345!', 'Add 1 to the hundreds digit.'),
      q('p2-num-ex-4', 'Count by 5s: 85, 90, 95, ___?', ['96', '100', '105', '110'], '100', '95 + 5 = 100.', 'Spot on! 100!', 'Add 5 to 95.'),
      q('p2-num-ex-5', 'Round 62 to the nearest 10.', ['50', '60', '65', '70'], '60', '62 is closer to 60 than 70.', 'Brilliant! 60!', 'Since 2 < 5, round down to 60.'),
    ],
  },
  {
    id: 'plus',
    order: 2,
    name: 'Plus River',
    subtitle: '2-digit addition & regrouping',
    icon: 'add_circle',
    bgColorClass: 'bg-land-plus',
    brickColorClass: 'bg-land-plus',
    levels: [
      {
        levelNumber: 1,
        title: 'Add Without Regrouping',
        subtitle: 'Add tens & ones neatly',
        questions: [
          q('p2-plus-1-1', 'What is 23 + 14?', ['36', '37', '38', '47'], '37', 'Add ones (3+4=7) and tens (20+10=30).', 'Spot on! 23 + 14 = 37.', '20+10=30, 3+4=7.'),
          q('p2-plus-1-2', 'What is 41 + 25?', ['64', '65', '66', '76'], '66', '40+20=60, 1+5=6.', 'Yes! 66!', 'Add tens first, then ones.'),
          q('p2-plus-1-3', 'What is 52 + 34?', ['84', '86', '88', '76'], '86', '50+30=80, 2+4=6.', 'Great! 86!', 'Add 5+3 tens and 2+4 ones.'),
          q('p2-plus-1-4', 'What is 30 + 48?', ['70', '78', '87', '68'], '78', '30+40=70, plus 8 ones = 78.', 'Spot on! 78!', 'Add 3 tens to 48.'),
          q('p2-plus-1-5', 'What is 63 + 16?', ['76', '78', '79', '89'], '79', '60+10=70, 3+6=9.', 'Right! 79!', 'Add ones (3+6) and tens (6+1).'),
        ],
      },
      {
        levelNumber: 2,
        title: 'Making 100 Pairs',
        subtitle: 'Bonds to 100',
        questions: [
          q('p2-plus-2-1', '40 + ___ = 100', ['40', '50', '60', '70'], '60', '4 tens + 6 tens = 10 tens (100).', 'Spot on! 40 + 60 = 100.', '4 + 6 = 10, so 40 + 60 = 100.'),
          q('p2-plus-2-2', '70 + ___ = 100', ['20', '30', '40', '50'], '30', '7 + 3 = 10, so 70 + 30 = 100.', 'Yes! 30!', 'How many tens to reach 100?'),
          q('p2-plus-2-3', '25 + 75 = ___', ['90', '95', '100', '110'], '100', '20+70=90 and 5+5=10; 90+10=100!', 'Great! 25 + 75 = 100.', 'Add the 5s first to make 10.'),
          q('p2-plus-2-4', '50 + 50 = ___', ['80', '90', '100', '150'], '100', '5 tens + 5 tens = 100.', 'Spot on! 100!', 'Double 50 is 100.'),
          q('p2-plus-2-5', '85 + ___ = 100', ['10', '15', '20', '25'], '15', '85 + 5 = 90, + 10 = 100.', 'Right! 85 + 15 = 100.', 'Count up from 85 to 100.'),
        ],
      },
      {
        levelNumber: 3,
        title: 'Add With Regrouping',
        subtitle: 'Carry a new ten',
        questions: [
          q('p2-plus-3-1', 'What is 28 + 6?', ['32', '34', '36', '24'], '34', '8 + 6 = 14 (1 ten and 4 ones), + 20 = 34.', 'Spot on! 28 + 6 = 34.', '28 + 2 = 30, then + 4 = 34.'),
          q('p2-plus-3-2', 'What is 37 + 15?', ['42', '52', '53', '412'], '52', '37 + 10 = 47, + 5 = 52.', 'Yes! 52!', '7 + 5 = 12, carry 1 ten to 3+1 tens.'),
          q('p2-plus-3-3', 'What is 46 + 27?', ['63', '72', '73', '74'], '73', '40+20=60, 6+7=13, 60+13=73.', 'Great! 73!', 'Add tens (60) and ones (13) together.'),
          q('p2-plus-3-4', 'What is 59 + 14?', ['63', '72', '73', '74'], '73', '59 + 1 = 60, then + 13 = 73.', 'Spot on! 73!', 'Make 60 from 59 first!'),
          q('p2-plus-3-5', 'What is 68 + 25?', ['83', '92', '93', '94'], '93', '60+20=80 and 8+5=13; 80+13=93.', 'Well done! 93!', 'Add 80 and 13.'),
        ],
      },
      {
        levelNumber: 4,
        title: 'Adding Three Numbers',
        subtitle: 'Look for 10 pairs first',
        questions: [
          q('p2-plus-4-1', 'What is 6 + 7 + 4?', ['16', '17', '18', '19'], '17', 'Pair 6 + 4 = 10, then 10 + 7 = 17!', 'Spot on! 17!', 'Make 10 with 6 and 4 first.'),
          q('p2-plus-4-2', 'What is 8 + 5 + 2?', ['13', '14', '15', '16'], '15', '8 + 2 = 10, then 10 + 5 = 15.', 'Yes! 15!', 'Spot the pair that makes 10!'),
          q('p2-plus-4-3', 'What is 10 + 20 + 35?', ['55', '65', '75', '60'], '65', '30 + 35 = 65.', 'Great! 65!', 'Add the tens first: 10+20=30.'),
          q('p2-plus-4-4', 'What is 9 + 6 + 1?', ['15', '16', '17', '18'], '16', '9 + 1 = 10, then + 6 = 16.', 'Spot on! 16!', 'Pair 9 + 1 first!'),
          q('p2-plus-4-5', 'What is 15 + 15 + 10?', ['30', '35', '40', '45'], '40', '15 + 15 = 30, then + 10 = 40.', 'Right! 40!', 'Double 15 is 30.'),
        ],
      },
      {
        levelNumber: 5,
        title: 'River Boat Stories',
        subtitle: '2-digit word sums',
        questions: [
          q('p2-plus-5-1', '26 boys and 32 girls ride the boat. How many children in all?', ['56', '58', '60', '48'], '58', '26 + 32: 20+30=50, 6+2=8.', 'Spot on! 58 children!', 'Add 26 and 32.'),
          q('p2-plus-5-2', 'Neema scores 45 points in Round 1 and 28 in Round 2. Total?', ['63', '72', '73', '75'], '73', '40+20=60, 5+8=13, 60+13=73.', 'Yes! 73 points!', 'Add tens then ones (with regrouping).'),
          q('p2-plus-5-3', 'A trader sells 54 mangoes in the morning and 37 in the afternoon. Total?', ['81', '90', '91', '92'], '91', '50+30=80, 4+7=11, 80+11=91.', 'Great! 91 mangoes!', '80 + 11 = 91.'),
          q('p2-plus-5-4', 'There are 120 red bricks and 45 gold bricks. How many altogether?', ['155', '165', '175', '150'], '165', '120 + 40 = 160, + 5 = 165.', 'Spot on! 165 bricks!', 'Add 45 to 120.'),
          q('p2-plus-5-5', '65 passengers are on a train and 35 more board. How many total?', ['90', '95', '100', '110'], '100', '65 + 35 = 100!', 'Well done! 100 passengers!', '60+30=90, 5+5=10.'),
        ],
      },
    ],
    examQuestions: [
      q('p2-plus-ex-1', 'What is 34 + 25?', ['57', '58', '59', '69'], '59', '30+20=50, 4+5=9.', 'Spot on! 59!', 'Add tens and ones.'),
      q('p2-plus-ex-2', '30 + ___ = 100', ['60', '70', '80', '50'], '70', '3 tens + 7 tens = 10 tens.', 'Yes! 70!', 'Count up in tens from 30 to 100.'),
      q('p2-plus-ex-3', 'What is 48 + 26?', ['64', '72', '74', '76'], '74', '40+20=60, 8+6=14, 60+14=74.', 'Great! 74!', 'Regroup 8 + 6 = 14!'),
      q('p2-plus-ex-4', 'What is 7 + 9 + 3?', ['18', '19', '20', '21'], '19', '7 + 3 = 10, then + 9 = 19.', 'Spot on! 19!', 'Make 10 with 7 and 3 first.'),
      q('p2-plus-ex-5', 'A class has 36 books and gets 47 new books. Total?', ['73', '82', '83', '85'], '83', '30+40=70, 6+7=13, 70+13=83.', 'Brilliant! 83 books!', 'Add 36 and 47.'),
    ],
  },
  {
    id: 'minus',
    order: 3,
    name: 'Minus Mountain',
    subtitle: '2-digit subtraction & borrowing',
    icon: 'remove_circle',
    bgColorClass: 'bg-land-minus',
    brickColorClass: 'bg-land-minus',
    levels: [
      {
        levelNumber: 1,
        title: 'Subtract Without Borrowing',
        subtitle: 'Take away tens & ones',
        questions: [
          q('p2-min-1-1', 'What is 48 - 15?', ['23', '33', '34', '43'], '33', '40-10=30, 8-5=3.', 'Spot on! 33!', 'Subtract ones (8-5) and tens (4-1).'),
          q('p2-min-1-2', 'What is 67 - 24?', ['33', '42', '43', '53'], '43', '60-20=40, 7-4=3.', 'Yes! 43!', 'Take 2 tens and 4 ones from 67.'),
          q('p2-min-1-3', 'What is 89 - 35?', ['44', '54', '55', '64'], '54', '80-30=50, 9-5=4.', 'Great! 54!', '9 - 5 = 4, 8 - 3 = 5.'),
          q('p2-min-1-4', 'What is 76 - 50?', ['16', '26', '36', '20'], '26', '7 tens minus 5 tens = 2 tens, keep 6 ones.', 'Spot on! 26!', 'Subtract 50 from 70, keep 6.'),
          q('p2-min-1-5', 'What is 95 - 42?', ['43', '53', '54', '63'], '53', '90-40=50, 5-2=3.', 'Right! 53!', '5 - 2 = 3, 9 - 4 = 5.'),
        ],
      },
      {
        levelNumber: 2,
        title: 'Subtract From 100',
        subtitle: 'Find missing parts of 100',
        questions: [
          q('p2-min-2-1', 'What is 100 - 30?', ['60', '70', '80', '50'], '70', '10 tens minus 3 tens = 7 tens.', 'Spot on! 70!', '70 + 30 = 100.'),
          q('p2-min-2-2', 'What is 100 - 45?', ['45', '55', '65', '75'], '55', '100 - 40 = 60, then 60 - 5 = 55.', 'Yes! 55!', 'Subtract 40 first, then 5.'),
          q('p2-min-2-3', 'What is 100 - 25?', ['65', '75', '85', '70'], '75', '75 + 25 = 100.', 'Great! 75!', '100 - 20 = 80, - 5 = 75.'),
          q('p2-min-2-4', 'What is 100 - 80?', ['10', '20', '30', '40'], '20', '10 tens minus 8 tens = 2 tens.', 'Spot on! 20!', '80 + 20 = 100.'),
          q('p2-min-2-5', 'What is 100 - 15?', ['75', '85', '90', '95'], '85', '100 - 10 = 90, - 5 = 85.', 'Right! 85!', 'Count back 15 from 100.'),
        ],
      },
      {
        levelNumber: 3,
        title: 'Subtract With Borrowing',
        subtitle: 'Trade 1 ten for 10 ones',
        questions: [
          q('p2-min-3-1', 'What is 42 - 7?', ['33', '35', '36', '45'], '35', '42 - 2 = 40, then 40 - 5 = 35.', 'Spot on! 35!', 'Count back 7 from 42.'),
          q('p2-min-3-2', 'What is 53 - 18?', ['35', '36', '45', '415'], '35', '53 - 10 = 43, then 43 - 8 = 35.', 'Yes! 35!', 'Subtract 10 first, then 8.'),
          q('p2-min-3-3', 'What is 61 - 24?', ['37', '38', '43', '47'], '37', '61 - 20 = 41, then 41 - 4 = 37.', 'Great! 37!', 'Check: 37 + 24 = 61.'),
          q('p2-min-3-4', 'What is 74 - 36?', ['36', '38', '42', '48'], '38', '74 - 30 = 44, then 44 - 6 = 38.', 'Spot on! 38!', 'Subtract 30, then subtract 6.'),
          q('p2-min-3-5', 'What is 80 - 27?', ['53', '57', '63', '67'], '53', '80 - 20 = 60, then 60 - 7 = 53.', 'Well done! 53!', '60 minus 7 leaves 53.'),
        ],
      },
      {
        levelNumber: 4,
        title: 'Missing Numbers',
        subtitle: 'Check with addition',
        questions: [
          q('p2-min-4-1', '50 - ___ = 35', ['10', '15', '20', '25'], '15', '50 - 35 = 15.', 'Spot on! 50 - 15 = 35.', 'Count up from 35 to 50.'),
          q('p2-min-4-2', '___ - 12 = 30', ['18', '32', '42', '52'], '42', 'Add 30 + 12 = 42.', 'Yes! 42 - 12 = 30.', 'Start with 30 and add back 12.'),
          q('p2-min-4-3', '84 - ___ = 60', ['14', '20', '24', '34'], '24', '84 - 60 = 24.', 'Great! 84 - 24 = 60.', 'Take 60 away from 84.'),
          q('p2-min-4-4', 'What is 150 - 50?', ['50', '100', '110', '200'], '100', 'Take the 50 away from 150.', 'Spot on! 100!', '100 + 50 = 150.'),
          q('p2-min-4-5', '39 - ___ = 29', ['1', '9', '10', '20'], '10', '39 goes down by 1 ten to 29.', 'Right! 39 - 10 = 29.', 'Look at which digit changed!'),
        ],
      },
      {
        levelNumber: 5,
        title: 'Mountain Hikers',
        subtitle: '2-digit difference stories',
        questions: [
          q('p2-min-5-1', 'A trail has 85 steps. Tobi climbed 42. How many left?', ['33', '42', '43', '53'], '43', '85 - 42 = 43 steps.', 'Spot on! 43 steps left.', '80-40=40, 5-2=3.'),
          q('p2-min-5-2', '92 apples were picked and 37 were sold. How many remain?', ['55', '56', '65', '69'], '55', '92 - 30 = 62, 62 - 7 = 55.', 'Yes! 55 apples remain.', 'Subtract 30, then 7.'),
          q('p2-min-5-3', 'Zuri has 64 stickers and Ada has 49. How many more does Zuri have?', ['13', '15', '25', '17'], '15', '64 - 49: 49 + 15 = 64.', 'Great! 15 more stickers.', 'Count up from 49 to 64 (1 to 50 + 14).'),
          q('p2-min-5-4', 'A storybook has 100 pages. Neema read 62. How many pages left?', ['38', '42', '48', '28'], '38', '100 - 60 = 40, 40 - 2 = 38.', 'Spot on! 38 pages left.', 'Check: 62 + 38 = 100.'),
          q('p2-min-5-5', '73 goats were on the hill and 28 walked down. How many stayed?', ['45', '55', '43', '51'], '45', '73 - 20 = 53, 53 - 8 = 45.', 'Well done! 45 goats!', 'Subtract 20 then 8.'),
        ],
      },
    ],
    examQuestions: [
      q('p2-min-ex-1', 'What is 78 - 34?', ['34', '44', '46', '54'], '44', '70-30=40, 8-4=4.', 'Spot on! 44!', 'Subtract tens and ones.'),
      q('p2-min-ex-2', 'What is 100 - 35?', ['55', '65', '75', '60'], '65', '100 - 30 = 70, - 5 = 65.', 'Yes! 65!', '65 + 35 = 100.'),
      q('p2-min-ex-3', 'What is 63 - 28?', ['35', '45', '37', '43'], '35', '63 - 20 = 43, 43 - 8 = 35.', 'Great! 35!', 'Subtract 20, then subtract 8.'),
      q('p2-min-ex-4', '70 - ___ = 45', ['15', '20', '25', '35'], '25', '45 + 25 = 70.', 'Spot on! 25!', '70 - 45 = 25.'),
      q('p2-min-ex-5', 'A basket holds 81 mangoes. 36 are sold. How many left?', ['45', '47', '55', '53'], '45', '81 - 30 = 51, 51 - 6 = 45.', 'Brilliant! 45 mangoes left!', 'Subtract 36 from 81.'),
    ],
  },
  {
    id: 'times',
    order: 4,
    name: 'Times Table Forest',
    subtitle: '2×, 3×, 4×, 5× & 10× tables',
    icon: 'close',
    bgColorClass: 'bg-land-times',
    brickColorClass: 'bg-land-times',
    levels: [
      {
        levelNumber: 1,
        title: '2× & 10× Tables',
        subtitle: 'Speedy doubles & tens',
        questions: [
          q('p2-tim-1-1', 'What is 7 × 2?', ['12', '14', '16', '18'], '14', 'Double 7 is 14.', 'Spot on! 7 × 2 = 14.', '7 + 7 = 14.'),
          q('p2-tim-1-2', 'What is 9 × 2?', ['16', '18', '20', '12'], '18', '9 + 9 = 18.', 'Yes! 9 × 2 = 18.', 'Count by 2s nine times.'),
          q('p2-tim-1-3', 'What is 8 × 10?', ['18', '70', '80', '800'], '80', '8 tens = 80.', 'Great! 8 × 10 = 80.', 'Multiply by 10 by adding a 0.'),
          q('p2-tim-1-4', 'What is 12 × 2?', ['20', '22', '24', '26'], '24', '12 + 12 = 24.', 'Spot on! 12 × 2 = 24.', 'Double 12.'),
          q('p2-tim-1-5', 'What is 11 × 10?', ['100', '110', '111', '120'], '110', '11 tens = 110.', 'Right! 110!', 'Put a 0 after 11.'),
        ],
      },
      {
        levelNumber: 2,
        title: '5× Table Mastery',
        subtitle: 'Fives up to 12 × 5',
        questions: [
          q('p2-tim-2-1', 'What is 6 × 5?', ['25', '30', '35', '40'], '30', '5, 10, 15, 20, 25, 30!', 'Spot on! 6 × 5 = 30.', 'Count by 5s six times.'),
          q('p2-tim-2-2', 'What is 8 × 5?', ['35', '40', '45', '50'], '40', 'Half of 8 × 10 (80) is 40.', 'Yes! 8 × 5 = 40.', 'Count by 5s eight times.'),
          q('p2-tim-2-3', 'What is 7 × 5?', ['30', '35', '40', '45'], '35', '6 × 5 = 30, plus 5 = 35.', 'Great! 7 × 5 = 35.', 'Add 5 to 30.'),
          q('p2-tim-2-4', 'What is 9 × 5?', ['40', '45', '50', '55'], '45', 'Count by 5s nine times.', 'Spot on! 9 × 5 = 45.', '10 × 5 = 50, minus 5 = 45.'),
          q('p2-tim-2-5', 'What is 12 × 5?', ['50', '55', '60', '65'], '60', '10 × 5 = 50, plus 2 × 5 (10) = 60.', 'Well done! 12 × 5 = 60.', 'Like 12 steps of 5 minutes on a clock!'),
        ],
      },
      {
        levelNumber: 3,
        title: '3× Table Forest',
        subtitle: 'Count in 3s',
        questions: [
          q('p2-tim-3-1', 'How many acorns in 3 rows of 4?', ['9', '10', '12', '15'], '12', '4 + 4 + 4 = 12.', 'Spot on! 3 × 4 = 12!', 'Count the array!', undefined, '3x table', { kind: 'array', rows: 3, cols: 4, label: '3 × 4' }),
          q('p2-tim-3-2', 'What is 3 × 3?', ['6', '9', '12', '15'], '9', '3 + 3 + 3 = 9.', 'Yes! 3 × 3 = 9.', 'Count in 3s three times: 3, 6, 9.'),
          q('p2-tim-3-3', 'What is 5 × 3?', ['12', '15', '18', '20'], '15', 'Same as 3 × 5 = 15.', 'Great! 5 × 3 = 15.', 'Count by 3s five times.'),
          q('p2-tim-3-4', 'What is 6 × 3?', ['15', '18', '21', '24'], '18', '5 × 3 = 15, plus 3 = 18.', 'Spot on! 6 × 3 = 18.', 'Double 3 × 3 (9 + 9 = 18).'),
          q('p2-tim-3-5', 'What is 8 × 3?', ['21', '24', '27', '30'], '24', 'Count by 3s eight times (or double 4×3=12).', 'Right! 8 × 3 = 24.', '12 + 12 = 24.'),
        ],
      },
      {
        levelNumber: 4,
        title: '4× Table & Zero Rule',
        subtitle: 'Double your 2s!',
        questions: [
          q('p2-tim-4-1', 'What is 4 × 4?', ['12', '14', '16', '20'], '16', 'Double 2 × 4 (8) = 16.', 'Spot on! 4 × 4 = 16.', '4 + 4 + 4 + 4 = 16.'),
          q('p2-tim-4-2', 'What is 5 × 4?', ['16', '20', '24', '25'], '20', 'Same as 4 × 5 = 20.', 'Yes! 5 × 4 = 20.', 'Count by 5s four times.'),
          q('p2-tim-4-3', 'What is 6 × 4?', ['20', '22', '24', '28'], '24', '5 × 4 = 20, plus 4 = 24.', 'Great! 6 × 4 = 24.', 'Double 6 × 2 (12).'),
          q('p2-tim-4-4', 'What is 9 × 0?', ['0', '1', '9', '90'], '0', 'Zero groups of anything is 0!', 'Spot on! 9 × 0 = 0.', 'Multiplying by 0 always gives 0.'),
          q('p2-tim-4-5', 'What is 10 × 4?', ['14', '36', '40', '44'], '40', '4 tens = 40.', 'Well done! 10 × 4 = 40.', 'Multiply 4 by 10.'),
        ],
      },
      {
        levelNumber: 5,
        title: 'Forest Multiplication Stories',
        subtitle: 'Real-world groups',
        questions: [
          q('p2-tim-5-1', '6 cars are parked. Each car has 4 wheels. Total wheels?', ['20', '24', '28', '10'], '24', '6 × 4 = 24 wheels.', 'Spot on! 24 wheels!', 'Multiply 6 by 4.'),
          q('p2-tim-5-2', '7 packets each hold 5 biscuits. Total biscuits?', ['30', '35', '40', '12'], '35', '7 × 5 = 35 biscuits.', 'Yes! 35 biscuits!', 'Count in 5s seven times.'),
          q('p2-tim-5-3', '8 stools each have 3 legs. How many legs altogether?', ['21', '24', '27', '11'], '24', '8 × 3 = 24 legs.', 'Great! 24 legs!', '8 groups of 3 = 24.'),
          q('p2-tim-5-4', '9 boxes each have 10 pencils. Total pencils?', ['19', '80', '90', '100'], '90', '9 × 10 = 90.', 'Spot on! 90 pencils!', '9 tens = 90.'),
          q('p2-tim-5-5', '4 owls each collect 7 acorns. How many acorns in all?', ['24', '28', '32', '11'], '28', '4 × 7 = 28 (double 2 × 7 = 14).', 'Well done! 28 acorns!', '14 + 14 = 28.'),
        ],
      },
    ],
    examQuestions: [
      q('p2-tim-ex-1', 'What is 8 × 5?', ['35', '40', '45', '13'], '40', 'Count in 5s eight times.', 'Spot on! 40!', '8 × 5 = 40.'),
      q('p2-tim-ex-2', 'What is 7 × 3?', ['18', '21', '24', '10'], '21', '6 × 3 = 18, plus 3 = 21.', 'Yes! 21!', 'Count in 3s seven times.'),
      q('p2-tim-ex-3', 'What is 6 × 4?', ['20', '22', '24', '28'], '24', 'Double 6 × 2 (12).', 'Great! 24!', '4 + 4 + 4 + 4 + 4 + 4 = 24.'),
      q('p2-tim-ex-4', 'What is 10 × 6?', ['16', '50', '60', '66'], '60', '6 tens = 60.', 'Spot on! 60!', '10 × 6 = 60.'),
      q('p2-tim-ex-5', '9 baskets each have 2 pineapples. Total pineapples?', ['11', '16', '18', '20'], '18', '9 × 2 = 18.', 'Brilliant! 18 pineapples!', 'Double 9.'),
    ],
  },
  {
    id: 'sharing',
    order: 5,
    name: 'Sharing Farm',
    subtitle: 'Dividing by 2, 3, 5 & 10',
    icon: 'pie_chart',
    bgColorClass: 'bg-land-sharing',
    brickColorClass: 'bg-land-sharing',
    levels: [
      {
        levelNumber: 1,
        title: 'Divide by 2',
        subtitle: 'Halve bigger numbers',
        questions: [
          q('p2-sha-1-1', 'What is 24 ÷ 2?', ['10', '11', '12', '14'], '12', 'Half of 20 is 10, half of 4 is 2: 12!', 'Spot on! 24 ÷ 2 = 12.', '12 + 12 = 24.'),
          q('p2-sha-1-2', 'What is 18 ÷ 2?', ['8', '9', '10', '16'], '9', '2 × 9 = 18.', 'Yes! 18 ÷ 2 = 9.', 'What doubled makes 18?'),
          q('p2-sha-1-3', 'What is 30 ÷ 2?', ['12', '15', '18', '20'], '15', '15 + 15 = 30.', 'Great! 30 ÷ 2 = 15.', 'Half of 30 is 15.'),
          q('p2-sha-1-4', 'What is 40 ÷ 2?', ['10', '20', '25', '30'], '20', '20 + 20 = 40.', 'Spot on! 40 ÷ 2 = 20.', 'Split 4 tens in half.'),
          q('p2-sha-1-5', 'What is 22 ÷ 2?', ['10', '11', '12', '20'], '11', '11 + 11 = 22.', 'Right! 22 ÷ 2 = 11.', 'Half of 20 is 10, half of 2 is 1.'),
        ],
      },
      {
        levelNumber: 2,
        title: 'Divide by 5 & 10',
        subtitle: 'Group into 5s & 10s',
        questions: [
          q('p2-sha-2-1', 'What is 35 ÷ 5?', ['5', '6', '7', '8'], '7', '5 × 7 = 35.', 'Spot on! 35 ÷ 5 = 7.', 'Count in 5s to 35.'),
          q('p2-sha-2-2', 'What is 45 ÷ 5?', ['7', '8', '9', '10'], '9', '5 × 9 = 45.', 'Yes! 45 ÷ 5 = 9.', 'How many 5s make 45?'),
          q('p2-sha-2-3', 'What is 60 ÷ 10?', ['5', '6', '10', '60'], '6', '6 tens = 60.', 'Great! 60 ÷ 10 = 6.', 'Drop one zero when dividing by 10!'),
          q('p2-sha-2-4', 'What is 90 ÷ 10?', ['8', '9', '10', '19'], '9', '9 × 10 = 90.', 'Spot on! 90 ÷ 10 = 9.', 'How many tens in 90?'),
          q('p2-sha-2-5', 'What is 50 ÷ 5?', ['5', '10', '15', '25'], '10', '5 × 10 = 50.', 'Well done! 50 ÷ 5 = 10.', 'Count by 5s to 50.'),
        ],
      },
      {
        levelNumber: 3,
        title: 'Divide by 3 & 4',
        subtitle: 'Use times tables backwards',
        questions: [
          q('p2-sha-3-1', 'What is 18 ÷ 3?', ['4', '5', '6', '9'], '6', '3 × 6 = 18.', 'Spot on! 18 ÷ 3 = 6.', 'Count in 3s to 18.'),
          q('p2-sha-3-2', 'What is 24 ÷ 3?', ['6', '7', '8', '9'], '8', '3 × 8 = 24.', 'Yes! 24 ÷ 3 = 8.', 'What times 3 makes 24?'),
          q('p2-sha-3-3', 'What is 16 ÷ 4?', ['3', '4', '5', '6'], '4', '4 × 4 = 16.', 'Great! 16 ÷ 4 = 4.', 'Share 16 equally into 4.'),
          q('p2-sha-3-4', 'What is 28 ÷ 4?', ['6', '7', '8', '9'], '7', '4 × 7 = 28.', 'Spot on! 28 ÷ 4 = 7.', '4 groups of 7 = 28.'),
          q('p2-sha-3-5', 'What is 21 ÷ 3?', ['6', '7', '8', '9'], '7', '3 × 7 = 21.', 'Right! 21 ÷ 3 = 7.', 'Count in 3s to 21.'),
        ],
      },
      {
        levelNumber: 4,
        title: 'Fact Families',
        subtitle: 'Connect × and ÷',
        questions: [
          q('p2-sha-4-1', 'If 4 × 5 = 20, what is 20 ÷ 4?', ['4', '5', '16', '24'], '5', 'Multiplication and division are opposites!', 'Spot on! 20 ÷ 4 = 5.', 'Use the same three numbers: 4, 5, 20.'),
          q('p2-sha-4-2', 'If 3 × 9 = 27, what is 27 ÷ 3?', ['3', '6', '9', '24'], '9', 'The third number in the family is 9!', 'Yes! 27 ÷ 3 = 9.', '3, 9, and 27 stay together.'),
          q('p2-sha-4-3', '___ ÷ 5 = 8', ['13', '35', '40', '45'], '40', '5 × 8 = 40.', 'Great! 40 ÷ 5 = 8.', 'Multiply 5 by 8 to find the starting number!'),
          q('p2-sha-4-4', '36 ÷ ___ = 9', ['3', '4', '5', '6'], '4', '4 × 9 = 36.', 'Spot on! 36 ÷ 4 = 9.', 'What times 9 equals 36?'),
          q('p2-sha-4-5', 'What is 100 ÷ 10?', ['1', '10', '20', '90'], '10', '10 × 10 = 100.', 'Well done! 100 ÷ 10 = 10.', 'How many tens make 100?'),
        ],
      },
      {
        levelNumber: 5,
        title: 'Farm Division Stories',
        subtitle: 'Share crops & eggs',
        questions: [
          q('p2-sha-5-1', '40 eggs go into cartons of 10. How many cartons?', ['4', '5', '10', '30'], '4', '40 ÷ 10 = 4 cartons.', 'Spot on! 4 cartons!', 'Count by 10s to 40.'),
          q('p2-sha-5-2', '24 pupils form 4 equal teams. How many in each team?', ['4', '5', '6', '8'], '6', '24 ÷ 4 = 6 pupils.', 'Yes! 6 pupils per team.', '4 × 6 = 24.'),
          q('p2-sha-5-3', '30 carrots are shared equally by 5 rabbits. How many each?', ['4', '5', '6', '7'], '6', '30 ÷ 5 = 6 carrots.', 'Great! 6 carrots each!', '5 × 6 = 30.'),
          q('p2-sha-5-4', '27 oranges are packed into bags of 3. How many bags?', ['7', '8', '9', '10'], '9', '27 ÷ 3 = 9 bags.', 'Spot on! 9 bags!', '3 × 9 = 27.'),
          q('p2-sha-5-5', '50 sweets are shared among 2 boxes. How many in each?', ['20', '25', '30', '40'], '25', 'Half of 50 is 25.', 'Well done! 25 sweets each!', '25 + 25 = 50.'),
        ],
      },
    ],
    examQuestions: [
      q('p2-sha-ex-1', 'What is 26 ÷ 2?', ['11', '12', '13', '14'], '13', 'Half of 20 (10) + half of 6 (3) = 13.', 'Spot on! 13!', '13 + 13 = 26.'),
      q('p2-sha-ex-2', 'What is 40 ÷ 5?', ['6', '7', '8', '9'], '8', '5 × 8 = 40.', 'Yes! 8!', 'Count in 5s to 40.'),
      q('p2-sha-ex-3', 'What is 24 ÷ 4?', ['4', '6', '8', '12'], '6', '4 × 6 = 24.', 'Great! 6!', 'Divide 24 into 4 equal groups.'),
      q('p2-sha-ex-4', 'What is 70 ÷ 10?', ['6', '7', '8', '10'], '7', '7 × 10 = 70.', 'Spot on! 7!', 'How many tens are in 70?'),
      q('p2-sha-ex-5', '21 plums are shared equally by 3 children. How many each?', ['6', '7', '8', '9'], '7', '3 × 7 = 21.', 'Brilliant! 7 plums each!', '21 ÷ 3 = 7.'),
    ],
  },
  {
    id: 'fraction',
    order: 6,
    name: 'Fraction Bakery',
    subtitle: 'Halves, thirds & quarters',
    icon: 'bakery_dining',
    bgColorClass: 'bg-land-fraction',
    brickColorClass: 'bg-land-fraction',
    levels: [
      {
        levelNumber: 1,
        title: 'Halves, Thirds & Quarters',
        subtitle: 'Read fraction pictures',
        questions: [
          q('p2-fra-1-1', 'What fraction of this pie is shaded?', ['1/2', '1/3', '2/3', '1/4'], '1/3', '1 shaded part out of 3 equal parts!', 'Spot on! 1/3!', 'Count shaded (1) and total parts (3).', undefined, 'Thirds', { kind: 'fraction', numerator: 1, denominator: 3, label: 'Tart' }),
          q('p2-fra-1-2', 'What fraction of this pie is shaded?', ['1/3', '2/3', '1/4', '3/4'], '2/3', '2 shaded parts out of 3 equal parts.', 'Yes! 2/3!', 'Top = 2 shaded, Bottom = 3 total.', undefined, 'Thirds', { kind: 'fraction', numerator: 2, denominator: 3, label: 'Cake' }),
          q('p2-fra-1-3', 'How many thirds make 1 whole cake?', ['2', '3', '4', '5'], '3', 'Three thirds (3/3) make 1 whole!', 'Great! 3 thirds!', 'Third means 3 equal parts.'),
          q('p2-fra-1-4', 'What fraction is shaded?', ['1/4', '2/4', '3/4', '4/4'], '3/4', '3 out of 4 equal pieces shaded.', 'Spot on! 3/4!', 'Count 3 shaded slices out of 4.', undefined, 'Quarters', { kind: 'fraction', numerator: 3, denominator: 4, label: 'Pie' }),
          q('p2-fra-1-5', 'Which fraction means two quarters?', ['1/2', '2/4', '4/2', '3/4'], '2/4', '2 parts out of 4 = 2/4.', 'Right! 2/4 (which also equals 1/2)!', 'Bottom number is 4 for quarters.'),
        ],
      },
      {
        levelNumber: 2,
        title: 'Fractions of Sets',
        subtitle: 'Find 1/2, 1/3 & 1/4 of a number',
        questions: [
          q('p2-fra-2-1', 'What is 1/2 of 16 muffins?', ['4', '6', '8', '10'], '8', '16 ÷ 2 = 8.', 'Spot on! 8 muffins!', 'Half of 16 is 8.'),
          q('p2-fra-2-2', 'What is 1/4 of 12 cookies?', ['2', '3', '4', '6'], '3', '12 ÷ 4 = 3.', 'Yes! 3 cookies!', 'Share 12 into 4 equal groups.'),
          q('p2-fra-2-3', 'What is 1/3 of 9 tarts?', ['2', '3', '4', '6'], '3', '9 ÷ 3 = 3.', 'Great! 3 tarts!', 'Share 9 equally among 3.'),
          q('p2-fra-2-4', 'What is 1/4 of 20 berries?', ['4', '5', '6', '10'], '5', '20 ÷ 4 = 5.', 'Spot on! 5 berries!', '4 × 5 = 20.'),
          q('p2-fra-2-5', 'What is 1/3 of 15 cupcakes?', ['3', '4', '5', '6'], '5', '15 ÷ 3 = 5.', 'Well done! 5 cupcakes!', '3 × 5 = 15.'),
        ],
      },
      {
        levelNumber: 3,
        title: 'Equivalent & Comparing',
        subtitle: 'Spot equal & larger fractions',
        questions: [
          q('p2-fra-3-1', 'Which fraction is equal to 1/2?', ['1/4', '2/4', '3/4', '1/3'], '2/4', '2 out of 4 is half of 4!', 'Spot on! 2/4 = 1/2!', 'Half of 4 is 2.'),
          q('p2-fra-3-2', 'Which is bigger: 1/3 or 1/2 of the same cake?', ['1/2', '1/3', 'Equal', '1/4'], '1/2', 'Cutting into 2 pieces gives bigger slices than cutting into 3!', 'Yes! 1/2 is bigger!', 'Fewer slices = bigger piece.'),
          q('p2-fra-3-3', 'Which is bigger: 3/4 or 1/4?', ['1/4', '3/4', 'Equal', 'Neither'], '3/4', '3 slices is more than 1 slice!', 'Great! 3/4 is bigger!', 'Same bottom number: compare the tops!'),
          q('p2-fra-3-4', 'How many fifths (1/5) make 1 whole?', ['3', '4', '5', '6'], '5', '5/5 = 1 whole!', 'Spot on! 5 fifths!', 'Fifths split a whole into 5 parts.'),
          q('p2-fra-3-5', 'Which fraction is smaller: 1/4 or 1/3?', ['1/4', '1/3', 'Both equal', '2/3'], '1/4', '4 slices means smaller pieces than 3 slices.', 'Right! 1/4 is smaller!', 'More equal cuts make each slice smaller.'),
        ],
      },
      {
        levelNumber: 4,
        title: 'Adding Same Denominators',
        subtitle: 'Put slices back together',
        questions: [
          q('p2-fra-4-1', 'What is 1/4 + 1/4?', ['1/8', '2/4', '3/4', '2/8'], '2/4', 'Add top numbers (1+1=2), keep bottom (4).', 'Spot on! 2/4!', 'Only add the numerators on top!'),
          q('p2-fra-4-2', 'What is 1/3 + 1/3?', ['2/6', '2/3', '3/3', '1/3'], '2/3', '1 third + 1 third = 2 thirds.', 'Yes! 2/3!', 'Keep 3 on the bottom.'),
          q('p2-fra-4-3', 'What is 2/4 + 1/4?', ['3/8', '3/4', '4/4', '1/4'], '3/4', '2 quarters + 1 quarter = 3 quarters.', 'Great! 3/4!', 'Add 2 + 1 = 3, keep 4.'),
          q('p2-fra-4-4', 'What is 3/4 - 1/4?', ['1/4', '2/4', '4/4', '2/0'], '2/4', '3 quarters minus 1 quarter = 2 quarters.', 'Spot on! 2/4!', '3 - 1 = 2, keep 4.'),
          q('p2-fra-4-5', 'What is 1 whole minus 1/4?', ['1/4', '2/4', '3/4', '4/4'], '3/4', '4/4 - 1/4 = 3/4.', 'Well done! 3/4!', 'Think of 1 whole as 4/4.'),
        ],
      },
      {
        levelNumber: 5,
        title: 'Bakery Chef Stories',
        subtitle: 'Real-world fractions',
        questions: [
          q('p2-fra-5-1', 'Bear Chef bakes 24 scones and puts 1/4 on a tray. How many on the tray?', ['4', '6', '8', '12'], '6', '24 ÷ 4 = 6 scones.', 'Spot on! 6 scones!', 'Find 1/4 of 24.'),
          q('p2-fra-5-2', 'A loaf has 6 equal slices. Neema eats 1 slice. What fraction did she eat?', ['1/2', '1/3', '1/5', '1/6'], '1/6', '1 out of 6 equal slices = 1/6.', 'Yes! 1/6!', 'Total slices = bottom number (6).'),
          q('p2-fra-5-3', 'Tobi eats 1/2 of 18 grapes. How many grapes are left?', ['6', '9', '12', '15'], '9', '18 ÷ 2 = 9 eaten, so 9 left.', 'Great! 9 grapes left!', 'Half of 18 is 9.'),
          q('p2-fra-5-4', 'Zuri reads 2/5 of her book. How much is left to read?', ['1/5', '2/5', '3/5', '4/5'], '3/5', '5/5 - 2/5 = 3/5.', 'Spot on! 3/5 left!', '5 minus 2 leaves 3 fifths.'),
          q('p2-fra-5-5', 'What is 3/4 of 8 slices of pizza?', ['2', '4', '6', '8'], '6', '1/4 of 8 is 2, so 3/4 of 8 is 3 × 2 = 6!', 'Well done! 6 slices!', 'Divide 8 by 4 (=2), then multiply by 3.'),
        ],
      },
    ],
    examQuestions: [
      q('p2-fra-ex-1', 'What fraction is shaded?', ['1/3', '2/3', '1/4', '3/4'], '2/3', '2 shaded out of 3 equal slices.', 'Spot on! 2/3!', 'Count shaded parts over total parts.', undefined, 'Exam', { kind: 'fraction', numerator: 2, denominator: 3, label: 'Pie' }),
      q('p2-fra-ex-2', 'What is 1/4 of 16 biscuits?', ['2', '4', '6', '8'], '4', '16 ÷ 4 = 4.', 'Yes! 4 biscuits!', 'Share 16 into 4 equal groups.'),
      q('p2-fra-ex-3', 'What is 1/4 + 2/4?', ['3/8', '3/4', '1/4', '4/4'], '3/4', '1 + 2 = 3 quarters.', 'Great! 3/4!', 'Keep 4 on the bottom.'),
      q('p2-fra-ex-4', 'Which fraction equals 1/2?', ['1/3', '2/4', '3/4', '1/4'], '2/4', '2 out of 4 is half!', 'Spot on! 2/4!', 'Half of 4 is 2.'),
      q('p2-fra-ex-5', 'What is 1 whole minus 1/3?', ['1/3', '2/3', '3/3', '1/2'], '2/3', '3/3 - 1/3 = 2/3.', 'Brilliant! 2/3!', '1 whole = 3 thirds.'),
    ],
  },
  {
    id: 'naira',
    order: 7,
    name: 'Naira Market',
    subtitle: '₦100, ₦200 & ₦500 shopping',
    icon: 'payments',
    bgColorClass: 'bg-land-naira',
    brickColorClass: 'bg-land-naira',
    levels: [
      {
        levelNumber: 1,
        title: 'Counting Big Notes',
        subtitle: '₦50, ₦100, ₦200 & ₦500',
        questions: [
          q('p2-nai-1-1', 'How much money is shown here?', ['₦150', '₦200', '₦250', '₦300'], '₦250', '₦200 + ₦50 = ₦250.', 'Spot on! ₦250!', 'Add both notes.', undefined, 'Naira', { kind: 'naira', notes: [200, 50] }),
          q('p2-nai-1-2', 'How much is two ₦100 notes?', ['₦100', '₦150', '₦200', '₦300'], '₦200', '100 + 100 = 200.', 'Yes! ₦200!', 'Double ₦100.'),
          q('p2-nai-1-3', 'How many ₦100 notes make ₦500?', ['2', '4', '5', '10'], '5', '100, 200, 300, 400, 500 = 5 notes.', 'Great! 5 notes!', 'Count by 100s up to 500.'),
          q('p2-nai-1-4', 'How much is ₦200 + ₦100 + ₦50?', ['₦250', '₦300', '₦350', '₦400'], '₦350', '200 + 100 = 300, plus 50 = 350.', 'Spot on! ₦350!', 'Add all three values.'),
          q('p2-nai-1-5', 'How many ₦50 notes make ₦200?', ['2', '3', '4', '5'], '4', '50, 100, 150, 200 = 4 notes!', 'Right! 4 notes!', '50 × 4 = 200.'),
        ],
      },
      {
        levelNumber: 2,
        title: 'Market Shopping Bills',
        subtitle: 'Add two prices',
        questions: [
          q('p2-nai-2-1', 'Bread costs ₦150 and milk costs ₦100. Total?', ['₦200', '₦250', '₦300', '₦350'], '₦250', '150 + 100 = 250.', 'Spot on! ₦250!', 'Add 100 to 150.'),
          q('p2-nai-2-2', 'A notebook is ₦120 and a pen is ₦60. Total cost?', ['₦160', '₦180', '₦200', '₦190'], '₦180', '120 + 60 = 180.', 'Yes! ₦180!', '20 + 60 = 80, so 180.'),
          q('p2-nai-2-3', 'A toy car costs ₦250 and stickers cost ₦150. Total?', ['₦300', '₦350', '₦400', '₦450'], '₦400', '200+100=300 and 50+50=100; 300+100=400!', 'Great! ₦400!', 'Add the 50s to make another 100.'),
          q('p2-nai-2-4', '3 apples cost ₦50 each. Total cost?', ['₦100', '₦150', '₦200', '₦250'], '₦150', '50 + 50 + 50 = 150.', 'Spot on! ₦150!', 'Count by 50s three times.'),
          q('p2-nai-2-5', 'Juice is ₦220 and cake is ₦130. Total?', ['₦320', '₦340', '₦350', '₦360'], '₦350', '200+100=300 and 20+30=50.', 'Well done! ₦350!', 'Add hundreds, then tens.'),
        ],
      },
      {
        levelNumber: 3,
        title: 'Change from ₦200 & ₦500',
        subtitle: 'Find market change',
        questions: [
          q('p2-nai-3-1', 'You pay ₦200 for a ₦150 juice. Change?', ['₦20', '₦50', '₦100', '₦150'], '₦50', '200 - 150 = 50.', 'Spot on! ₦50 change!', '150 + 50 = 200.'),
          q('p2-nai-3-2', 'You pay ₦500 for a ₦300 book. Change?', ['₦100', '₦150', '₦200', '₦250'], '₦200', '500 - 300 = 200.', 'Yes! ₦200 change!', '5 hundreds minus 3 hundreds = 2 hundreds.'),
          q('p2-nai-3-3', 'You pay ₦500 for a ₦350 lunchbox. Change?', ['₦50', '₦100', '₦150', '₦200'], '₦150', '500 - 350 = 150.', 'Great! ₦150 change!', '350 + 50 = 400, + 100 = 500.'),
          q('p2-nai-3-4', 'You pay ₦200 for a ₦120 snack. Change?', ['₦60', '₦70', '₦80', '₦90'], '₦80', '200 - 120 = 80.', 'Spot on! ₦80 change!', '20 - 12 = 8 tens = 80.'),
          q('p2-nai-3-5', 'You pay ₦500 for a ₦450 cap. Change?', ['₦20', '₦50', '₦100', '₦150'], '₦50', '500 - 450 = 50.', 'Right! ₦50 change!', '450 + 50 = 500.'),
        ],
      },
      {
        levelNumber: 4,
        title: 'Making Naira Amounts',
        subtitle: 'Different ways to pay',
        questions: [
          q('p2-nai-4-1', 'How much is ₦100 + ₦50 + ₦20?', ['₦150', '₦160', '₦170', '₦180'], '₦170', '100 + 50 = 150, + 20 = 170.', 'Spot on! ₦170!', 'Add 50 and 20 (=70), plus 100.'),
          q('p2-nai-4-2', 'Which coins/notes make ₦500?', ['Two ₦200 + one ₦50', 'Two ₦200 + one ₦100', 'Five ₦50', 'Three ₦100'], 'Two ₦200 + one ₦100', '200 + 200 + 100 = 500!', 'Yes! ₦200 + ₦200 + ₦100 = ₦500!', 'Add each option to find 500.'),
          q('p2-nai-4-3', 'Two ₦200 notes equal ___?', ['₦200', '₦300', '₦400', '₦500'], '₦400', '200 + 200 = 400.', 'Great! ₦400!', 'Double 200.'),
          q('p2-nai-4-4', 'How many ₦20 notes make ₦100?', ['2', '4', '5', '10'], '5', '20, 40, 60, 80, 100 = 5 notes!', 'Spot on! 5 notes!', '20 × 5 = 100.'),
          q('p2-nai-4-5', 'How much is shown here?', ['₦250', '₦300', '₦350', '₦400'], '₦300', '₦200 + ₦100 = ₦300.', 'Well done! ₦300!', 'Add both notes.', undefined, 'Naira', { kind: 'naira', notes: [200, 100] }),
        ],
      },
      {
        levelNumber: 5,
        title: 'Naira Word Problems',
        subtitle: 'Smart shoppers',
        questions: [
          q('p2-nai-5-1', 'A bag costs ₦350 and socks cost ₦150. Can Neema buy both with ₦500?', ['Yes, exact ₦500', 'No, needs ₦50 more', 'Yes, ₦100 change', 'No, needs ₦100 more'], 'Yes, exact ₦500', '350 + 150 = 500!', 'Spot on! Exact ₦500!', 'Add 350 and 150.'),
          q('p2-nai-5-2', 'Tobi saves ₦50 every week for 4 weeks. Total saved?', ['₦150', '₦200', '₦250', '₦400'], '₦200', '50 × 4 = 200.', 'Yes! ₦200 saved!', 'Count by 50s four times.'),
          q('p2-nai-5-3', 'A watermelon is ₦300 and a pineapple is ₦180. How much more is the watermelon?', ['₦100', '₦120', '₦180', '₦480'], '₦120', '300 - 180 = 120.', 'Great! ₦120 more!', '180 + 20 = 200, + 100 = 300.'),
          q('p2-nai-5-4', 'Zuri buys 4 pencils at ₦30 each. Total cost?', ['₦90', '₦120', '₦150', '₦160'], '₦120', '4 × 30 = 120.', 'Spot on! ₦120!', '4 × 3 = 12, so 4 × 30 = 120.'),
          q('p2-nai-5-5', 'You have ₦500 and buy two ₦150 pies. How much left?', ['₦150', '₦200', '₦250', '₦350'], '₦200', '2 pies = ₦300; 500 - 300 = ₦200.', 'Well done! ₦200 left!', 'Find 150+150=300 first, then subtract from 500.'),
        ],
      },
    ],
    examQuestions: [
      q('p2-nai-ex-1', 'How much money is shown here?', ['₦250', '₦300', '₦350', '₦400'], '₦350', '200 + 100 + 50 = 350.', 'Spot on! ₦350!', 'Add all notes together.', undefined, 'Exam', { kind: 'naira', notes: [200, 100, 50] }),
      q('p2-nai-ex-2', 'You pay ₦500 for a ₦250 football. Change?', ['₦150', '₦200', '₦250', '₦300'], '₦250', '500 - 250 = 250.', 'Yes! ₦250 change!', 'Half of 500 is 250.'),
      q('p2-nai-ex-3', 'A crayon pack is ₦140 and a pad is ₦120. Total?', ['₦240', '₦260', '₦280', '₦360'], '₦260', '100+100=200 and 40+20=60.', 'Great! ₦260!', 'Add 140 and 120.'),
      q('p2-nai-ex-4', 'How many ₦50 notes make ₦250?', ['3', '4', '5', '6'], '5', '50, 100, 150, 200, 250 = 5 notes.', 'Spot on! 5 notes!', '5 × 50 = 250.'),
      q('p2-nai-ex-5', 'You buy 3 oranges at ₦40 each. Total cost?', ['₦80', '₦100', '₦120', '₦160'], '₦120', '3 × 40 = 120.', 'Brilliant! ₦120!', '40 + 40 + 40 = 120.'),
    ],
  },
  {
    id: 'clock',
    order: 8,
    name: 'Clock Tower',
    subtitle: 'Quarter past, quarter to & calendar',
    icon: 'schedule',
    bgColorClass: 'bg-land-clock',
    brickColorClass: 'bg-land-clock',
    levels: [
      {
        levelNumber: 1,
        title: 'Quarter Past',
        subtitle: 'Minute hand at 3 (:15)',
        questions: [
          q('p2-clo-1-1', 'What time does the clock show?', ['3:00', '3:15', '3:30', '3:45'], '3:15', 'Long hand on 3 means 15 minutes past (quarter past 3).', 'Spot on! 3:15!', 'Long hand at 3 = :15.', undefined, 'Quarter past', { kind: 'clock', hours: 3, minutes: 15 }),
          q('p2-clo-1-2', 'What time does the clock show?', ['9:00', '9:15', '9:30', '3:45'], '9:15', 'Short hand on 9, long hand on 3 = 9:15.', 'Yes! 9:15 (quarter past 9)!', 'Quarter past = 15 minutes.', undefined, 'Quarter past', { kind: 'clock', hours: 9, minutes: 15 }),
          q('p2-clo-1-3', 'How many minutes are in a quarter of an hour?', ['10', '15', '20', '30'], '15', '60 ÷ 4 = 15 minutes!', 'Great! 15 minutes!', 'Half of 30 minutes is 15.'),
          q('p2-clo-1-4', 'At quarter past 6, where does the long minute hand point?', ['12', '3', '6', '9'], '3', 'Each clock number is 5 minutes: 3 × 5 = 15!', 'Spot on! It points to 3.', '5, 10, 15 is at the 3!'),
          q('p2-clo-1-5', 'What time does the clock show?', ['11:15', '11:30', '12:15', '3:55'], '11:15', 'Short hand just past 11, long hand on 3.', 'Right! 11:15!', 'Read short hand then long hand.', undefined, 'Quarter past', { kind: 'clock', hours: 11, minutes: 15 }),
        ],
      },
      {
        levelNumber: 2,
        title: 'Quarter To',
        subtitle: 'Minute hand at 9 (:45)',
        questions: [
          q('p2-clo-2-1', 'What time does the clock show?', ['1:45', '2:45', '1:15', '9:10'], '1:45', 'Short hand almost at 2, long hand at 9 = 1:45 (quarter to 2).', 'Spot on! 1:45 (quarter to 2)!', 'Long hand at 9 = :45.', undefined, 'Quarter to', { kind: 'clock', hours: 1, minutes: 45 }),
          q('p2-clo-2-2', 'What time does the clock show?', ['4:45', '5:45', '4:15', '9:25'], '4:45', 'Short hand approaching 5, long hand on 9 = 4:45 (quarter to 5).', 'Yes! 4:45 (quarter to 5)!', '15 minutes before 5:00 is 4:45.', undefined, 'Quarter to', { kind: 'clock', hours: 4, minutes: 45 }),
          q('p2-clo-2-3', 'Another way to say 7:45 is ___?', ['Quarter past 7', 'Half past 7', 'Quarter to 8', 'Quarter to 7'], 'Quarter to 8', '15 minutes after 7:45 is 8:00!', 'Great! Quarter to 8!', 'Which o’clock comes 15 minutes after 7:45?'),
          q('p2-clo-2-4', 'At :45, where does the long minute hand point?', ['3', '6', '9', '12'], '9', '9 × 5 = 45 minutes!', 'Spot on! It points to 9.', 'Count by 5s around the clock to 45.'),
          q('p2-clo-2-5', 'What time is 15 minutes after 2:30?', ['2:35', '2:40', '2:45', '3:00'], '2:45', '30 + 15 = 45 minutes.', 'Right! 2:45!', 'Add 15 minutes to :30.'),
        ],
      },
      {
        levelNumber: 3,
        title: '5-Minute Jumps',
        subtitle: 'Count around the clock',
        questions: [
          q('p2-clo-3-1', 'When the minute hand points to 4, how many minutes past is it?', ['4', '15', '20', '25'], '20', '4 × 5 = 20 minutes.', 'Spot on! 20 minutes past!', 'Count by 5s: 5, 10, 15, 20.'),
          q('p2-clo-3-2', 'When the minute hand points to 8, how many minutes past is it?', ['30', '35', '40', '45'], '40', '8 × 5 = 40 minutes.', 'Yes! 40 minutes past!', 'Multiply 8 by 5.'),
          q('p2-clo-3-3', 'What time does the clock show?', ['6:05', '6:10', '6:20', '2:30'], '6:10', 'Short hand on 6, long hand on 2 (2×5=10).', 'Great! 6:10!', 'Long hand at 2 = 10 minutes.', undefined, '5-min', { kind: 'clock', hours: 6, minutes: 10 }),
          q('p2-clo-3-4', 'What time does the clock show?', ['10:20', '10:25', '10:30', '5:50'], '10:25', 'Long hand on 5 = 5×5 = 25 minutes.', 'Spot on! 10:25!', 'Check 5 × 5 = 25.', undefined, '5-min', { kind: 'clock', hours: 10, minutes: 25 }),
          q('p2-clo-3-5', 'How many minutes are in 2 hours?', ['60', '90', '100', '120'], '120', '60 + 60 = 120 minutes.', 'Well done! 120 minutes!', 'Double 60 minutes.'),
        ],
      },
      {
        levelNumber: 4,
        title: 'Months & Calendar',
        subtitle: '12 months in a year',
        questions: [
          q('p2-clo-4-1', 'How many months are in 1 year?', ['7', '10', '12', '24'], '12', 'January to December is 12 months.', 'Spot on! 12 months!', 'Count the months of the year.'),
          q('p2-clo-4-2', 'Which month comes right after April?', ['March', 'May', 'June', 'July'], 'May', 'January, February, March, April, May!', 'Yes! May!', 'Say the months from January.'),
          q('p2-clo-4-3', 'How many hours are in 1 full day?', ['12', '20', '24', '60'], '24', '12 daytime hours + 12 nighttime hours = 24 hours.', 'Great! 24 hours!', 'The hour hand goes around twice (12 + 12).'),
          q('p2-clo-4-4', 'Which is the shortest month with 28 or 29 days?', ['January', 'February', 'April', 'December'], 'February', 'February has 28 days (or 29 in a leap year).', 'Spot on! February!', 'It is the second month of the year.'),
          q('p2-clo-4-5', 'How many days are in 2 weeks?', ['7', '10', '14', '21'], '14', '7 + 7 = 14 days.', 'Right! 14 days!', 'Double 7 days.'),
        ],
      },
      {
        levelNumber: 5,
        title: 'Time Travel Stories',
        subtitle: 'Calculate durations',
        questions: [
          q('p2-clo-5-1', 'A bus leaves at 8:00 and arrives at 8:45. How long was the trip?', ['15 mins', '30 mins', '45 mins', '60 mins'], '45 mins', 'From 8:00 to 8:45 is 45 minutes.', 'Spot on! 45 minutes!', 'Count minutes from :00 to :45.'),
          q('p2-clo-5-2', 'Neema reads from 4:15 to 4:45. How many minutes did she read?', ['15 mins', '30 mins', '45 mins', '60 mins'], '30 mins', '45 - 15 = 30 minutes.', 'Yes! 30 minutes!', 'Subtract 15 from 45.'),
          q('p2-clo-5-3', 'Lunch starts at 12:30 and lasts 30 minutes. When does it end?', ['12:45', '1:00', '1:15', '1:30'], '1:00', '30 + 30 = 60 minutes = next o’clock (1:00)!', 'Great! 1:00!', 'After 12:30, 30 more minutes reaches 1:00.'),
          q('p2-clo-5-4', 'What time is 2 hours after 9:15?', ['10:15', '11:00', '11:15', '11:45'], '11:15', '9 + 2 = 11, keep :15.', 'Spot on! 11:15!', 'Only the hours go up by 2.'),
          q('p2-clo-5-5', 'How many weeks are in 21 days?', ['2', '3', '4', '7'], '3', '21 ÷ 7 = 3 weeks.', 'Well done! 3 weeks!', '7 × 3 = 21.'),
        ],
      },
    ],
    examQuestions: [
      q('p2-clo-ex-1', 'What time does the clock show?', ['2:15', '2:30', '2:45', '3:15'], '2:15', 'Short hand on 2, long hand on 3 = 2:15.', 'Spot on! 2:15!', 'Long hand on 3 = :15.', undefined, 'Exam', { kind: 'clock', hours: 2, minutes: 15 }),
      q('p2-clo-ex-2', 'What time does the clock show?', ['6:45', '7:45', '6:15', '9:35'], '6:45', 'Short hand near 7, long hand on 9 = 6:45 (quarter to 7).', 'Yes! 6:45!', 'Long hand on 9 = :45.', undefined, 'Exam', { kind: 'clock', hours: 6, minutes: 45 }),
      q('p2-clo-ex-3', 'How many months are in 1 year?', ['10', '12', '24', '52'], '12', '12 months make 1 year.', 'Great! 12 months!', 'Jan to Dec = 12.'),
      q('p2-clo-ex-4', 'A game runs from 3:15 to 3:45. How long did it last?', ['15 mins', '30 mins', '45 mins', '60 mins'], '30 mins', '45 - 15 = 30 minutes.', 'Spot on! 30 minutes!', 'Subtract the minutes.'),
      q('p2-clo-ex-5', 'How many hours are in 1 day?', ['12', '24', '30', '60'], '24', '24 hours make 1 day.', 'Brilliant! 24 hours!', '12 am-pm + 12 pm-am = 24.'),
    ],
  },
  {
    id: 'measuring',
    order: 9,
    name: 'Measuring Workshop',
    subtitle: 'cm, m, kg, litres & perimeter',
    icon: 'straighten',
    bgColorClass: 'bg-land-measuring',
    brickColorClass: 'bg-land-measuring',
    levels: [
      {
        levelNumber: 1,
        title: 'Metres & Centimetres',
        subtitle: '1 m = 100 cm',
        questions: [
          q('p2-mea-1-1', 'How many centimetres are in 1 metre (1 m)?', ['10 cm', '50 cm', '100 cm', '1000 cm'], '100 cm', 'Centi means hundred: 100 cm = 1 m!', 'Spot on! 100 cm!', '1 metre = 100 centimetres.'),
          q('p2-mea-1-2', 'How many centimetres are in 3 metres?', ['30 cm', '100 cm', '300 cm', '3000 cm'], '300 cm', '3 × 100 = 300 cm.', 'Yes! 300 cm!', 'Each metre has 100 cm.'),
          q('p2-mea-1-3', 'Which unit measures the height of a tall door best?', ['Grams', 'Metres (m)', 'Millilitres', 'Minutes'], 'Metres (m)', 'Doors are around 2 metres tall!', 'Great! Metres (m)!', 'A classroom door is bigger than 1 metre.'),
          q('p2-mea-1-4', 'A rope is 100 cm long. If you cut 35 cm off, how much is left?', ['55 cm', '65 cm', '75 cm', '85 cm'], '65 cm', '100 - 35 = 65 cm.', 'Spot on! 65 cm!', '100 - 30 = 70, - 5 = 65.'),
          q('p2-mea-1-5', '250 cm is equal to ___?', ['2 m 5 cm', '2 m 50 cm', '25 m', '20 m 5 cm'], '2 m 50 cm', '200 cm = 2 m, plus 50 cm left over!', 'Right! 2 m 50 cm!', 'Split 250 into 200 + 50.'),
        ],
      },
      {
        levelNumber: 2,
        title: 'Grams & Kilograms',
        subtitle: '1 kg = 1,000 g',
        questions: [
          q('p2-mea-2-1', 'How many grams are in 1 kilogram (1 kg)?', ['100 g', '500 g', '1,000 g', '10,000 g'], '1,000 g', 'Kilo means thousand: 1,000 g = 1 kg!', 'Spot on! 1,000 g!', '1 kg = 1,000 g.'),
          q('p2-mea-2-2', 'How many grams are in half a kilogram (1/2 kg)?', ['100 g', '250 g', '500 g', '750 g'], '500 g', 'Half of 1,000 g is 500 g!', 'Yes! 500 g!', '1,000 ÷ 2 = 500.'),
          q('p2-mea-2-3', 'A flour bag weighs 350 g and sugar weighs 250 g. Total?', ['500 g', '550 g', '600 g', '650 g'], '600 g', '300+200=500 and 50+50=100; 500+100=600 g!', 'Great! 600 g!', 'Add 350 and 250.'),
          q('p2-mea-2-4', 'Which is heavier: 1 kg of cotton or 1 kg of iron?', ['Iron', 'Cotton', 'Both weigh the same (1 kg)', 'Cannot tell'], 'Both weigh the same (1 kg)', 'Careful! Both are 1 full kilogram!', 'Spot on! Both weigh exactly 1 kg!', '1 kg always equals 1 kg!'),
          q('p2-mea-2-5', 'A melon weighs 1 kg and 200 g. In grams, that is ___?', ['120 g', '1,020 g', '1,200 g', '2,100 g'], '1,200 g', '1,000 g + 200 g = 1,200 g.', 'Well done! 1,200 g!', 'Replace 1 kg with 1,000 g and add 200 g.'),
        ],
      },
      {
        levelNumber: 3,
        title: 'Litres & Millilitres',
        subtitle: 'Measure liquids',
        questions: [
          q('p2-mea-3-1', 'How many millilitres (ml) are in 1 litre (1 L)?', ['10 ml', '100 ml', '500 ml', '1,000 ml'], '1,000 ml', 'Milli means thousandth: 1,000 ml = 1 L!', 'Spot on! 1,000 ml!', '1 litre = 1,000 ml.'),
          q('p2-mea-3-2', 'A bottle holds 500 ml of water. How many bottles fill 1 litre?', ['1', '2', '3', '4'], '2', '500 + 500 = 1,000 ml = 1 litre!', 'Yes! 2 bottles!', 'Half a litre + half a litre = 1 litre.'),
          q('p2-mea-3-3', 'A bucket holds 8 litres. You pour in 3 litres. How many more to fill it?', ['4 L', '5 L', '6 L', '11 L'], '5 L', '8 - 3 = 5 litres.', 'Great! 5 litres more!', 'Subtract 3 from 8.'),
          q('p2-mea-3-4', 'Which container usually holds about 10 litres?', ['Spoon', 'Small cup', 'Water bucket', 'Swimming pool'], 'Water bucket', 'A water bucket holds around 10 litres!', 'Spot on! Water bucket!', 'Think of a bucket at home.'),
          q('p2-mea-3-5', 'A beaker has 250 ml of milk and you add 250 ml more. Total?', ['400 ml', '500 ml', '600 ml', '750 ml'], '500 ml', '250 + 250 = 500 ml.', 'Right! 500 ml (half a litre)!', 'Double 250.'),
        ],
      },
      {
        levelNumber: 4,
        title: 'Simple Perimeter',
        subtitle: 'Walk all the way around',
        questions: [
          q('p2-mea-4-1', 'A square has sides of 5 cm each. What is its perimeter?', ['10 cm', '15 cm', '20 cm', '25 cm'], '20 cm', 'Add all 4 sides: 5 + 5 + 5 + 5 = 20 cm!', 'Spot on! 20 cm!', 'Perimeter = total distance around all 4 sides.'),
          q('p2-mea-4-2', 'A triangle has sides of 4 cm, 4 cm, and 4 cm. Perimeter?', ['8 cm', '12 cm', '16 cm', '20 cm'], '12 cm', '4 + 4 + 4 = 12 cm.', 'Yes! 12 cm!', 'Add all 3 sides.'),
          q('p2-mea-4-3', 'A rectangle is 6 cm long and 3 cm wide. What is its perimeter?', ['9 cm', '12 cm', '18 cm', '24 cm'], '18 cm', '6 + 3 + 6 + 3 = 18 cm!', 'Great! 18 cm!', 'Remember a rectangle has TWO 6 cm sides and TWO 3 cm sides!'),
          q('p2-mea-4-4', 'A square mat has a perimeter of 16 cm. How long is 1 side?', ['2 cm', '4 cm', '8 cm', '12 cm'], '4 cm', '16 ÷ 4 = 4 cm per side!', 'Spot on! 4 cm!', 'Divide 16 equally among 4 sides.'),
          q('p2-mea-4-5', 'A triangle has sides of 3 cm, 5 cm, and 7 cm. Perimeter?', ['12 cm', '14 cm', '15 cm', '16 cm'], '15 cm', '3 + 5 + 7 = 15 cm.', 'Well done! 15 cm!', 'Add 3 + 7 (=10) + 5 = 15.'),
        ],
      },
      {
        levelNumber: 5,
        title: 'Workshop Builders',
        subtitle: 'Real-world measurement',
        questions: [
          q('p2-mea-5-1', 'Beaver cuts two boards: 45 cm and 35 cm. Total length?', ['70 cm', '80 cm', '85 cm', '90 cm'], '80 cm', '40+30=70, 5+5=10; 70+10=80 cm.', 'Spot on! 80 cm!', 'Add 45 and 35.'),
          q('p2-mea-5-2', 'How many 250 g packs make 1 kg (1,000 g)?', ['2', '3', '4', '5'], '4', '250 + 250 = 500; 500 + 500 = 1,000 (4 packs)!', 'Yes! 4 packs!', 'Four quarters make 1 whole kilogram.'),
          q('p2-mea-5-3', 'A garden is a 4 m by 2 m rectangle. Fence length around it?', ['6 m', '8 m', '10 m', '12 m'], '12 m', '4 + 2 + 4 + 2 = 12 m!', 'Great! 12 metres!', 'Add all 4 sides of the garden.'),
          q('p2-mea-5-4', '2 litres of juice poured equally into 4 jugs gives how many ml each?', ['250 ml', '500 ml', '750 ml', '1,000 ml'], '500 ml', '2,000 ml ÷ 4 = 500 ml each!', 'Spot on! 500 ml each!', '2 L = 2,000 ml; divide by 4.'),
          q('p2-mea-5-5', 'Which is longer: 1 metre or 90 cm?', ['90 cm', '1 metre', 'Equal', 'Cannot tell'], '1 metre', '1 metre = 100 cm, and 100 cm > 90 cm!', 'Right! 1 metre!', 'Convert 1 metre to 100 cm first.'),
        ],
      },
    ],
    examQuestions: [
      q('p2-mea-ex-1', 'How many centimetres are in 2 metres?', ['20 cm', '100 cm', '200 cm', '2,000 cm'], '200 cm', '2 × 100 = 200 cm.', 'Spot on! 200 cm!', '1 m = 100 cm.'),
      q('p2-mea-ex-2', 'How many grams are in 1/2 kg?', ['100 g', '250 g', '500 g', '1,000 g'], '500 g', 'Half of 1,000 g = 500 g.', 'Yes! 500 g!', '1 kg = 1,000 g.'),
      q('p2-mea-ex-3', 'A square has sides of 6 cm each. Perimeter?', ['12 cm', '18 cm', '24 cm', '36 cm'], '24 cm', '6 + 6 + 6 + 6 = 24 cm.', 'Great! 24 cm!', '4 × 6 = 24 cm.'),
      q('p2-mea-ex-4', 'A 1-litre bottle holds 1,000 ml. You drink 400 ml. How much left?', ['400 ml', '500 ml', '600 ml', '700 ml'], '600 ml', '1,000 - 400 = 600 ml.', 'Spot on! 600 ml!', '10 hundreds minus 4 hundreds.'),
      q('p2-mea-ex-5', 'A rectangle is 5 cm long and 2 cm wide. Perimeter?', ['7 cm', '10 cm', '14 cm', '20 cm'], '14 cm', '5 + 2 + 5 + 2 = 14 cm.', 'Brilliant! 14 cm!', 'Add all 4 sides.'),
    ],
  },
  {
    id: 'shape',
    order: 10,
    name: 'Shape & Chart Palace',
    subtitle: 'Polygons, symmetry & bar charts',
    icon: 'category',
    bgColorClass: 'bg-land-shape',
    brickColorClass: 'bg-land-shape',
    levels: [
      {
        levelNumber: 1,
        title: 'Meet Polygons',
        subtitle: '5, 6 & 8-sided shapes',
        questions: [
          q('p2-sha2-1-1', 'What polygon is this?', ['Square', 'Pentagon', 'Hexagon', 'Octagon'], 'Pentagon', 'Count the 5 straight sides!', 'Spot on! Pentagon (5 sides)!', 'Penta means 5.', undefined, 'Polygons', { kind: 'shape', shape: 'pentagon' }),
          q('p2-sha2-1-2', 'What polygon is this?', ['Pentagon', 'Hexagon', 'Octagon', 'Triangle'], 'Hexagon', 'Count the 6 straight sides!', 'Yes! Hexagon (6 sides)!', 'Hex means 6.', undefined, 'Polygons', { kind: 'shape', shape: 'hexagon' }),
          q('p2-sha2-1-3', 'How many sides does an octagon have?', ['5', '6', '7', '8'], '8', 'Just like an octopus has 8 arms, an octagon has 8 sides!', 'Great! 8 sides!', 'Count the sides on the picture!', undefined, 'Polygons', { kind: 'shape', shape: 'octagon' }),
          q('p2-sha2-1-4', 'How many vertices (corners) does a hexagon have?', ['4', '5', '6', '8'], '6', 'A 6-sided polygon has 6 corners!', 'Spot on! 6 corners!', 'Sides = corners on any polygon.'),
          q('p2-sha2-1-5', 'Which shape is NOT a polygon?', ['Triangle', 'Square', 'Circle', 'Pentagon'], 'Circle', 'Polygons only have straight sides; a circle is curved!', 'Right! Circle!', 'Polygons have straight edges only.'),
        ],
      },
      {
        levelNumber: 2,
        title: 'Lines of Symmetry',
        subtitle: 'Matching fold halves',
        questions: [
          q('p2-sha2-2-1', 'Does the dashed line split this shape into two matching mirror halves?', ['Yes, it is a line of symmetry', 'No, not symmetrical', 'Only for circles', 'Cannot tell'], 'Yes, it is a line of symmetry', 'Left side and right side match perfectly!', 'Spot on! It is symmetrical!', 'Imagine folding along the dashed line.', undefined, 'Symmetry', { kind: 'shape', shape: 'triangle', showSymmetry: true }),
          q('p2-sha2-2-2', 'How many lines of symmetry does a square have?', ['1', '2', '4', '8'], '4', 'Vertical, horizontal, and 2 diagonal folds = 4!', 'Yes! 4 lines of symmetry!', 'You can fold a square 4 ways cleanly.'),
          q('p2-sha2-2-3', 'Which capital letter has a vertical line of symmetry: F, G, M, R?', ['F', 'G', 'M', 'R'], 'M', 'Fold M down the middle — left and right match!', 'Great! M is symmetrical!', 'Try folding each letter in half left-to-right.'),
          q('p2-sha2-2-4', 'Does a circle have many lines of symmetry?', ['No, zero', 'Only 1', 'Only 2', 'Yes, countless lines through the centre'], 'Yes, countless lines through the centre', 'Any line straight through the centre folds a circle in half!', 'Spot on! Countless lines through the centre!', 'Any diameter folds a circle cleanly.'),
          q('p2-sha2-2-5', 'When you fold along a line of symmetry, the two halves ___?', ['Never touch', 'Match exactly', 'Look different', 'Turn into circles'], 'Match exactly', 'Both halves match shape for shape!', 'Well done! They match exactly!', 'Mirror halves are identical.'),
        ],
      },
      {
        levelNumber: 3,
        title: '3D Shapes Explorer',
        subtitle: 'Faces, edges & corners',
        questions: [
          q('p2-sha2-3-1', 'How many flat square faces does a dice (cube) have?', ['4', '6', '8', '12'], '6', 'Numbers 1 to 6 are on the 6 faces of a die!', 'Spot on! 6 faces!', 'Think of a number cube (1 to 6).'),
          q('p2-sha2-3-2', 'Which 3D shape looks like a tin of milk?', ['Cone', 'Cube', 'Cylinder', 'Pyramid'], 'Cylinder', 'A cylinder has 2 flat circles and a curved middle.', 'Yes! A Cylinder!', 'Think of a soup or milk can.'),
          q('p2-sha2-3-3', 'Which 3D shape looks like an ice-cream cone or party hat?', ['Cube', 'Cone', 'Sphere', 'Cuboid'], 'Cone', 'Pointy at the top, round circle at the bottom!', 'Great! A Cone!', 'It is named right after an ice-cream cone!'),
          q('p2-sha2-3-4', 'How many corners (vertices) does a cube have?', ['4', '6', '8', '12'], '8', '4 corners on top + 4 corners on bottom = 8!', 'Spot on! 8 corners!', 'Count 4 top corners and 4 bottom corners.'),
          q('p2-sha2-3-5', 'What shape are the faces of a cuboid (shoebox)?', ['Circles', 'Triangles', 'Rectangles', 'Pentagons'], 'Rectangles', 'A shoebox is made of 6 rectangular faces.', 'Right! Rectangles!', 'Look at the flat sides of a cereal or shoe box.'),
        ],
      },
      {
        levelNumber: 4,
        title: 'Reading Bar Charts',
        subtitle: 'Compare data & totals',
        questions: [
          q('p2-sha2-4-1', 'How many MORE red cars than blue cars are on the chart?', ['2', '3', '4', '5'], '4', 'Red (9) - Blue (5) = 4 more.', 'Spot on! 4 more red cars!', 'Subtract Blue from Red.', undefined, 'Charts', { kind: 'barchart', bars: [{ label: 'Red', value: 9 }, { label: 'Blue', value: 5 }, { label: 'Green', value: 7 }] }),
          q('p2-sha2-4-2', 'How many cars are on that chart altogether?', ['14', '19', '21', '23'], '21', '9 + 5 + 7 = 21 cars!', 'Yes! 21 cars in total!', 'Add all 3 bars: 9 + 5 + 7.', undefined, 'Charts', { kind: 'barchart', bars: [{ label: 'Red', value: 9 }, { label: 'Blue', value: 5 }, { label: 'Green', value: 7 }] }),
          q('p2-sha2-4-3', 'Which colour has 7 cars?', ['Red', 'Blue', 'Green', 'Yellow'], 'Green', 'Read the bar marked 7!', 'Great! Green has 7 cars!', 'Check the top number on each bar.', undefined, 'Charts', { kind: 'barchart', bars: [{ label: 'Red', value: 9 }, { label: 'Blue', value: 5 }, { label: 'Green', value: 7 }] }),
          q('p2-sha2-4-4', 'How many books were read in Week 1 and Week 2 combined?', ['12', '14', '16', '18'], '14', '6 + 8 = 14 books!', 'Spot on! 14 books!', 'Add Week 1 (6) and Week 2 (8).', undefined, 'Charts', { kind: 'barchart', bars: [{ label: 'Wk 1', value: 6 }, { label: 'Wk 2', value: 8 }, { label: 'Wk 3', value: 10 }] }),
          q('p2-sha2-4-5', 'How many fewer books in Wk 1 (6) than Wk 3 (10)?', ['2', '4', '6', '16'], '4', '10 - 6 = 4 fewer.', 'Well done! 4 fewer books!', 'Subtract 6 from 10.', undefined, 'Charts', { kind: 'barchart', bars: [{ label: 'Wk 1', value: 6 }, { label: 'Wk 2', value: 8 }, { label: 'Wk 3', value: 10 }] }),
        ],
      },
      {
        levelNumber: 5,
        title: 'Royal Architect Puzzles',
        subtitle: 'Geometry & data mastery',
        questions: [
          q('p2-sha2-5-1', 'Two pentagons and one triangle have how many sides in total?', ['10', '12', '13', '15'], '13', '5 + 5 + 3 = 13 sides.', 'Spot on! 13 sides!', 'Pentagon = 5 sides, Triangle = 3 sides.'),
          q('p2-sha2-5-2', 'How many lines of symmetry does a rectangle (not square) have?', ['1', '2', '3', '4'], '2', 'Top-to-bottom and left-to-right (2 lines)!', 'Yes! 2 lines of symmetry!', 'Diagonal folds on a long rectangle do NOT match.'),
          q('p2-sha2-5-3', 'A pyramid with a square base has 4 triangles and 1 square. How many faces total?', ['4', '5', '6', '8'], '5', '4 + 1 = 5 faces.', 'Great! 5 faces!', 'Count the 1 base + 4 side triangles.'),
          q('p2-sha2-5-4', 'Which shape has more sides: a hexagon or an octagon?', ['Hexagon', 'Octagon', 'Same', 'Pentagon'], 'Octagon', 'Octagon has 8 sides; hexagon has 6.', 'Spot on! Octagon (8 > 6)!', 'Compare 8 sides vs 6 sides.'),
          q('p2-sha2-5-5', 'On a pictograph, 1 star = 2 books. How many books are 4 stars?', ['4', '6', '8', '10'], '8', '4 × 2 = 8 books!', 'Well done! 8 books!', 'Each star counts as 2.'),
        ],
      },
    ],
    examQuestions: [
      q('p2-sha2-ex-1', 'How many sides does an octagon have?', ['5', '6', '7', '8'], '8', 'Octagon = 8 sides.', 'Spot on! 8 sides!', 'Count the edges around it.', undefined, 'Exam', { kind: 'shape', shape: 'octagon' }),
      q('p2-sha2-ex-2', 'How many lines of symmetry does a square have?', ['1', '2', '3', '4'], '4', '2 straight + 2 diagonal = 4!', 'Yes! 4 lines!', 'Try folding a square in all directions.'),
      q('p2-sha2-ex-3', 'How many faces does a cube have?', ['4', '6', '8', '12'], '6', 'A cube has 6 flat square faces.', 'Great! 6 faces!', 'Like a 6-sided die.'),
      q('p2-sha2-ex-4', 'How many more votes did Lion get than Zebra?', ['3', '4', '5', '6'], '4', '8 - 4 = 4 more votes!', 'Spot on! 4 more!', 'Subtract Zebra (4) from Lion (8).', undefined, 'Exam', { kind: 'barchart', bars: [{ label: 'Lion', value: 8 }, { label: 'Zebra', value: 4 }, { label: 'Giraffe', value: 6 }] }),
      q('p2-sha2-ex-5', 'Total animal votes on that chart (8 + 4 + 6)?', ['16', '18', '20', '22'], '18', '8 + 4 = 12, + 6 = 18.', 'Brilliant! 18 votes!', 'Add all three bars.'),
    ],
  },
];

export function getLandsForPrimaryGrade(grade: PrimaryGrade): MathsLand[] {
  if (grade === 1) return PRIMARY_1_LANDS;
  if (grade === 2) return PRIMARY_2_LANDS;
  return MATHS_LANDS;
}

export function getLandForPrimaryGrade(landId: LandId, grade: PrimaryGrade): MathsLand {
  const lands = getLandsForPrimaryGrade(grade);
  return lands.find((l) => l.id === landId) ?? lands[0];
}

export function getLevelKey(landId: string, levelNumber: number, grade: PrimaryGrade = 3): string {
  if (grade === 1) return `p1-${landId}-${levelNumber}`;
  if (grade === 2) return `p2-${landId}-${levelNumber}`;
  return `${landId}-${levelNumber}`;
}

export function getExamKey(landId: string, grade: PrimaryGrade = 3): string {
  if (grade === 1) return `p1-${landId}`;
  if (grade === 2) return `p2-${landId}`;
  return landId;
}

export function getStatsKey(landId: string, grade: PrimaryGrade = 3): string {
  if (grade === 1) return `p1-${landId}`;
  if (grade === 2) return `p2-${landId}`;
  return landId;
}

export function getCompletedLevelsCountForGrade(
  land: MathsLand,
  levelStars: Record<string, number>,
  grade: PrimaryGrade
): number {
  return land.levels.filter(
    (lvl) => (levelStars[getLevelKey(land.id, lvl.levelNumber, grade)] ?? 0) > 0
  ).length;
}

export function getLandStarsForGrade(
  land: MathsLand,
  levelStars: Record<string, number>,
  grade: PrimaryGrade
): number {
  return land.levels.reduce(
    (sum, lvl) => sum + (levelStars[getLevelKey(land.id, lvl.levelNumber, grade)] ?? 0),
    0
  );
}

export function getHighestUnlockedLevelForGrade(
  land: MathsLand,
  levelStars: Record<string, number>,
  grade: PrimaryGrade
): number {
  for (let i = 1; i <= 5; i++) {
    const stars = levelStars[getLevelKey(land.id, i, grade)] ?? 0;
    if (stars === 0) return i;
  }
  return 5;
}

export function isGradeAllLandsMastered(
  lands: MathsLand[],
  levelStars: Record<string, number>,
  examPassed: Record<string, boolean>,
  grade: PrimaryGrade
): boolean {
  return lands.every(
    (land) =>
      getCompletedLevelsCountForGrade(land, levelStars, grade) === 5 &&
      Boolean(examPassed[getExamKey(land.id, grade)])
  );
}
