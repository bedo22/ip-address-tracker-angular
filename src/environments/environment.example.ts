// Copy this file to environment.ts (same folder) and paste your IPify API key.
// environment.ts is gitignored on purpose: the key is public-by-design (ADR-0001 in the
// React repo) but kept out of git history so it can be rotated. Production builds use
// environment.prod.ts generated in CI from the IPIFY_API_KEY secret (fileReplacements).
export const environment = {
  apiKey: 'PASTE_YOUR_IPIFY_API_KEY_HERE' as string,
} as const;
