import { environment } from "./environments/environment";

if (!environment.apiKey || environment.apiKey === "PASTE_YOUR_IPIFY_API_KEY_HERE") {
  throw new Error(
    "IPify API key is missing. Copy src/environments/environment.example.ts to environment.ts and set apiKey.",
  );
}

export const config = {
  apiKey: environment.apiKey,
  /** Swap for a proxy origin (e.g. `/api/lookup`) to move the key server-side. */
  ipifyBaseUrl: "https://geo.ipify.org/api/v2/country,city",
} as const;
