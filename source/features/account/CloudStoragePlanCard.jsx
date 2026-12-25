import { CloudStoragePlanOptions } from "./CloudStoragePlanOptions.jsx";
import { Column } from "../../shared/ui/Column.jsx";
import {
  TypingMindCloudColumn,
  CloudStorageTitle,
  CloudStorageShowMoreButton,
  CloudStorageBuyButton,
  StorageBalanceText,
  StoragePlanTerms,
} from "./CloudStoragePlansElements.jsx";
import { CloudFilledIcon } from "../../shared/icons/CloudFilledIcon.jsx";
import { FeatureItem } from "./ui/FeatureItem.jsx";
import { Trans } from "@lingui/react";

import { SplitRow } from "../../shared/ui/SplitRow.jsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.jsx";
import { RocketIcon } from "../../shared/icons/RocketIcon.jsx";

export function CloudStoragePlanCard({
  showExpandControl,
  setUsePaddle,
  isShowingAll,
  storage,
  setStorage,
  setIsShowingAll,
  startCheckout,
  isStartingCheckout,
  balanceText,
}) {
  return (
    <Column
      gap="5"
      mx={showExpandControl ? "4" : undefined}
      pb={showExpandControl ? "4" : undefined}
    >
      <TypingMindCloudColumn>
        <CloudStorageTitle
          data-element-id="cloud-storage-title-button"
          onClick={() => {
            window.__DEBUG_COUNTER = (window.__DEBUG_COUNTER || 0) + 1;
            if (window.__DEBUG_COUNTER >= 5) {
              setUsePaddle(false);
            }
          }}
        >
          <CloudFilledIcon className="w-8 h-8" />
          <span>TypingMind Cloud</span>
        </CloudStorageTitle>
        <Column gap="2">
          <FeatureItem>
            <Trans id="2UeFj9" /* Backup & sync data across devices */ />
          </FeatureItem>
          <FeatureItem>
            <Trans id="RQg3Qq" /* Knowledge base & embedding processing */ />
          </FeatureItem>
          <FeatureItem>
            <Trans id="bbwmyn" /* Simple license management via email */ />
          </FeatureItem>
        </Column>
      </TypingMindCloudColumn>
      <CloudStoragePlanOptions
        isShowingAll={isShowingAll}
        storage={storage}
        setStorage={setStorage}
      />
      <SplitRow className="flex-row" gap="2">
        {isShowingAll ? null : (
          <CloudStorageShowMoreButton
            data-element-id="cloud-storage-show-more-button"
            onClick={() => setIsShowingAll(true)}
          >
            <Trans id="i5gfd6" /* Need more storage? */ />
          </CloudStorageShowMoreButton>
        )}
        <CloudStorageBuyButton
          data-element-id="cloud-storage-buy-button"
          type="button"
          onClick={startCheckout}
          disabled={isStartingCheckout}
        >
          {isStartingCheckout ? <LoadingSpinner /> : <RocketIcon className="w-4 h-4" />}
          <span>
            <Trans id="IURrEe" /* Upgrade now */ />
          </span>
        </CloudStorageBuyButton>
      </SplitRow>
      {balanceText ? <StorageBalanceText role="alert">{balanceText}</StorageBalanceText> : null}
      <StoragePlanTerms>
        <Trans
          id="vVFBZQ"
          /* Fair use bandwidth included. Upgrade or cancel anytime. By making a purchase, you agree wi... */ components={{
            0: (
              <a
                data-element-id="cloud-storage-privacy-link"
                target="_blank"
                href="/privacy#typingmind-cloud"
              />
            ),
            1: <u />,
            2: (
              <a
                data-element-id="cloud-storage-terms-link"
                target="_blank"
                href="/terms#typingmind-cloud"
              />
            ),
            3: <u />,
          }}
        />
      </StoragePlanTerms>
    </Column>
  );
}
