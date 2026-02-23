import { COLLECTIONS } from '../../config/constants.js';
import { getDb } from '../../db/mongo.js';

const col = () => getDb().collection(COLLECTIONS.CLASSROOMS);

export const classroomsRepo = {
  insert: (doc) => col().insertOne(doc),
  find: (filter = {}) => col().find(filter).toArray(),
  findById: (_id) => col().findOne({ _id }),
  updateById: (_id, update) => col().findOneAndUpdate({ _id }, { $set: update }, { returnDocument: 'after' }),
  deleteById: (_id) => col().findOneAndDelete({ _id })
};
