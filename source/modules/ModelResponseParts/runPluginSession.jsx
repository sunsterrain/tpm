import {
  sessions,
  unavailableSessionError,
  executeInSession,
  SESSION_IDLE_TIMEOUT,
  scheduleExpiration,
} from "../ModelResponse.jsx";
import { createSession } from "./createSession.jsx";
export async function runPluginSession({
  id: o,
  name,
  untrustedCode,
  networkAccess,
  timeout = 12e4,
  session,
}) {
  let { runtime, id: m } = session;
  if (
    "string" != typeof runtime ||
    !runtime ||
    (void 0 !== m && ("string" != typeof m || !m))
  )
    throw Error(
      "A plugin session requires a valid runtime and optional session ID.",
    );
  if (!Number.isFinite(timeout) || timeout <= 0)
    throw Error("Plugin session timeout must be a positive number.");
  let h = m
    ? sessions.get(m)
    : createSession({
        runtime,
        name,
        networkAccess,
      });
  if (
    !h ||
    h.runtime !== runtime ||
    h.name !== name ||
    h.networkAccess !== networkAccess ||
    !h.sandbox.isConnected() ||
    (!h.pending && h.expiresAt <= Date.now())
  )
    throw unavailableSessionError();
  clearTimeout(h.expirationTimer);
  h.lastUsedAt = Date.now();
  h.pending += 1;
  let g = h.queue.then(async () => {
    if (sessions.get(h.id) !== h) throw unavailableSessionError();
    let s = await executeInSession({
      session: h,
      id: o,
      untrustedCode,
      timeout,
    });
    h.lastUsedAt = Date.now();
    h.expiresAt = Date.now() + SESSION_IDLE_TIMEOUT;
    return {
      ...s,
      session: {
        id: h.id,
        expires_at: new Date(h.expiresAt).toISOString(),
      },
    };
  });
  h.queue = g.catch(() => {});
  try {
    return await g;
  } finally {
    h.pending -= 1;
    h.pending || sessions.get(h.id) !== h || scheduleExpiration(h);
  }
}
