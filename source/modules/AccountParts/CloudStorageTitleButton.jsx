import { ChevronRightIcon } from "../icons/ChevronRightIcon.jsx";
import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { CheckIcon } from "../icons/CheckIcon.jsx";
import { CloudFilledIcon } from "../icons/CloudFilledIcon.jsx";
import {
  messageWR9573,
  messageB5sUkO,
  resolveI18nLocale,
  messageFWsBTs2,
  RocketIcon,
} from "../Account.jsx";
import { handleI18nMessage } from "../i18n/ApiErrorTranslations.jsx";
import { resolveApiOrigin } from "../ChatUtilities.jsx";
import { useLingui, Trans } from "@lingui/react";
import Cookies from "js-cookie";
import { i18n as CoreI18n } from "@lingui/core";
import { useState } from "react";
import { Column } from "../components/ui/Column.jsx";
import { SplitRow } from "../components/ui/SplitRow.jsx";
import { Text } from "../components/ui/Text.jsx";
import { InlineRow } from "../components/ui/InlineRow.jsx";
import { Paragraph } from "../components/ui/Paragraph.jsx";
import { ResponsiveGrid } from "../components/ui/ResponsiveGrid.jsx";
import { Button } from "../components/ui/Button.jsx";
import { LinkButton } from "../components/ui/LinkButton.jsx";
import { FeatureItem } from "../components/blocks/FeatureItem.jsx";
import { joinClassNames } from "../ui/joinClassNames.jsx";
export function CloudStorageTitleButton({ showExpandControl = true }) {
  const { i18n } = useLingui();
  const [text, setText] = useState("YEARLY");
  const [isDisabled, setIsDisabled] = useState(false);
  const [balanceText, setBalanceText] = useState("");
  const [isShowingAll, setIsShowingAll] = useState(false);
  const [isOpen, setIsOpen] = useState(!showExpandControl);
  const [usePaddle, setUsePaddle] = useState(true);
  const handleClick = async () => {
    setIsDisabled(true);
    setBalanceText("");
    try {
      const response = await fetch(
        resolveApiOrigin() + "/api/cloud/storage/buy-more",
        {
          body: JSON.stringify({
            storage: text,
            redirect: window.location.href,
            usePaddle,
          }),
          headers: {
            "Content-Type": "application/json",
            Authorization: "Bearer " + Cookies.get("typingmindcloud_token"),
          },
          method: "POST",
        },
      );
      if (response.status >= 400) {
        const data = await response.json();
        setBalanceText(
          ((responseData) => {
            if (responseData?.errorCode === "stripe_subscription_renewing")
              return i18n._(messageWR9573);
            if (responseData?.errorCode === "stripe_subscription_ending") {
              const date = responseData.stripeSubscriptionEndsAt
                ? new Date(responseData.stripeSubscriptionEndsAt)
                : null;
              if (!date || Number.isNaN(date.getTime()))
                return i18n._(messageB5sUkO);
              const localeDateString = date.toLocaleDateString(
                resolveI18nLocale(i18n),
                {
                  dateStyle: "long",
                },
              );
              return i18n._({
                id: "KgVhl3" /* Your Stripe Cloud plan ends on {stripeEndDate}. You can buy storage here after that. */,
                values: {
                  stripeEndDate: localeDateString,
                },
              });
            }
            return (
              handleI18nMessage({
                i18n,
                message: responseData?.userMessage,
              }) || i18n._(messageFWsBTs2)
            );
          })(data),
        );
        setIsDisabled(false);
        return;
      }
      if (!response.ok) {
        setBalanceText(i18n._(messageFWsBTs2));
        setIsDisabled(false);
        return;
      }
      const responseData = await response.json();
      if (!responseData || !responseData.url) {
        setBalanceText(i18n._(messageFWsBTs2));
        setIsDisabled(false);
        return;
      }
      window.location.href = responseData.url;
    } catch (error) {
      setBalanceText(i18n._(messageFWsBTs2));
      console.error(error);
    }
    setIsDisabled(false);
  };
  const columnNode = (
    <Column
      gap="5"
      className={joinClassNames(showExpandControl ? "mx-4 pb-4" : "")}
    >
      <Column
        align="center"
        justify="between"
        gap="4"
        position="relative"
        padding="4"
        rounded="2xl"
        fullHeight
        className="text-white bg-gradient-to-br from-blue-700 to-blue-600"
      >
        <Paragraph
          data-element-id="cloud-storage-title-button"
          onClick={() => {
            window.__DEBUG_COUNTER = (window.__DEBUG_COUNTER || 0) + 1;
            if (window.__DEBUG_COUNTER >= 5) {
              setUsePaddle(false);
            }
          }}
          antialiased
          scale="xl"
          weight="semibold"
          className="tracking-tight"
          layout="rowStart"
          gap="2"
        >
          <CloudFilledIcon className="w-8 h-8" />
          <span>TypingMind Cloud</span>
        </Paragraph>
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
      </Column>
      <ResponsiveGrid
        columns={{
          base: 1,
          sm: 2,
        }}
        gap={4}
      >
        {[
          {
            label: "YEARLY",
            description: CoreI18n._({
              id: "iLa0Nl" /* Pay yearly */,
            }),
            price: CoreI18n._({
              id: "qUKrre" /* ~$4.17/month */,
            }),
            features: [
              {
                name: CoreI18n._({
                  id: "Cr26Zp" /* 1 GB fast sync storage */,
                }),
              },
              {
                name: CoreI18n._({
                  id: "Ez9A2E" /* Save $70, pay only $50/year */,
                }),
                isHighlighted: true,
              },
            ],
            isRecommended: true,
          },
          {
            label: "MONTHLY",
            description: CoreI18n._({
              id: "h_HI8S" /* Pay monthly */,
            }),
            price: CoreI18n._({
              id: "kuoc68" /* $10/month */,
            }),
            features: [
              {
                name: CoreI18n._({
                  id: "Cr26Zp" /* 1 GB fast sync storage */,
                }),
              },
              {
                name: CoreI18n._({
                  id: "pyukhY" /* Pay monthly, cancel anytime */,
                }),
              },
            ],
          },
          {
            more: true,
            label: "5GB_YEARLY",
            description: CoreI18n._({
              id: "7OMvGl" /* 5GB yearly */,
            }),
            price: CoreI18n._({
              id: "xIwSdo" /* ~$8.33/month */,
            }),
            features: [
              {
                name: CoreI18n._({
                  id: "u2SC_8" /* 5 GB fast sync storage */,
                }),
              },
              {
                name: CoreI18n._({
                  id: "2i9lFb" /* Save $140, pay only $100/year */,
                }),
                isHighlighted: true,
              },
            ],
          },
          {
            more: true,
            label: "5GB_MONTHLY",
            description: CoreI18n._({
              id: "XQkyui" /* 5GB monthly */,
            }),
            price: CoreI18n._({
              id: "RrmClc" /* $20/month */,
            }),
            features: [
              {
                name: CoreI18n._({
                  id: "u2SC_8" /* 5 GB fast sync storage */,
                }),
              },
              {
                name: CoreI18n._({
                  id: "pyukhY" /* Pay monthly, cancel anytime */,
                }),
              },
            ],
          },
        ]
          .filter((item) => !!isShowingAll || !item.more)
          .map((item) => (
            <label
              data-element-id="cloud-storage-plan-item"
              data-element-key={item.label}
              className={joinClassNames(
                "relative flex flex-col gap-4 p-4 rounded-xl border",
                item.label === text
                  ? "border-blue-600 ring-1 ring-blue-600"
                  : "border-slate-200 dark:border-white/10",
                item?.isRecommended
                  ? "bg-blue-50 dark:bg-blue-500/20"
                  : "bg-white dark:bg-white/10",
              )}
              aria-selected={item.label === text}
              key={item.label}
            >
              {item?.isRecommended ? (
                <Text
                  className="bg-blue-600 text-white"
                  px="2"
                  py="0.5"
                  rounded="md"
                  position="absolute"
                  extraClassName="-translate-x-1/2 left-1/2 -top-2.5"
                  scale="xs"
                  weight="medium"
                >
                  <Trans id="WEYdDv" /* Recommended */ />
                </Text>
              ) : null}
              <span
                className={joinClassNames(
                  "flex items-center justify-center absolute top-4 start-4 w-5 h-5 rounded-full ring-1 ring-inset",
                  item.label === text
                    ? "bg-blue-600 ring-blue-700 dark:bg-blue-400 dark:ring-blue-500"
                    : "bg-white ring-slate-400",
                )}
              >
                {item.label === text ? (
                  <CheckIcon className="w-4 h-4 text-white inline align-middle" />
                ) : null}
              </span>
              <input
                data-element-id="cloud-storage-plan-checkbox"
                type="radio"
                name="cloudStorage"
                checked={item.label === text}
                value={item.label}
                onChange={(event) => {
                  setText(event.target.value);
                }}
                className="absolute top-0 start-0 w-full h-full opacity-0"
              />
              <InlineRow
                className="ms-7"
                extraClassName="justify-between"
                gap="2"
              >
                <Text weight="semibold">{item.description}</Text>
                <Text className="ms-auto" tone="body">
                  {item.price}
                </Text>
              </InlineRow>
              <Text flex className="flex-col" gap="2">
                {item.features.map((feature) => (
                  <InlineRow gap="2" key={feature.name}>
                    <CheckIcon className="dark:text-green-400 w-4 h-4 text-green-600 inline align-middle" />
                    <span
                      className={joinClassNames(
                        feature.isHighlighted
                          ? "text-green-600 dark:text-green-400"
                          : "text-slate-900 dark:text-white",
                      )}
                    >
                      {feature.name}
                    </span>
                  </InlineRow>
                ))}
              </Text>
            </label>
          ))}
      </ResponsiveGrid>
      <SplitRow className="flex-row" gap="2">
        {isShowingAll ? null : (
          <LinkButton
            data-element-id="cloud-storage-show-more-button"
            onClick={() => setIsShowingAll(true)}
            variant="linkSoft"
            layout="rowCenter"
            gap="1"
            className="w-fit"
          >
            <Trans id="i5gfd6" /* Need more storage? */ />
          </LinkButton>
        )}
        <Button
          data-element-id="cloud-storage-buy-button"
          type="button"
          rounded="lg"
          weight="medium"
          layout="inlineCenter"
          gap="2"
          transition="colors"
          scale="sm"
          padding="cozy"
          align="center"
          wrap="nowrap"
          position="relative"
          overflowHidden
          outlineOffset
          className="ms-auto disabled:text-neutral-400 disabled:bg-gray-200 dark:disabled:bg-gray-700 dark:disabled:opacity-50 dark:disabled:text-neutral-200 hover:bg-blue-600/80 active:bg-blue-600/75 bg-blue-600 text-white focus-visible:outline-blue-600"
          onClick={handleClick}
          disabled={isDisabled}
        >
          {isDisabled ? <LoadingSpinner /> : <RocketIcon className="w-4 h-4" />}
          <span>
            <Trans id="IURrEe" /* Upgrade now */ />
          </span>
        </Button>
      </SplitRow>
      {balanceText ? (
        <div
          role="alert"
          className="text-sm text-red-600 dark:text-red-400 text-center text-balance"
        >
          {balanceText}
        </div>
      ) : null}
      <div className="text-start text-xs text-slate-500 dark:text-slate-300">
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
      </div>
    </Column>
  );
  return showExpandControl ? (
    <details
      id="buy-more-cloud-storage"
      open={isOpen}
      onToggle={(event) => setIsOpen(event.target.open)}
      className="no-marker group scroll-mt-20 gap-5 bg-slate-50 dark:bg-white/5 flex flex-col rounded-xl w-full"
    >
      <summary className="cursor-pointer -mb-4 px-4 py-4 flex flex-row items-center justify-between gap-2">
        <Text className="leading-none" scale="base" weight="medium">
          <Trans id="ZuDIxL" /* Storage Upgrade */ />
        </Text>
        <ChevronRightIcon className="w-3.5 h-3.5 shrink-0 transition-transform duration-200 group-open:rotate-90 rtl:group-open:-rotate-90" />
      </summary>
      {columnNode}
    </details>
  ) : (
    columnNode
  );
}
