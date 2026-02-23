import { COLLECTIONS } from '../../config/constants.js';
import { getDb } from '../../db/mongo.js';

const col = () => getDb().collection(COLLECTIONS.USERS);

export const usersRepo = {
  insert: (doc) => col().insertOne(doc),
  findByEmail: (email) => col().findOne({ email }),
  findById: (_id) => col().findOne({ _id }),
  findSchoolAdmins: (schoolId) => col().find({ role: 'school_admin', schoolId }).toArray(),
  findAllSchoolAdmins: () => col().find({ role: 'school_admin' }).toArray(),
  updateById: (_id, update) => col().findOneAndUpdate({ _id }, { $set: update }, { returnDocument: 'after' }),
  deleteById: (_id) => col().findOneAndDelete({ _id })
};
