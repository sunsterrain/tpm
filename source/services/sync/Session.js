import { createContext, useContext } from "react";
import { createSerialQueue } from "../../shared/utils/asyncTasks.js";

export const serialQueue = createSerialQueue();
export const SessionContext = createContext();
export class SyncUploadError extends Error {}

export class UnexpectedUploadError extends Error {}

export const useSession = () => useContext(SessionContext);
