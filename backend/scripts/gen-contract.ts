// Generates the frontend's dependency-free API contract types from the
// backend Zod schemas (the single source of truth in src/contract).
//
//   npm run contract:gen     regenerate and write the artifact
//   npm run contract:check   fail if the committed artifact is stale (CI)

import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';

import { compile } from 'json-schema-to-typescript';
import { z } from 'zod';

import { loginSchema, publicUserSchema, signupSchema } from '../src/contract';

const OUT = join(__dirname, '../../frontend/src/contract/api-contract.ts');

const BANNER = `// AUTO-GENERATED — do not edit by hand.
// Source: backend/src/contract. Regenerate with \`npm run contract:gen\` (backend/).
`;

const ENVELOPES = `export interface LoginResponse {
  user: PublicUser;
  token: string;
}

export interface SignupResponse {
  user: PublicUser;
}

export interface ValidationError {
  message: string;
  errors: { path: (string | number)[]; message: string }[];
}

export interface MessageError {
  message: string;
}
`;

// Zod string refinements (regex/min/length/format) over-encode as JSON Schema
// `allOf`/`pattern` noise, which json-schema-to-typescript mangles into
// intersections. The contract only needs structural types, so collapse any
// primitive-typed node to its bare type.
function sanitize(node: unknown): unknown {
  if (Array.isArray(node)) return node.map(sanitize);
  if (!node || typeof node !== 'object') return node;
  const obj = node as Record<string, unknown>;
  if (
    typeof obj.type === 'string' &&
    ['string', 'number', 'integer', 'boolean'].includes(obj.type)
  ) {
    const bare: Record<string, unknown> = { type: obj.type };
    if (obj.enum) bare.enum = obj.enum;
    return bare;
  }
  const out: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(obj)) out[k] = sanitize(v);
  return out;
}

async function build(): Promise<string> {
  const schemas: [string, z.ZodTypeAny][] = [
    ['PublicUser', publicUserSchema],
    ['LoginRequest', loginSchema],
    ['SignupRequest', signupSchema],
  ];

  const blocks: string[] = [];
  for (const [name, schema] of schemas) {
    const json = sanitize(z.toJSONSchema(schema)) as Record<string, unknown>;
    delete json.$schema;
    const ts = await compile(json as never, name, {
      bannerComment: '',
      additionalProperties: false,
      style: { singleQuote: true, trailingComma: 'all' },
    });
    blocks.push(ts.trim());
  }

  return `${BANNER}\n${blocks.join('\n\n')}\n\n${ENVELOPES}`;
}

async function main(): Promise<void> {
  const content = await build();
  const check = process.argv.includes('--check');

  if (check) {
    const existing = existsSync(OUT) ? readFileSync(OUT, 'utf8') : '';
    if (existing !== content) {
      console.error(
        '✖ frontend/src/contract/api-contract.ts is stale.\n' +
          '  Run `npm run contract:gen` in backend/ and commit the result.',
      );
      process.exit(1);
    }
    console.log('✓ api-contract.ts is up to date.');
    return;
  }

  mkdirSync(dirname(OUT), { recursive: true });
  writeFileSync(OUT, content);
  console.log(`✓ wrote ${OUT}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
