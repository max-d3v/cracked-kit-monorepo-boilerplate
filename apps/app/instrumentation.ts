import { captureRequestError } from "@sentry/nextjs";
import { registerOTel } from "@vercel/otel";
import { isObservabilityEnabled } from "@workspace/observability/server";

const SERVICE_NAME = "app";

export async function register() {
  if (process.env.NEXT_RUNTIME === "nodejs") {
    // Node-only modules: the server oRPC client and the OTel config (which
    // instruments the Drizzle client) both pull in the Postgres driver, which
    // can't load on the edge runtime. Importing them statically breaks every
    // edge route.
    await import("@workspace/rpc/orpc/orpc.server");
    const { config } = await import("@workspace/observability/app/otel-config");

    registerOTel(config);

    if (!isObservabilityEnabled) {
      return;
    }

    await import("@workspace/observability/app/sentry.server.config");
  }

  if (process.env.NEXT_RUNTIME === "edge") {
    registerOTel({ serviceName: SERVICE_NAME });

    if (!isObservabilityEnabled) {
      return;
    }

    await import("@workspace/observability/app/sentry.edge.config");
  }
}

// Safe to export unconditionally — `captureRequestError` is a no-op
// when Sentry hasn't been initialized.
export const onRequestError = captureRequestError;
