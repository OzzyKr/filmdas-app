// Curated API contract — the single source of truth that the frontend's
// generated types artifact is built from. See scripts/gen-contract.ts.
import { z } from 'zod';

import type { PublicUser } from '../modules/identity/auth.service';

export { loginSchema } from '../modules/identity/dto/login.schema';
export { signupSchema } from '../modules/identity/dto/signup.schema';

// Mirrors PublicUser (User minus passwordHash) as serialized over HTTP:
// timestamps are ISO strings in JSON responses, not Date objects.
export const publicUserSchema = z.object({
  id: z.uuid(),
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

// typecheck fails here if the users table and the contract drift apart
type Serialized<T> = { [K in keyof T]: T[K] extends Date ? string : T[K] };
type Exact<A, B> = [A] extends [B] ? ([B] extends [A] ? true : never) : never;
const _contractMatchesDb: Exact<Serialized<PublicUser>, PublicUserContract> = true;
