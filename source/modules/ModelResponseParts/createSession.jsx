import {
  sessions,
  destroySession,
  MAX_SESSIONS,
  scheduleExpiration,
} from "../ModelResponse.jsx";
import { createPluginSandbox } from "./createPluginSandbox.jsx";
export function createSession({ runtime, name, networkAccess }) {
  for (let o of sessions.values())
    (!o.sandbox.isConnected() || (!o.pending && o.expiresAt <= Date.now())) &&
      destroySession(o);
  sessions.size >= MAX_SESSIONS &&
    destroySession(
      [...sessions.values()].reduce((o, s) =>
        s.lastUsedAt < o.lastUsedAt ? s : o,
      ),
    );
  let u = crypto.randomUUID(),
    c = {
      id: u,
      runtime,
      name,
      networkAccess,
      lastUsedAt: Date.now(),
      pending: 0,
      queue: Promise.resolve(),
    };
  c.sandbox = createPluginSandbox({
    name: `${name} — session ${u.slice(0, 8)}`,
    networkAccess,
    onClose: () => destroySession(c),
  });
  sessions.set(u, c);
  scheduleExpiration(c);
  return c;
}
