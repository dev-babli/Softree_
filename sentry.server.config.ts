// This file configures the initialization of Sentry on the server.
// The config you add here will be used whenever the server handles a request.
// https://docs.sentry.io/platforms/javascript/guides/nextjs/

import * as Sentry from "@sentry/nextjs";

const sentryEnabled = process.env.NODE_ENV === "production";

Sentry.init({
  dsn: "https://b20e8b19b6dc57b1f2afa851450a5605@o4511435691065344.ingest.us.sentry.io/4511435692310528",

  // Keep server cold-starts lightweight on AWS Amplify: avoid attaching node:inspector
  // (includeLocalVariables) or heavy tracing hooks during boot before port 3000 binds.
  enabled: sentryEnabled,
  tracesSampleRate: 0,
  includeLocalVariables: false,
  enableLogs: false,
  sendDefaultPii: false,
});
