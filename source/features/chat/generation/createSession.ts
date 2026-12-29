import type { PluginSession } from "./ModelResponse.ts";
import { sessions, destroySession, MAX_SESSIONS, scheduleExpiration } from "./ModelResponse.ts";
import { createPluginSandbox } from "./createPluginSandbox.ts";

export function createSession({
  runtime,
  name,
  networkAccess,
}: {
  runtime: string;
  name: string;
  networkAccess: boolean;
}) {
  for (const session of sessions.values()) {
    if (!session.sandbox.isConnected() || (!session.pending && session.expiresAt! <= Date.now())) {
      destroySession(session);
    }
  }
  if (sessions.size >= MAX_SESSIONS) {
    destroySession(
      [...sessions.values()].reduce((accumulator, item) =>
        item.lastUsedAt < accumulator.lastUsedAt ? item : accumulator,
      ),
    );
  }
  const uuid = crypto.randomUUID();
  const session: PluginSession = {
    id: uuid,
    runtime,
    name,
    networkAccess,
    lastUsedAt: Date.now(),
    pending: 0,
    queue: Promise.resolve(),
  };
  session.sandbox = createPluginSandbox({
    name: `${name} — session ${uuid.slice(0, 8)}`,
    networkAccess,
    onClose: () => destroySession(session),
  });
  sessions.set(uuid, session);
  scheduleExpiration(session);
  return session;
}
