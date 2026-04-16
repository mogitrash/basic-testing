import { generateLinkedList } from './index';

describe('generateLinkedList', () => {
  // Check match by expect(...).toStrictEqual(...)
  test('should generate linked list from values 1', () => {
    const list = {
      next: {
        next: {
          next: {
            next: {
              next: null,
              value: null,
            },
            value: 4,
          },
          value: 3,
        },
        value: 2,
      },
      value: 4,
    };

    expect(generateLinkedList([4, 2, 3, 4])).toStrictEqual(list);
  });

  // Check match by comparison with snapshot
  test('should generate linked list from values 2', () => {
    expect(generateLinkedList([4, 2, 3, 4])).toMatchSnapshot();
  });
});
