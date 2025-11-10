const config = {
  clientId: import.meta.env.VITE_AUTH_AUTHORITY_CLIENT_ID,
  authority: import.meta.env.VITE_AUTH_AUTHORITY_URL,
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL,
};

// check to fail fast in development if variables are missing
if (!config.clientId || !config.authority) {
  throw new Error("Missing auth configuration in .env.local file.");
}

export default config;