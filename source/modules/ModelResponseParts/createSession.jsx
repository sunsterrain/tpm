import {
  sessions,
  destroySession,
  MAX_SESSIONS,
  scheduleExpiration,
} from "../ModelResponse.jsx";
import { createPluginSandbox } from "./createPluginSandbox.jsx";
export function createSession({ runtime, name, networkAccess }) {
  for (let item of sessions.values())
    (!item.sandbox.isConnected() ||
      (!item.pending && item.expiresAt <= Date.now())) &&
      destroySession(item);
  sessions.size >= MAX_SESSIONS &&
    destroySession(
      [...sessions.values()].reduce((accumulator, item) =>
        item.lastUsedAt < accumulator.lastUsedAt ? item : accumulator,
      ),
    );
  let value = crypto.randomUUID(),
    result = {
      id: value,
      runtime,
      name,
      networkAccess,
      lastUsedAt: Date.now(),
      pending: 0,
      queue: Promise.resolve(),
    };
  result.sandbox = createPluginSandbox({
    name: `${name} — session ${value.slice(0, 8)}`,
    networkAccess,
    onClose: () => destroySession(result),
  });
  sessions.set(value, result);
  scheduleExpiration(result);
  return result;
}
