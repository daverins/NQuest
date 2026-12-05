import type { NurseryPlaygroundId } from '../types/quest';

export type NurseryIconItem =
  | 'apple'
  | 'banana'
  | 'orange'
  | 'strawberry'
  | 'butterfly'
  | 'duck'
  | 'fish'
  | 'ladybug'
  | 'star';

export type NurseryShapeKind = 'circle' | 'square' | 'triangle' | 'star' | 'heart';

export type NurseryVisual =
  | { kind: 'count'; item: NurseryIconItem; count: number }
  | { kind: 'add'; item: NurseryIconItem; left: number; right: number }
  | {
      kind: 'shape-pick';
      shape: NurseryShapeKind;
      colorHex: string;
      size?: 'big' | 'small';
    }
  | {
      kind: 'size-compare';
      shape: NurseryShapeKind;
      colorHex: string;
      highlight: 'big' | 'small';
    }
  | {
      kind: 'pattern';
      sequence: Array<{ shape: NurseryShapeKind; colorHex: string; label: string }>;
    };

export interface NurseryChoice {
  value: string;
  label: string;
  colorClass: string;
  shapePreview?: { shape: NurseryShapeKind; colorHex: string };
}

export interface NurseryQuestion {
  id: string;
  prompt: string;
  spokenPrompt: string;
  visual: NurseryVisual;
  choices: [NurseryChoice, NurseryChoice, NurseryChoice];
  correctValue: string;
  hint: string;
  celebration: string;
}

export interface NurseryPlayground {
  id: NurseryPlaygroundId;
  order: number;
  title: string;
  subtitle: string;
  icon: string;
  bgColorClass: string;
  badgeText: string;
  questions: NurseryQuestion[];
}

export const NURSERY_PLAYGROUNDS: NurseryPlayground[] = [
  {
    id: 'fruits',
    order: 1,
    title: 'Counting Fruits',
    subtitle: 'Count sweet fruits from 1 to 5',
    icon: 'nutrition',
    bgColorClass: 'bg-[#FF6B6B]',
    badgeText: 'Numbers 1–5',
    questions: [
      {
        id: 'nur-fruit-1',
        prompt: 'How many red apples can you count?',
        spokenPrompt: 'How many red apples can you count?',
        visual: { kind: 'count', item: 'apple', count: 3 },
        choices: [
          { value: '2', label: '2', colorClass: 'bg-[#FF6B6B]' },
          { value: '3', label: '3', colorClass: 'bg-[#4ECDC4]' },
          { value: '4', label: '4', colorClass: 'bg-[#FFCA3A]' },
        ],
        correctValue: '3',
        hint: 'Point to each red apple one by one: 1, 2, 3!',
        celebration: 'Yummy! 1, 2, 3 red apples!',
      },
      {
        id: 'nur-fruit-2',
        prompt: 'Count the yellow bananas!',
        spokenPrompt: 'Count the yellow bananas! How many are there?',
        visual: { kind: 'count', item: 'banana', count: 2 },
        choices: [
          { value: '1', label: '1', colorClass: 'bg-[#FFCA3A]' },
          { value: '2', label: '2', colorClass: 'bg-[#8AC926]' },
          { value: '5', label: '5', colorClass: 'bg-[#4CC9F0]' },
        ],
        correctValue: '2',
        hint: 'Count slowly with your finger: 1, 2 bananas!',
        celebration: 'Hooray! There are 2 sweet bananas!',
      },
      {
        id: 'nur-fruit-3',
        prompt: 'How many juicy oranges are here?',
        spokenPrompt: 'How many juicy oranges are here?',
        visual: { kind: 'count', item: 'orange', count: 5 },
        choices: [
          { value: '3', label: '3', colorClass: 'bg-[#FF9F1C]' },
          { value: '4', label: '4', colorClass: 'bg-[#9B5DE5]' },
          { value: '5', label: '5', colorClass: 'bg-[#2EC4B6]' },
        ],
        correctValue: '5',
        hint: 'Count all the oranges: 1, 2, 3, 4, 5 — just like the fingers on one hand!',
        celebration: 'High five! 5 juicy oranges!',
      },
      {
        id: 'nur-fruit-4',
        prompt: 'How many pink strawberries do you see?',
        spokenPrompt: 'How many pink strawberries do you see?',
        visual: { kind: 'count', item: 'strawberry', count: 4 },
        choices: [
          { value: '4', label: '4', colorClass: 'bg-[#F15BB5]' },
          { value: '2', label: '2', colorClass: 'bg-[#00BBF9]' },
          { value: '3', label: '3', colorClass: 'bg-[#8AC926]' },
        ],
        correctValue: '4',
        hint: 'Touch each strawberry: 1, 2, 3, 4!',
        celebration: 'Super counting! 4 strawberries!',
      },
      {
        id: 'nur-fruit-5',
        prompt: 'Count the shiny apple!',
        spokenPrompt: 'How many shiny apples are on the screen?',
        visual: { kind: 'count', item: 'apple', count: 1 },
        choices: [
          { value: '1', label: '1', colorClass: 'bg-[#FF6B6B]' },
          { value: '2', label: '2', colorClass: 'bg-[#FFCA3A]' },
          { value: '3', label: '3', colorClass: 'bg-[#4CC9F0]' },
        ],
        correctValue: '1',
        hint: 'There is just one big shiny apple!',
        celebration: 'Brilliant! Just 1 shiny apple!',
      },
    ],
  },
  {
    id: 'animals',
    order: 2,
    title: 'Happy Animals',
    subtitle: 'Count friendly animals up to 10',
    icon: 'flutter_dash',
    bgColorClass: 'bg-[#1EA7FD]',
    badgeText: 'Numbers 1–10',
    questions: [
      {
        id: 'nur-ani-1',
        prompt: 'How many little yellow ducks are swimming?',
        spokenPrompt: 'How many little yellow ducks are swimming?',
        visual: { kind: 'count', item: 'duck', count: 6 },
        choices: [
          { value: '5', label: '5', colorClass: 'bg-[#FFCA3A]' },
          { value: '6', label: '6', colorClass: 'bg-[#4CC9F0]' },
          { value: '8', label: '8', colorClass: 'bg-[#FF6B6B]' },
        ],
        correctValue: '6',
        hint: 'Count the top row (3) and the bottom row (3): 1, 2, 3, 4, 5, 6!',
        celebration: 'Quack, quack! 6 happy ducks!',
      },
      {
        id: 'nur-ani-2',
        prompt: 'Count Mimi’s butterfly friends!',
        spokenPrompt: 'Count Mimi the butterfly and her friends! How many butterflies?',
        visual: { kind: 'count', item: 'butterfly', count: 7 },
        choices: [
          { value: '6', label: '6', colorClass: 'bg-[#9B5DE5]' },
          { value: '7', label: '7', colorClass: 'bg-[#F15BB5]' },
          { value: '9', label: '9', colorClass: 'bg-[#2EC4B6]' },
        ],
        correctValue: '7',
        hint: 'Tap each butterfly carefully: 1, 2, 3, 4, 5, 6, 7!',
        celebration: 'Flutter-tastic! 7 butterflies!',
      },
      {
        id: 'nur-ani-3',
        prompt: 'How many blue fish are splashing?',
        spokenPrompt: 'How many blue fish are splashing in the water?',
        visual: { kind: 'count', item: 'fish', count: 8 },
        choices: [
          { value: '7', label: '7', colorClass: 'bg-[#00BBF9]' },
          { value: '8', label: '8', colorClass: 'bg-[#8AC926]' },
          { value: '10', label: '10', colorClass: 'bg-[#FF9F1C]' },
        ],
        correctValue: '8',
        hint: 'There are 4 fish on top and 4 fish below: 4 and 4 make 8!',
        celebration: 'Splash! 8 happy blue fish!',
      },
      {
        id: 'nur-ani-4',
        prompt: 'Count the spotted red ladybugs!',
        spokenPrompt: 'Count the spotted red ladybugs! How many are there?',
        visual: { kind: 'count', item: 'ladybug', count: 9 },
        choices: [
          { value: '8', label: '8', colorClass: 'bg-[#FF6B6B]' },
          { value: '9', label: '9', colorClass: 'bg-[#FFCA3A]' },
          { value: '6', label: '6', colorClass: 'bg-[#9B5DE5]' },
        ],
        correctValue: '9',
        hint: 'Count every ladybug slowly: 1, 2, 3, 4, 5, 6, 7, 8, 9!',
        celebration: 'Amazing! 9 spotted ladybugs!',
      },
      {
        id: 'nur-ani-5',
        prompt: 'How many golden stars are shining?',
        spokenPrompt: 'How many golden stars are shining in the sky?',
        visual: { kind: 'count', item: 'star', count: 10 },
        choices: [
          { value: '8', label: '8', colorClass: 'bg-[#4CC9F0]' },
          { value: '9', label: '9', colorClass: 'bg-[#F15BB5]' },
          { value: '10', label: '10', colorClass: 'bg-[#FFCA3A]' },
        ],
        correctValue: '10',
        hint: '5 stars on top and 5 stars below make 10 — like all your fingers!',
        celebration: 'Superstar! 10 shining golden stars!',
      },
    ],
  },
  {
    id: 'shapes',
    order: 3,
    title: 'Big & Small Shapes',
    subtitle: 'Spot circles, squares, triangles & stars',
    icon: 'category',
    bgColorClass: 'bg-[#9B5DE5]',
    badgeText: 'Shapes & Sizes',
    questions: [
      {
        id: 'nur-shp-1',
        prompt: 'What shape is this round sunny shape?',
        spokenPrompt: 'What shape is this round sunny shape?',
        visual: { kind: 'shape-pick', shape: 'circle', colorHex: '#FFCA3A' },
        choices: [
          { value: 'Circle', label: 'Circle', colorClass: 'bg-[#FFCA3A]' },
          { value: 'Square', label: 'Square', colorClass: 'bg-[#4CC9F0]' },
          { value: 'Triangle', label: 'Triangle', colorClass: 'bg-[#FF6B6B]' },
        ],
        correctValue: 'Circle',
        hint: 'It goes round and round with no pointy corners — that is a Circle!',
        celebration: 'Yes! A round Circle!',
      },
      {
        id: 'nur-shp-2',
        prompt: 'This shape has 3 pointy corners. What is it?',
        spokenPrompt: 'This shape has 3 pointy corners. What shape is it?',
        visual: { kind: 'shape-pick', shape: 'triangle', colorHex: '#FF6B6B' },
        choices: [
          { value: 'Circle', label: 'Circle', colorClass: 'bg-[#2EC4B6]' },
          { value: 'Triangle', label: 'Triangle', colorClass: 'bg-[#FF6B6B]' },
          { value: 'Star', label: 'Star', colorClass: 'bg-[#9B5DE5]' },
        ],
        correctValue: 'Triangle',
        hint: 'Count its 3 sides: 1, 2, 3 — Tri means three: Triangle!',
        celebration: 'Awesome! A 3-sided Triangle!',
      },
      {
        id: 'nur-shp-3',
        prompt: 'This box shape has 4 equal sides. What is it?',
        spokenPrompt: 'This box shape has 4 equal sides. What shape is it?',
        visual: { kind: 'shape-pick', shape: 'square', colorHex: '#4CC9F0' },
        choices: [
          { value: 'Square', label: 'Square', colorClass: 'bg-[#4CC9F0]' },
          { value: 'Heart', label: 'Heart', colorClass: 'bg-[#F15BB5]' },
          { value: 'Circle', label: 'Circle', colorClass: 'bg-[#8AC926]' },
        ],
        correctValue: 'Square',
        hint: 'All 4 sides are the exact same length — it is a Square!',
        celebration: 'Spot on! That is a Square!',
      },
      {
        id: 'nur-shp-4',
        prompt: 'Which star is circled — the BIG one or the SMALL one?',
        spokenPrompt: 'Look at the two stars. Is the circled star BIG or SMALL?',
        visual: { kind: 'size-compare', shape: 'star', colorHex: '#FFB703', highlight: 'big' },
        choices: [
          { value: 'BIG', label: 'BIG', colorClass: 'bg-[#8AC926]' },
          { value: 'SMALL', label: 'SMALL', colorClass: 'bg-[#9B5DE5]' },
          { value: 'SAME', label: 'SAME', colorClass: 'bg-[#FF9F1C]' },
        ],
        correctValue: 'BIG',
        hint: 'Compare the two stars — the circled star is much bigger!',
        celebration: 'Yay! That is the BIG star!',
      },
      {
        id: 'nur-shp-5',
        prompt: 'What sweet pink shape is this?',
        spokenPrompt: 'What sweet pink shape is this?',
        visual: { kind: 'shape-pick', shape: 'heart', colorHex: '#F15BB5' },
        choices: [
          { value: 'Square', label: 'Square', colorClass: 'bg-[#4CC9F0]' },
          { value: 'Heart', label: 'Heart', colorClass: 'bg-[#F15BB5]' },
          { value: 'Triangle', label: 'Triangle', colorClass: 'bg-[#FFCA3A]' },
        ],
        correctValue: 'Heart',
        hint: 'We draw this lovely shape to show love — it is a Heart!',
        celebration: 'Lovely! That is a pink Heart!',
      },
    ],
  },
  {
    id: 'patterns',
    order: 4,
    title: 'Colourful Patterns',
    subtitle: 'Guess what comes next in the pattern!',
    icon: 'palette',
    bgColorClass: 'bg-[#F59E0B]',
    badgeText: 'Fun Patterns',
    questions: [
      {
        id: 'nur-pat-1',
        prompt: 'Red, Blue, Red, Blue... what comes next?',
        spokenPrompt: 'Red circle, blue circle, red circle, blue circle. What colour comes next?',
        visual: {
          kind: 'pattern',
          sequence: [
            { shape: 'circle', colorHex: '#FF595E', label: 'Red' },
            { shape: 'circle', colorHex: '#1982C4', label: 'Blue' },
            { shape: 'circle', colorHex: '#FF595E', label: 'Red' },
            { shape: 'circle', colorHex: '#1982C4', label: 'Blue' },
          ],
        },
        choices: [
          {
            value: 'Red',
            label: 'Red',
            colorClass: 'bg-[#FF595E]',
            shapePreview: { shape: 'circle', colorHex: '#FF595E' },
          },
          {
            value: 'Blue',
            label: 'Blue',
            colorClass: 'bg-[#1982C4]',
            shapePreview: { shape: 'circle', colorHex: '#1982C4' },
          },
          {
            value: 'Green',
            label: 'Green',
            colorClass: 'bg-[#8AC926]',
            shapePreview: { shape: 'circle', colorHex: '#8AC926' },
          },
        ],
        correctValue: 'Red',
        hint: 'Say the colours out loud: Red, Blue, Red, Blue, ... RED!',
        celebration: 'Clever! Red comes next!',
      },
      {
        id: 'nur-pat-2',
        prompt: 'Star, Heart, Star, Heart... what comes next?',
        spokenPrompt: 'Star, heart, star, heart. Which shape comes next?',
        visual: {
          kind: 'pattern',
          sequence: [
            { shape: 'star', colorHex: '#FFCA3A', label: 'Star' },
            { shape: 'heart', colorHex: '#F15BB5', label: 'Heart' },
            { shape: 'star', colorHex: '#FFCA3A', label: 'Star' },
            { shape: 'heart', colorHex: '#F15BB5', label: 'Heart' },
          ],
        },
        choices: [
          {
            value: 'Heart',
            label: 'Heart',
            colorClass: 'bg-[#F15BB5]',
            shapePreview: { shape: 'heart', colorHex: '#F15BB5' },
          },
          {
            value: 'Star',
            label: 'Star',
            colorClass: 'bg-[#FFCA3A]',
            shapePreview: { shape: 'star', colorHex: '#FFCA3A' },
          },
          {
            value: 'Square',
            label: 'Square',
            colorClass: 'bg-[#4CC9F0]',
            shapePreview: { shape: 'square', colorHex: '#4CC9F0' },
          },
        ],
        correctValue: 'Star',
        hint: 'After every Heart comes a golden Star!',
        celebration: 'Yes! Star comes next!',
      },
      {
        id: 'nur-pat-3',
        prompt: 'Green, Yellow, Green, Yellow... what comes next?',
        spokenPrompt: 'Green square, yellow square, green square, yellow square. What comes next?',
        visual: {
          kind: 'pattern',
          sequence: [
            { shape: 'square', colorHex: '#8AC926', label: 'Green' },
            { shape: 'square', colorHex: '#FFCA3A', label: 'Yellow' },
            { shape: 'square', colorHex: '#8AC926', label: 'Green' },
            { shape: 'square', colorHex: '#FFCA3A', label: 'Yellow' },
          ],
        },
        choices: [
          {
            value: 'Purple',
            label: 'Purple',
            colorClass: 'bg-[#9B5DE5]',
            shapePreview: { shape: 'square', colorHex: '#9B5DE5' },
          },
          {
            value: 'Yellow',
            label: 'Yellow',
            colorClass: 'bg-[#FFCA3A]',
            shapePreview: { shape: 'square', colorHex: '#FFCA3A' },
          },
          {
            value: 'Green',
            label: 'Green',
            colorClass: 'bg-[#8AC926]',
            shapePreview: { shape: 'square', colorHex: '#8AC926' },
          },
        ],
        correctValue: 'Green',
        hint: 'Chant the rhythm: Green, Yellow, Green, Yellow, GREEN!',
        celebration: 'Woohoo! Green square comes next!',
      },
      {
        id: 'nur-pat-4',
        prompt: 'Triangle, Circle, Triangle, Circle... what comes next?',
        spokenPrompt: 'Triangle, circle, triangle, circle. What shape comes next?',
        visual: {
          kind: 'pattern',
          sequence: [
            { shape: 'triangle', colorHex: '#FF9F1C', label: 'Triangle' },
            { shape: 'circle', colorHex: '#9B5DE5', label: 'Circle' },
            { shape: 'triangle', colorHex: '#FF9F1C', label: 'Triangle' },
            { shape: 'circle', colorHex: '#9B5DE5', label: 'Circle' },
          ],
        },
        choices: [
          {
            value: 'Triangle',
            label: 'Triangle',
            colorClass: 'bg-[#FF9F1C]',
            shapePreview: { shape: 'triangle', colorHex: '#FF9F1C' },
          },
          {
            value: 'Circle',
            label: 'Circle',
            colorClass: 'bg-[#9B5DE5]',
            shapePreview: { shape: 'circle', colorHex: '#9B5DE5' },
          },
          {
            value: 'Star',
            label: 'Star',
            colorClass: 'bg-[#FFCA3A]',
            shapePreview: { shape: 'star', colorHex: '#FFCA3A' },
          },
        ],
        correctValue: 'Triangle',
        hint: 'After the purple Circle, it goes back to the orange Triangle!',
        celebration: 'Spot on! Orange Triangle!',
      },
      {
        id: 'nur-pat-5',
        prompt: 'Pink, Pink, Blue, Pink, Pink... what comes next?',
        spokenPrompt: 'Pink, pink, blue, pink, pink. What colour comes next?',
        visual: {
          kind: 'pattern',
          sequence: [
            { shape: 'heart', colorHex: '#F15BB5', label: 'Pink' },
            { shape: 'heart', colorHex: '#F15BB5', label: 'Pink' },
            { shape: 'heart', colorHex: '#00BBF9', label: 'Blue' },
            { shape: 'heart', colorHex: '#F15BB5', label: 'Pink' },
            { shape: 'heart', colorHex: '#F15BB5', label: 'Pink' },
          ],
        },
        choices: [
          {
            value: 'Pink',
            label: 'Pink',
            colorClass: 'bg-[#F15BB5]',
            shapePreview: { shape: 'heart', colorHex: '#F15BB5' },
          },
          {
            value: 'Blue',
            label: 'Blue',
            colorClass: 'bg-[#00BBF9]',
            shapePreview: { shape: 'heart', colorHex: '#00BBF9' },
          },
          {
            value: 'Yellow',
            label: 'Yellow',
            colorClass: 'bg-[#FFCA3A]',
            shapePreview: { shape: 'heart', colorHex: '#FFCA3A' },
          },
        ],
        correctValue: 'Blue',
        hint: 'Two Pinks, then one Blue! We just had two Pinks, so next is Blue!',
        celebration: 'Pattern master! Blue comes next!',
      },
    ],
  },
  {
    id: 'adding',
    order: 5,
    title: 'Little Adding',
    subtitle: 'Put two little fruit groups together!',
    icon: 'add_circle',
    bgColorClass: 'bg-[#10B981]',
    badgeText: 'Adding 1–5',
    questions: [
      {
        id: 'nur-add-1',
        prompt: '1 apple + 1 apple = how many apples?',
        spokenPrompt: 'One apple plus one apple equals how many apples altogether?',
        visual: { kind: 'add', item: 'apple', left: 1, right: 1 },
        choices: [
          { value: '1', label: '1', colorClass: 'bg-[#FFCA3A]' },
          { value: '2', label: '2', colorClass: 'bg-[#8AC926]' },
          { value: '3', label: '3', colorClass: 'bg-[#4CC9F0]' },
        ],
        correctValue: '2',
        hint: 'Count both apples together: 1, 2!',
        celebration: 'Yay! 1 + 1 = 2 apples!',
      },
      {
        id: 'nur-add-2',
        prompt: '2 bananas + 1 banana = how many bananas?',
        spokenPrompt: 'Two bananas plus one banana equals how many bananas altogether?',
        visual: { kind: 'add', item: 'banana', left: 2, right: 1 },
        choices: [
          { value: '2', label: '2', colorClass: 'bg-[#FF9F1C]' },
          { value: '3', label: '3', colorClass: 'bg-[#2EC4B6]' },
          { value: '4', label: '4', colorClass: 'bg-[#9B5DE5]' },
        ],
        correctValue: '3',
        hint: 'Count all the bananas: 1, 2, ... and 1 more makes 3!',
        celebration: 'Great job! 2 + 1 = 3 bananas!',
      },
      {
        id: 'nur-add-3',
        prompt: '2 oranges + 2 oranges = how many oranges?',
        spokenPrompt: 'Two oranges plus two oranges equals how many oranges altogether?',
        visual: { kind: 'add', item: 'orange', left: 2, right: 2 },
        choices: [
          { value: '3', label: '3', colorClass: 'bg-[#FF6B6B]' },
          { value: '4', label: '4', colorClass: 'bg-[#FFCA3A]' },
          { value: '5', label: '5', colorClass: 'bg-[#4CC9F0]' },
        ],
        correctValue: '4',
        hint: 'Count all the oranges together: 1, 2, 3, 4!',
        celebration: 'Brilliant! 2 + 2 = 4 oranges!',
      },
      {
        id: 'nur-add-4',
        prompt: '3 strawberries + 2 strawberries = how many?',
        spokenPrompt: 'Three strawberries plus two strawberries equals how many altogether?',
        visual: { kind: 'add', item: 'strawberry', left: 3, right: 2 },
        choices: [
          { value: '4', label: '4', colorClass: 'bg-[#9B5DE5]' },
          { value: '5', label: '5', colorClass: 'bg-[#F15BB5]' },
          { value: '3', label: '3', colorClass: 'bg-[#8AC926]' },
        ],
        correctValue: '5',
        hint: 'Count the first 3 strawberries, then 4, 5!',
        celebration: 'High five! 3 + 2 = 5 strawberries!',
      },
      {
        id: 'nur-add-5',
        prompt: '3 butterflies + 1 butterfly = how many?',
        spokenPrompt: 'Three butterflies plus one butterfly equals how many butterflies?',
        visual: { kind: 'add', item: 'butterfly', left: 3, right: 1 },
        choices: [
          { value: '4', label: '4', colorClass: 'bg-[#2EC4B6]' },
          { value: '5', label: '5', colorClass: 'bg-[#FF9F1C]' },
          { value: '2', label: '2', colorClass: 'bg-[#FF6B6B]' },
        ],
        correctValue: '4',
        hint: 'Start at 3 butterflies and count 1 more: 4!',
        celebration: 'Amazing! 3 + 1 = 4 happy butterflies!',
      },
    ],
  },
];

export function getNurseryPlaygroundById(id: NurseryPlaygroundId): NurseryPlayground {
  return NURSERY_PLAYGROUNDS.find((p) => p.id === id) ?? NURSERY_PLAYGROUNDS[0];
}
