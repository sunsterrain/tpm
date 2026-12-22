import {
  sessions,
  unavailableSessionError,
  executeInSession,
  SESSION_IDLE_TIMEOUT,
  scheduleExpiration,
} from "../ModelResponse.jsx";
import { createSession } from "./createSession.jsx";
export async function runPluginSession({
  id,
  name,
  untrustedCode,
  networkAccess,
  timeout = 12e4,
  session,
}) {
  const { runtime, id: sessionID } = session;
  if (
    typeof runtime != "string" ||
    !runtime ||
    (sessionID !== undefined && (typeof sessionID != "string" || !sessionID))
  )
    throw Error(
      "A plugin session requires a valid runtime and optional session ID.",
    );
  if (!Number.isFinite(timeout) || timeout <= 0)
    throw Error("Plugin session timeout must be a positive number.");
  const session2 = sessionID
    ? sessions.get(sessionID)
    : createSession({
        runtime,
        name,
        networkAccess,
      });
  if (
    !session2 ||
    session2.runtime !== runtime ||
    session2.name !== name ||
    session2.networkAccess !== networkAccess ||
    !session2.sandbox.isConnected() ||
    (!session2.pending && session2.expiresAt <= Date.now())
  )
    throw unavailableSessionError();
  clearTimeout(session2.expirationTimer);
  session2.lastUsedAt = Date.now();
  session2.pending += 1;
  const promise = session2.queue.then(async () => {
    if (sessions.get(session2.id) !== session2) throw unavailableSessionError();
    const executeInSessionResult = await executeInSession({
      session: session2,
      id,
      untrustedCode,
      timeout,
    });
    session2.lastUsedAt = Date.now();
    session2.expiresAt = Date.now() + SESSION_IDLE_TIMEOUT;
    return {
      ...executeInSessionResult,
      session: {
        id: session2.id,
        expires_at: new Date(session2.expiresAt).toISOString(),
      },
    };
  });
  session2.queue = promise.catch(() => {});
  try {
    return await promise;
  } finally {
    session2.pending -= 1;
    if (!(session2.pending || sessions.get(session2.id) !== session2)) {
      scheduleExpiration(session2);
    }
  }
}
