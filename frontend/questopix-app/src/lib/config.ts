// Use relative path in dev so Vite proxy can avoid CORS; allow override via env.
const devApiBaseUrl =
  import.meta.env.VITE_DEV_API_BASE_URL ?? "/questopix/api";

const config = {
  clientId: import.meta.env.VITE_AUTH_AUTHORITY_CLIENT_ID,
  authority: import.meta.env.VITE_AUTH_AUTHORITY_URL,
  apiBaseUrl: devApiBaseUrl,
};

// check to fail fast in development if variables are missing
if (!config.clientId || !config.authority) {
  throw new Error("Missing auth configuration in .env.local file.");
}

export default config;
