import { createContext, useContext } from "react";
import type { RefObject } from "react";
import type EventEmitter from "eventemitter3";
import type { SyncStats } from "../../shared/types";
import { createSerialQueue } from "../../shared/utils/asyncTasks.ts";

export const serialQueue = createSerialQueue();

export interface SessionContextValue {
  syncLoading: boolean;
  syncError: boolean;
  syncStats: SyncStats | null;
  setSyncStats: (nextStateOrUpdater: any) => void;
  sync: () => Promise<any> | null;
  reSyncEverything: () => Promise<any> | null;
  scheduleSync: (...args: any[]) => void;
  syncStatus: string;
  syncDetails: Record<string, any>;
  lastVerifiedToken: any;
  syncEventRef: RefObject<EventEmitter>;
  resetUserSettings: () => void;
}

export const SessionContext = createContext<SessionContextValue | undefined>(undefined);
export class SyncUploadError extends Error {}

export class UnexpectedUploadError extends Error {}

export const useSession = () => useContext(SessionContext) as SessionContextValue;
