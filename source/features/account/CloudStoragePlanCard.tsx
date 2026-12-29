import type { ComponentProps, Dispatch, MouseEventHandler, SetStateAction } from "react";

import { type ButtonProps, Button } from "../../shared/ui/Button.tsx";

import { LinkButton } from "../../shared/ui/LinkButton.tsx";

import { CloudStoragePlanOptions } from "./CloudStoragePlanOptions.tsx";

import { CloudFilledIcon } from "../../shared/icons/CloudFilledIcon.tsx";
import { FeatureItem } from "./ui/FeatureItem.tsx";
import { Trans } from "@lingui/react";

import { RocketIcon } from "../../shared/icons/RocketIcon.tsx";

interface CloudStoragePlanCardProps {
  showExpandControl: boolean;
  setUsePaddle: Dispatch<SetStateAction<boolean>>;
  isShowingAll: boolean;
  storage: string;
  setStorage: Dispatch<SetStateAction<string>>;
  setIsShowingAll: Dispatch<SetStateAction<boolean>>;
  startCheckout: MouseEventHandler<HTMLButtonElement>;
  isStartingCheckout: boolean;
  balanceText: string;
}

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
}: CloudStoragePlanCardProps) {
  return (
    <div
      className={`flex flex-col gap-5 ${showExpandControl ? "mx-4" : ""} ${showExpandControl ? "pb-4" : ""}`}
    >
      <TypingMindCloudColumn>
        <p
          className="antialiased text-xl font-semibold tracking-tight flex items-center justify-start gap-2"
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
        </p>
        <div className="flex flex-col gap-2">
          <FeatureItem>
            <Trans id={"Backup & sync data across devices"} />
          </FeatureItem>
          <FeatureItem>
            <Trans id={"Knowledge base & embedding processing"} />
          </FeatureItem>
          <FeatureItem>
            <Trans id="Simple license management via email" />
          </FeatureItem>
        </div>
      </TypingMindCloudColumn>
      <CloudStoragePlanOptions
        isShowingAll={isShowingAll}
        storage={storage}
        setStorage={setStorage}
      />
      <div className="flex justify-between items-center flex-row gap-2">
        {isShowingAll ? null : (
          <LinkButton
            variant="linkSoft"
            className="flex items-center justify-center gap-1 w-fit"
            data-element-id="cloud-storage-show-more-button"
            onClick={() => setIsShowingAll(true)}
          >
            <Trans id="Need more storage?" />
          </LinkButton>
        )}
        <CloudStorageBuyButton
          loading={isStartingCheckout}
          icon={<RocketIcon className="w-4 h-4" />}
          data-element-id="cloud-storage-buy-button"
          type="button"
          onClick={startCheckout}
          disabled={isStartingCheckout}
        >
          <Trans id="Upgrade now" />
        </CloudStorageBuyButton>
      </div>
      {balanceText ? (
        <div
          className="text-red-600 dark:text-red-400 text-sm text-center text-balance"
          role="alert"
        >
          {balanceText}
        </div>
      ) : null}
      <div className="text-xs text-start text-slate-500 dark:text-slate-300">
        <Trans
          id="Fair use bandwidth included. Upgrade or cancel anytime. By making a purchase, you agree with our <0><1>Privacy Policy</1></0>  and <2><3>Terms of Service</3></2>."
          components={{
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
      </div>
    </div>
  );
}

function TypingMindCloudColumn(props: ComponentProps<"div">) {
  return (
    <div
      className="flex flex-col items-center justify-between gap-4 relative p-4 rounded-2xl h-full text-white bg-gradient-to-br from-blue-700 to-blue-600"
      {...props}
    />
  );
}

function CloudStorageBuyButton(props: ButtonProps) {
  return (
    <Button
      variant="blue"
      className="rounded-lg font-medium inline-flex items-center justify-center gap-2 transition-colors text-sm px-3 py-2 text-center whitespace-nowrap relative overflow-hidden focus-visible:outline-offset-2 disabled:text-neutral-400 disabled:bg-gray-200 dark:disabled:bg-gray-700 dark:disabled:opacity-50 dark:disabled:text-neutral-200 ms-auto"
      {...props}
    />
  );
}
