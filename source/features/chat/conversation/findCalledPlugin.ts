import type { Message, Plugin } from "../../../shared/types";

/** The plugin behind a message that calls a function or holds the result of one. */
export function findCalledPlugin(plugins: Plugin[], message: Message) {
  if (!message.function_call && message.role !== "function") return null;
  return plugins.find(
    (plugin) => plugin.id === message.function_call?.name || plugin.id === message.name,
  );
}
