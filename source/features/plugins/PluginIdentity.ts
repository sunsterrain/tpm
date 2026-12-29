import type { Message } from "../../shared/types"; export const PluginIdentity = (props: Message | undefined) => props?.pluginUUID || props?.name;
