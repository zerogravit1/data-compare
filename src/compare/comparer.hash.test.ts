import { compareResults } from "./comparer.js";

describe('Hashed comparison for complex data', () => {
  test('detects difference even in nested objects', () => {
    const db1 = [
      { id: 1, name: 'Alice', meta: { score: 90, active: true } },
      { id: 2, name: 'Bob', meta: { score: 75, active: false } }
    ];

    const db2 = [
      { id: 1, name: 'Alice', meta: { score: 90, active: true } },
      { id: 2, name: 'Bob', meta: { score: 76, active: false } }
    ];

    const result = compareResults(db1, db2);

    expect(result.identical).toBe(false);
    expect(result.onlyInA).toEqual([{ id: 2, name: 'Bob', meta: { score: 75, active: false } }]);
    expect(result.onlyInB).toEqual([{ id: 2, name: 'Bob', meta: { score: 76, active: false } }]);
  });

  test('treats identical deeply nested data as identical', () => {
    const db1 = [{ id: 1, user: { info: { role: 'admin', permissions: [1, 2, 3] } } }];
    const db2 = [{ id: 1, user: { info: { role: 'admin', permissions: [1, 2, 3] } } }];

    const result = compareResults(db1, db2);

    expect(result.identical).toBe(true);
  });
});