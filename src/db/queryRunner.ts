import { getConnection } from "./connection.js";
import { DbConfig } from "../types/types.js";
import oracledb from 'oracledb';

export async function runQuery(config: DbConfig, query: string): Promise<any[]> {
  let connection; 
  try {
    connection = await getConnection(config);
    const result = await connection.execute(query, [], { outFormat: oracledb.OUT_FORMAT_OBJECT });
    return result.rows || [];
  } finally {
    if (connection) await connection.close();
  }
}
