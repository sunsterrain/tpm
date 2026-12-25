import { SYNC_PHASE } from "../../services/sync/SyncResponseParser.js";

export const initialSyncProgress = {
  phase: SYNC_PHASE.preparing,
  fraction: null,
  completedChats: 0,
  totalChats: null,
};

export const syncPhaseOrder = [
  SYNC_PHASE.preparing,
  SYNC_PHASE.downloading,
  SYNC_PHASE.saving,
  SYNC_PHASE.finishing,
];

export const visibleSyncPhases = [SYNC_PHASE.preparing, SYNC_PHASE.downloading, SYNC_PHASE.saving];
