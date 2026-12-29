import { createPersistedState } from "../../services/storage/persistedState.ts";

export const useLicenseKey = createPersistedState<string>("useLicenseKey");
export const useDontShowStorageLimitPopup = createPersistedState<boolean>("useDontShowStorageLimitPopup");

export const useUserProfiles = createPersistedState<Array<Record<string, any>>>("useUserProfiles");
export const useDismissedUpgradeOfferPromotionIDs = createPersistedState<Record<string, any>>(
  "useDismissedUpgradeOfferPromotionIDs",
);

export const useReferralModalState = createPersistedState<Record<string, any>>("useReferralModalState");

export const useLastVerifiedToken = createPersistedState<any>("useLastVerifiedToken");

export const useSentFirstMessage = createPersistedState<boolean>("useSentFirstMessage");
export const useDismissedOnboarding = createPersistedState<boolean>("useDismissedOnboarding");

export const useReviewMetrics = createPersistedState<Record<string, any>>("useReviewMetrics");
