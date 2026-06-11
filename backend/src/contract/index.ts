// Curated API contract — the single source of truth that the frontend's
// generated types artifact is built from. See scripts/gen-contract.ts.
import { z } from 'zod';

export { loginSchema } from '../modules/identity/dto/login.schema';
export { signupSchema } from '../modules/identity/dto/signup.schema';

// Mirrors PublicUser (User minus passwordHash) as serialized over HTTP:
// timestamps are ISO strings in JSON responses, not Date objects.
export const publicUserSchema = z.object({
  id: z.string().uuid(),
  email: z.string(),
  emailVerified: z.boolean(),
  name: z.string(),
  city: z.string().nullable(),
  bio: z.string().nullable(),
  hasPP: z.boolean(),
  energy: z.number().int(),
  createdAt: z.string(),
  updatedAt: z.string(),
});

export type PublicUserContract = z.infer<typeof publicUserSchema>;
