export interface DbConfig {
  user: string;
  password: string;
  connectString: string;
}

export interface AppConfig {
  db1: DbConfig;
  db2: DbConfig;
  query: string;
}