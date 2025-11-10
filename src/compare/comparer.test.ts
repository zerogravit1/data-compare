import { compareResults } from './comparer.js';

describe('compareResults', () => {
  test('detects differences', () => {
    const db1 = [{ id: 1, name: 'Alice' }, { id: 2, name: 'Bob' }];
    const db2 = [{ id: 1, name: 'Alice' }, { id: 3, name: 'Charlie' }];

    const { onlyInA, onlyInB } = compareResults(db1, db2);

    expect(onlyInA).toEqual([{ id: 2, name: 'Bob' }]);
    expect(onlyInB).toEqual([{ id: 3, name: 'Charlie' }]);
  });

  test('detects differences out of order', () => {
    const db1 = [{ id: 2, name: 'Bob' }, { id: 1, name: 'Alice' }];
    const db2 = [{ id: 1, name: 'Alice' }, { id: 3, name: 'Charlie' }];

    const { onlyInA, onlyInB } = compareResults(db1, db2);

    expect(onlyInA).toEqual([{ id: 2, name: 'Bob' }]);
    expect(onlyInB).toEqual([{ id: 3, name: 'Charlie' }]);
  });

  test('returns empty arrays when identical', () => {
    const db1 = [{ id: 1, name: 'Alice' }];
    const db2 = [{ id: 1, name: 'Alice' }];
    const result = compareResults(db1, db2);

    expect(result.onlyInA).toHaveLength(0);
    expect(result.onlyInB).toHaveLength(0);
  });
});
