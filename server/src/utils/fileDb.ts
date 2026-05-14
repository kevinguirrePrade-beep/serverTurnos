import fs from 'fs/promises';
import path from 'path';
import { DB } from '../types';

const dbPath = path.join(__dirname, '../db/db.json');

export async function readDB(): Promise<DB> {
  const data = await fs.readFile(dbPath, 'utf-8');
  return JSON.parse(data);
}

export async function writeDB(db: DB): Promise<void> {
  await fs.writeFile(dbPath, JSON.stringify(db, null, 2));
}