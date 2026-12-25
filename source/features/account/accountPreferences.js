import { createPersistedState } from "../../services/storage/persistedState.js";

export const useLicenseKey = createPersistedState("useLicenseKey");
export const useDontShowStorageLimitPopup = createPersistedState(
  "useDontShowStorageLimitPopup",
);

export const useUserProfiles = createPersistedState("useUserProfiles");
export const useDismissedUpgradeOfferPromotionIDs = createPersistedState(
  "useDismissedUpgradeOfferPromotionIDs",
);

export const useReferralModalState = createPersistedState(
  "useReferralModalState",
);

export const useLastVerifiedToken = createPersistedState(
  "useLastVerifiedToken",
);

export const useSentFirstMessage = createPersistedState("useSentFirstMessage");
export const useDismissedOnboarding = createPersistedState(
  "useDismissedOnboarding",
);

export const useReviewMetrics = createPersistedState("useReviewMetrics");
