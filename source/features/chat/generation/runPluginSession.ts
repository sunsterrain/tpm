import {
  sessions,
  unavailableSessionError,
  executeInSession,
  SESSION_IDLE_TIMEOUT,
  scheduleExpiration,
} from "./ModelResponse.ts";
import { createSession } from "./createSession.ts";

export async function runPluginSession({
  id,
  name,
  untrustedCode,
  networkAccess,
  timeout = 120_000,
  session,
}: {
  id: string;
  name: string;
  untrustedCode: string;
  networkAccess: boolean;
  timeout?: number;
  session: { runtime: any; id: string };
}) {
  const { runtime, id: sessionID } = session;
  if (
    typeof runtime != "string" ||
    !runtime ||
    (sessionID !== undefined && (typeof sessionID != "string" || !sessionID))
  )
    throw Error("A plugin session requires a valid runtime and optional session ID.");
  if (!Number.isFinite(timeout) || timeout <= 0)
    throw Error("Plugin session timeout must be a positive number.");
  const activeSession = sessionID
    ? sessions.get(sessionID)
    : createSession({
        runtime,
        name,
        networkAccess,
      });
  if (
    !activeSession ||
    activeSession.runtime !== runtime ||
    activeSession.name !== name ||
    activeSession.networkAccess !== networkAccess ||
    !activeSession.sandbox.isConnected() ||
    (!activeSession.pending && activeSession.expiresAt! <= Date.now())
  )
    throw unavailableSessionError();
  clearTimeout(activeSession.expirationTimer);
  activeSession.lastUsedAt = Date.now();
  activeSession.pending += 1;
  const promise = activeSession.queue.then(async () => {
    if (sessions.get(activeSession.id) !== activeSession) throw unavailableSessionError();
    const executionResult = await executeInSession({
      session: activeSession,
      id,
      untrustedCode,
      timeout,
    });
    activeSession.lastUsedAt = Date.now();
    activeSession.expiresAt = Date.now() + SESSION_IDLE_TIMEOUT;
    return {
      ...executionResult,
      session: {
        id: activeSession.id,
        expires_at: new Date(activeSession.expiresAt).toISOString(),
      },
    };
  });
  activeSession.queue = promise.catch(() => {});
  try {
    return await promise;
  } finally {
    activeSession.pending -= 1;
    if (!(activeSession.pending || sessions.get(activeSession.id) !== activeSession)) {
      scheduleExpiration(activeSession);
    }
  }
}
