import { COLLECTIONS } from '../config/constants.js';
import { getDb } from './mongo.js';

export const ensureIndexes = async () => {
  const db = getDb();
  // Protect unique fields.
  await Promise.all([
    db.collection(COLLECTIONS.USERS).createIndex({ email: 1 }, { unique: true }),
    db.collection(COLLECTIONS.SCHOOLS).createIndex({ code: 1 }, { unique: true }),
    db.collection(COLLECTIONS.CLASSROOMS).createIndex({ schoolId: 1, name: 1 }, { unique: true }),
    db.collection(COLLECTIONS.STUDENTS).createIndex({ schoolId: 1, email: 1 }, { unique: true })
  ]);
};
