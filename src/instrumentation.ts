let serverSentryInitPromise: Promise<unknown> | null = null;

function ensureServerSentryInitialized() {
  if (!serverSentryInitPromise) {
    serverSentryInitPromise = import("../sentry.server.config");
  }
  return serverSentryInitPromise;
}

export async function register() {
  // Sentry adds large compile/runtime cost in local `next dev`.
  if (process.env.NODE_ENV !== "production") return;

  if (process.env.NEXT_RUNTIME === "nodejs") {
    // Defer heavy Sentry/OpenTelemetry loading until after port 3000 binds
    // so Amplify Compute passes its cold-start health check reliably.
    const timer = setTimeout(() => {
      void ensureServerSentryInitialized();
    }, 1500);
    if (typeof timer === "object" && "unref" in timer) {
      timer.unref();
    }
    return;
  }

  if (process.env.NEXT_RUNTIME === "edge") {
    await import("../sentry.edge.config");
  }
}

export async function onRequestError(
  ...args: Parameters<
    NonNullable<typeof import("@sentry/nextjs")["captureRequestError"]>
  >
) {
  if (process.env.NODE_ENV !== "production") return;
  await ensureServerSentryInitialized();
  const Sentry = await import("@sentry/nextjs");
  return Sentry.captureRequestError(...args);
}
