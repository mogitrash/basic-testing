import { simpleCalculator, Action } from './index';

const testCases = [
  { a: 1, b: 2, action: Action.Add, expected: 3 },
  { a: 2, b: 2, action: Action.Add, expected: 4 },
  { a: 3, b: 2, action: Action.Add, expected: 5 },
  { a: 5, b: 3, action: Action.Subtract, expected: 2 },
  { a: 10, b: 4, action: Action.Subtract, expected: 6 },
  { a: 0, b: 7, action: Action.Subtract, expected: -7 },
  { a: 5, b: 3, action: Action.Multiply, expected: 15 },
  { a: 4, b: 5, action: Action.Multiply, expected: 20 },
  { a: -2, b: 6, action: Action.Multiply, expected: -12 },
  { a: 10, b: 2, action: Action.Divide, expected: 5 },
  { a: 9, b: 3, action: Action.Divide, expected: 3 },
  { a: 1, b: 4, action: Action.Divide, expected: 0.25 },
  { a: 5, b: 2, action: Action.Exponentiate, expected: 25 },
  { a: 2, b: 10, action: Action.Exponentiate, expected: 1024 },
  { a: 3, b: 0, action: Action.Exponentiate, expected: 1 },
  { a: 5, b: 3, action: 'Lol', expected: null },
  { a: 1, b: 1, action: 'nope', expected: null },
  { a: 2, b: 2, action: '', expected: null },
  { a: 'f', b: 3, action: Action.Multiply, expected: null },
  { a: 1, b: 'x', action: Action.Add, expected: null },
  { a: null, b: 1, action: Action.Divide, expected: null },
];

describe('simpleCalculator', () => {
  test.each(testCases)(
    'a=$a, b=$b, action=$action → $expected',
    ({ a, b, action, expected }) => {
      expect(simpleCalculator({ a, b, action })).toBe(expected);
    },
  );
});
