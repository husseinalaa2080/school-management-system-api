import { env } from '../../config/env.js';
import { ROLES } from '../../config/constants.js';
import { hashPassword } from '../../common/password.js';
import { usersRepo } from '../users/users.repo.js';

export const ensureSuperadmin = async () => {
  const exists = await usersRepo.findByEmail(env.SUPERADMIN_EMAIL);
  if (exists) return;
  const now = new Date();
  await usersRepo.insert({
    email: env.SUPERADMIN_EMAIL,
    role: ROLES.SUPERADMIN,
    passwordHash: await hashPassword(env.SUPERADMIN_PASSWORD),
    createdAt: now,
    updatedAt: now
  });
};
