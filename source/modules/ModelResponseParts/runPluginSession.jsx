import {
  sessions,
  unavailableSessionError,
  executeInSession,
  SESSION_IDLE_TIMEOUT,
  scheduleExpiration,
} from "../ModelResponse.jsx";
import { createSession } from "./createSession.jsx";
export async function runPluginSession({
  id: id,
  name,
  untrustedCode,
  networkAccess,
  timeout = 12e4,
  session,
}) {
  let { runtime, id: id2 } = session;
  if (
    typeof runtime != "string" ||
    !runtime ||
    (id2 !== undefined && (typeof id2 != "string" || !id2))
  )
    throw Error(
      "A plugin session requires a valid runtime and optional session ID.",
    );
  if (!Number.isFinite(timeout) || timeout <= 0)
    throw Error("Plugin session timeout must be a positive number.");
  let value = id2
    ? sessions.get(id2)
    : createSession({
        runtime,
        name,
        networkAccess,
      });
  if (
    !value ||
    value.runtime !== runtime ||
    value.name !== name ||
    value.networkAccess !== networkAccess ||
    !value.sandbox.isConnected() ||
    (!value.pending && value.expiresAt <= Date.now())
  )
    throw unavailableSessionError();
  clearTimeout(value.expirationTimer);
  value.lastUsedAt = Date.now();
  value.pending += 1;
  let promise = value.queue.then(async () => {
    if (sessions.get(value.id) !== value) throw unavailableSessionError();
    let executeInSessionResult = await executeInSession({
      session: value,
      id: id,
      untrustedCode,
      timeout,
    });
    value.lastUsedAt = Date.now();
    value.expiresAt = Date.now() + SESSION_IDLE_TIMEOUT;
    return {
      ...executeInSessionResult,
      session: {
        id: value.id,
        expires_at: new Date(value.expiresAt).toISOString(),
      },
    };
  });
  value.queue = promise.catch(() => {});
  try {
    return await promise;
  } finally {
    value.pending -= 1;
    value.pending ||
      sessions.get(value.id) !== value ||
      scheduleExpiration(value);
  }
}
