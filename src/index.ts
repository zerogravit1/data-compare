import fs from 'fs';
import path from 'path';
import { runQuery } from './db/queryRunner.js';
import { compareResults } from './compare/comparer.js';
import { AppConfig } from './types/types.js';

async function main() {
  const configPath = path.resolve('src/config/config.json');
  const config: AppConfig = JSON.parse(fs.readFileSync(configPath, 'utf8'));

  console.log('Running query comparison between two databases');
  const [rowsDb1, rowsDb2] = await Promise.all([
    runQuery(config.db1, config.query),
    runQuery(config.db2, config.query),
  ]);

  console.log(`DB1 returned ${rowsDb1.length} rows`);
  console.log(`DB2 returned ${rowsDb2.length} rows`);

  const { onlyInA, onlyInB } = compareResults(rowsDb1, rowsDb1);

  console.log('\n=== Comparison Summary ===');
  console.log(`Records only in DB1: ${onlyInA.length}`);
  console.log(`Records only in DB2: ${onlyInB.length}`);

  if (onlyInA.length || onlyInB.length) {
    fs.writeFileSync(
      'comparison-results.json',
      JSON.stringify({ onlyInDB1: onlyInA, onlyInDB2: onlyInB }, null, 2)
    );
    console.log('Differences written to comparison-results.json');
  } else {
    console.log('The results match correctly');
  }
}

main().catch(err => {
  console.error('Error during comparison', err);
  process.exit(1);
});
