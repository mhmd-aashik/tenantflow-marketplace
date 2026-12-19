import "server-only";

const apiUrl = process.env.API_URL;

if (!apiUrl) {
  throw new Error("API_URL is not configured");
}

export const env = {
  apiUrl: apiUrl.replace(/\/+$/, ""),
} as const;
