import "server-only";

const apiUrl = process.env.API_URL;
const appUrl = process.env.APP_URL;

if (!apiUrl) {
  throw new Error("API_URL is not configured");
}

if (!appUrl) {
  throw new Error("APP_URL is not configured");
}

export const env = {
  apiUrl: apiUrl.replace(/\/+$/, ""),
  appOrigin: new URL(appUrl).origin,
} as const;
