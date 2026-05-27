/**
 * Environment configuration.
 * `process.env` access is allowed ONLY inside the infrastructure layer.
 */
export const env = {
  appName: process.env.APP_NAME ?? "boiler plate test 4",
  nodeEnv: process.env.NODE_ENV ?? "development",
} as const;
