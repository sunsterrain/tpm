import { CopyIcon } from "../icons/CopyIcon.jsx";
import { CloseIcon } from "../icons/CloseIcon.jsx";
import { useRef, useState } from "react";
import "../ChatPage.jsx";
import { AccountView3, AccountView2 } from "../Account.jsx";
import { MailIcon } from "../Account.jsx";
import { GiftIcon } from "../Account.jsx";
import "../ChatUtilities.jsx";
import { trackVercelEvent } from "../Account.jsx";
import { i18n } from "@lingui/core";
import { Transition } from "@headlessui/react";
import { Trans } from "@lingui/react";
import { Stack } from "../components/ui/Stack.jsx";
import { Row } from "../components/ui/Row.jsx";
import { SplitRow } from "../components/ui/SplitRow.jsx";
import { Text } from "../components/ui/Text.jsx";
import { Heading } from "../components/ui/Heading.jsx";
import { ResponsiveGrid } from "../components/ui/ResponsiveGrid.jsx";
import { SemiboldSlateSpan } from "../components/common/SemiboldSlateSpan.jsx";
import { Box } from "../components/ui/Box.jsx";
import { Button } from "../components/ui/Button.jsx";
import { Field } from "../components/ui/Field.jsx";
import { Paragraph } from "../components/ui/Paragraph.jsx";
export function ReferralDialog({ show, referral, onSnooze, onDismissForever }) {
  const [isLinkCopied, setIsLinkCopied] = useState(false);
  const inputRef = useRef(null);
  const { link, friendsPurchased, totalGBEarned } = referral;
  const encodeURIComponentResult = encodeURIComponent(
    i18n._({
      id: "H9aPbU" /* Try TypingMind — a BYOK chat app for AI power users. Use my invite link and we both get 0.... */,
    }),
  );
  const encodeURIComponentResult2 = encodeURIComponent(link);
  const encodeURIComponentResult3 = encodeURIComponent(
    i18n._({
      id: "CXegmm" /* Try TypingMind */,
    }),
  );
  const shareLinks = {
    email: `mailto:?subject=${encodeURIComponentResult3}&body=${encodeURIComponentResult}%20${encodeURIComponentResult2}`,
    x: `https://twitter.com/intent/tweet?text=${encodeURIComponentResult}&url=${encodeURIComponentResult2}`,
    linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponentResult2}`,
  };
  const handleClick = async () => {
    try {
      await navigator.clipboard.writeText(link);
      setIsLinkCopied(true);
      trackVercelEvent("referral-link-copied", {
        source: "modal",
      });
      setTimeout(() => setIsLinkCopied(false), 2e3);
    } catch (error) {
      console.error("clipboard write failed", error);
      if (inputRef.current) {
        inputRef.current.select();
      }
    }
  };
  const buttonClassName =
    "inline-flex items-center justify-center gap-1.5 h-9 rounded-lg text-xs font-semibold border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/10 active:bg-slate-200 dark:active:bg-white/15 transition-colors focus-visible:outline-blue-600";
  return (
    <Transition show={show}>
      <Box
        data-element-id="referral-popup-dialog"
        toast="slideUp"
        tone="strong"
        line="slateGlass"
        fill="page"
        position="fixed"
        rounded="2xl"
        bordered
        layer="100"
        shadow="2xl"
        maxWidth="md"
        duration="300"
        className="bottom-4 end-4 sm:bottom-6 sm:end-6 w-[calc(100vw-2rem)] data-[leave]:data-[closed]:translate-y-[calc(100%+100px)]"
        role="dialog"
        aria-labelledby="referral-tip-title"
      >
        <Stack padding="4" paddingSm="5">
          <Row align="start" gap="3">
            <Stack
              tone="link"
              fill="blue"
              box="10"
              layout="row"
              align="center"
              justify="center"
              rounded="xl"
              shrinkNone
            >
              <GiftIcon width="20px" height="20px" />
            </Stack>
            <Stack grow minZero>
              <SplitRow align="start" gap="2">
                <Heading
                  level={3}
                  id="referral-tip-title"
                  scale="base"
                  weight="bold"
                  tracking="tight"
                  tone="strong"
                  extraClassName="leading-tight"
                >
                  <Trans id="LZs-zg" /* Earn 0.5 GB for every friend. */ />
                </Heading>
                <Button
                  data-element-id="referral-popup-snooze-button"
                  type="button"
                  onClick={onSnooze}
                  data-tooltip-id="global"
                  data-tooltip-content={i18n._({
                    id: "Dd7YLj" /* Maybe later */,
                  })}
                  tone="faint"
                  hoverTone="body"
                  rounded="md"
                  transition="colors"
                  padding="icon"
                  outlineColor="blue"
                  className="-me-1 -mt-1 hover:bg-slate-100 dark:hover:bg-white/10"
                  aria-label={i18n._({
                    id: "yz7wBu" /* Close */,
                  })}
                >
                  <CloseIcon className="w-4 h-4" />
                </Button>
              </SplitRow>
              <Paragraph
                tone="bodyLight"
                scale="xs"
                mt="1"
                className="sm:text-sm"
              >
                <Trans
                  id="coArP_"
                  /* Share your link. When a friend buys a TypingMind license, both of you unlock <0>0.5 GB fre... */ components={{
                    0: <Text weight="semibold" tone="strong" />,
                  }}
                />
              </Paragraph>
            </Stack>
          </Row>
          <Stack mt="4" position="relative">
            <Field
              data-element-id="referral-popup-link-input"
              ref={inputRef}
              type="text"
              readOnly={true}
              value={link}
              onClick={(event) => event.target.select()}
              layout="filled"
              fill="slate"
              tone="strong"
              rounded="lg"
              fullWidth
              ps="3"
              h="10"
              mono
              scaleSm="sm"
              className="text-xs pe-20 truncate"
            />
            <Button
              data-element-id="referral-popup-copy-link-button"
              type="button"
              onClick={handleClick}
              hoverFill="suffix"
              layout="inlineCenter"
              tone="heading"
              rounded="md"
              transition="colors"
              position="absolute"
              outlineColor="blue"
              px="2.5"
              className="end-1 top-1 bottom-1"
            >
              <CopyIcon className="w-3.5 h-3.5" />
              <Text ms="1.5" scale="xs" weight="semibold">
                {isLinkCopied
                  ? i18n._({
                      id: "PiH3UR" /* Copied! */,
                    })
                  : i18n._({
                      id: "he3ygx" /* Copy */,
                    })}
              </Text>
            </Button>
          </Stack>
          <ResponsiveGrid columns={3} gap={2} mt="3">
            <button
              data-element-id="referral-popup-share-email-button"
              type="button"
              className={buttonClassName}
              onClick={() => {
                trackVercelEvent("referral-link-shared", {
                  channel: "email",
                });
                window.open(shareLinks.email, "_blank", "noopener,noreferrer");
              }}
            >
              <MailIcon className="w-3.5 h-3.5" />
              <span>
                <Trans id="O3oNi5" /* Email */ />
              </span>
            </button>
            <button
              data-element-id="referral-popup-share-x-button"
              type="button"
              className={buttonClassName}
              onClick={() => {
                trackVercelEvent("referral-link-shared", {
                  channel: "x",
                });
                window.open(shareLinks.x, "_blank", "noopener,noreferrer");
              }}
            >
              <AccountView3 className="w-3.5 h-3.5" />
              <span>
                <Trans id="0gv-T2" /* X */ />
              </span>
            </button>
            <button
              data-element-id="referral-popup-share-linkedin-button"
              type="button"
              className={buttonClassName}
              onClick={() => {
                trackVercelEvent("referral-link-shared", {
                  channel: "linkedin",
                });
                window.open(
                  shareLinks.linkedin,
                  "_blank",
                  "noopener,noreferrer",
                );
              }}
            >
              <AccountView2 className="w-3.5 h-3.5" />
              <span>
                <Trans id="gggTBm" /* LinkedIn */ />
              </span>
            </button>
          </ResponsiveGrid>
          <SplitRow mt="3" pt="3" borderTop line="slateGlass" textSize="xs">
            <Box tone="soft">
              <Trans
                id="_bZKOT"
                /* <0>{totalGBEarned} GB</0> earned · <1>{friendsPurchased}</1> friends */ values={{
                  totalGBEarned,
                  friendsPurchased,
                }}
                components={{
                  0: <SemiboldSlateSpan />,
                  1: <SemiboldSlateSpan />,
                }}
              />
            </Box>
            <Button
              data-element-id="referral-popup-dismiss-button"
              type="button"
              onClick={onDismissForever}
              tone="soft"
              hoverTone="body"
              weight="medium"
              transition="colors"
              outlineColor="blue"
            >
              <Trans id="VbN7mk" /* Don't show again */ />
            </Button>
          </SplitRow>
        </Stack>
      </Box>
    </Transition>
  );
}
