/**
 * The environment variables this module uses, shown on the `/environment` page.
 * Set `secret: true` for a value that must never be shown.
 */
const env = [
  {
    key: 'REDDIT_CLIENT_ID',
    description: 'Client id of the Reddit application.',
  },
  {
    key: 'REDDIT_CLIENT_SECRET',
    description: 'Client secret of the Reddit application.',
    secret: true,
  },
  {
    key: 'X_CLIENT_ID',
    description: 'Client id of the X application.',
  },
  {
    key: 'X_CLIENT_SECRET',
    description: 'Client secret of the X application.',
    secret: true,
  },
  {
    key: 'X_BEARER_TOKEN',
    description: 'X application token, used for accounts that have no token of their own.',
    secret: true,
  },
  {
    key: 'APP_DATA_ROOT',
    description: 'Root folder for application data and CDN content that the server reads and writes. REACTORY_DATA is used when this is not set.',
  },
  {
    key: 'REACTORY_SERVER',
    description: 'Root folder of the Reactory server project. Uses the process working directory when not set.',
  },
  {
    key: 'GOOGLE_AI_API_URL',
    description: 'Base URL of the Google AI API.',
  },
  {
    key: 'GOOGLE_AI_STUDIO_API_KEY',
    description: 'Google AI Studio API key used by the AI agents.',
    secret: true,
  },
  {
    key: 'GOOGLE_AI_STUDIO_PROJECT_ID',
    description: 'Google Cloud project id used with Google AI Studio.',
  },
  {
    key: 'GOOGLE_AI_STUDIO_MODEL_ID',
    description: 'Gemini model the AI agents use.',
    defaultValue: 'gemini-2.5-pro',
  },
];

export default env;
