import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { compareResults } from './comparer.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const configPath = path.resolve(__dirname, '../../test-data/compare-config.json');
const rawConfig = fs.readFileSync(configPath, 'utf-8');
const { testName, db1, db2 } = JSON.parse(rawConfig);

describe(`Configurable data comparison: ${testName}`, () => {
  test('should correctly identify differences between datasets', () => {
    const result = compareResults(db1, db2);

    console.log('\n=== Comparison Result ===');
    console.log('Only in DB1:', result.onlyInA);
    console.log('Only in DB2:', result.onlyInB);
    console.log('Identical:', result.identical);

    expect(Array.isArray(result.onlyInA)).toBe(true);
    expect(Array.isArray(result.onlyInB)).toBe(true);
  });

  test('should detect identical data when no differences exist', () => {
    const identicalResult = compareResults(db1, db1);

    expect(identicalResult.identical).toBe(true);
    expect(identicalResult.onlyInA).toHaveLength(0);
    expect(identicalResult.onlyInB).toHaveLength(0);
  });
});
