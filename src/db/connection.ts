import oracledb from 'oracledb';
import { DbConfig } from '../types/types.js';

export async function getConnection(config: DbConfig) {
  return oracledb.getConnection(config);
}
