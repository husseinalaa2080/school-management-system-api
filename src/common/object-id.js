import { ObjectId } from 'mongodb';
import { badRequest } from './http-error.js';

export const toObjectId = (id, field = 'id') => {
  if (!ObjectId.isValid(id)) throw badRequest(`Invalid ${field}`);
  return new ObjectId(id);
};
