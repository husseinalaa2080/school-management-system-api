import { MongoClient } from 'mongodb';
import { env } from '../config/env.js';

let client;
let db;

export const connectDb = async () => {
  // Reuse one Mongo client.
  client = new MongoClient(env.MONGO_URI, { ignoreUndefined: true });
  await client.connect();
  db = client.db(env.MONGO_DB);
  return db;
};

export const getDb = () => {
  if (!db) throw new Error('Database not connected');
  return db;
};

export const closeDb = async () => client?.close();
