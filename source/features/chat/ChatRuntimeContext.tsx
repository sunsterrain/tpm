import { createContext, useContext } from "react";
import type { ReactNode, RefObject } from "react";
import type { chatStorage } from "../../services/storage/ChatStorage.ts";
import type { HostConfig, LicensePayload } from "../../shared/types";

export interface ChatRuntime {
  serverHostConfig: HostConfig;
  licensePayload: LicensePayload | null | undefined;
  userCanUse: (feature: string) => boolean;
  lastVerifiedToken: any;
  userDataStoreRef: RefObject<typeof chatStorage>;
  decryptPassword: string;
  /** Set by the admin panel's own chats only. */
  isAdminPanel?: boolean;
  serverOrg?: Record<string, any>;
}

const ChatRuntimeContext = createContext<Partial<ChatRuntime>>();
export function ChatRuntimeContextProvider({
  licenseContext,
  children,
}: {
  licenseContext: ChatRuntime;
  children: ReactNode;
}) {
  return (
    <ChatRuntimeContext.Provider value={licenseContext}>{children}</ChatRuntimeContext.Provider>
  );
}

export const useChatRuntimeContext = () =>
  (useContext(ChatRuntimeContext) || {}) as ChatRuntime;
