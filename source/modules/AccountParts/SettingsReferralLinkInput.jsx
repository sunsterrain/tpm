import { CopyIcon } from "../icons/CopyIcon.jsx";
import { useEffect, useRef, useState } from "react";
import {
  AccountView4,
  ts,
  LabelView,
  MailIcon,
  AccountView3,
  AccountView2,
  GiftIcon,
  referralBonusHardCapGB,
} from "../Account.jsx";
import { handleI18nMessage } from "../i18n/ApiErrorTranslations.jsx";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { AccountActionButton } from "./AccountActionButton.jsx";
import { ResponsiveGrid } from "../components/ui/ResponsiveGrid.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Row } from "../components/ui/Row.jsx";
import { SplitRow } from "../components/ui/SplitRow.jsx";
import { Text } from "../components/ui/Text.jsx";
import { Heading } from "../components/ui/Heading.jsx";
import { SemiboldSlateSpan } from "../components/common/SemiboldSlateSpan.jsx";
import { Box } from "../components/ui/Box.jsx";
import { Button } from "../components/ui/Button.jsx";
import { Field } from "../components/ui/Field.jsx";
import { Label } from "../components/ui/Label.jsx";
import { List } from "../components/ui/List.jsx";
import { Paragraph } from "../components/ui/Paragraph.jsx";
export function SettingsReferralLinkInput() {
  const [isLoading, setIsLoading] = useState(true);
  const [state, setState] = useState(null);
  const [referral, setReferral] = useState(null);
  const [isCopied, setIsCopied] = useState(false);
  const inputRef = useRef(null);
  useEffect(() => {
    let isCancelled = false;
    (async () => {
      try {
        setIsLoading(true);
        setState(null);
        const response = await fetch("/api/cloud/me");
        if (response.status >= 400) {
          const responseData = await response.json().catch(() => ({}));
          if (!isCancelled) {
            setState(
              handleI18nMessage({
                i18n,
                message: responseData.userMessage,
              }) ||
                i18n._({
                  id: "fWsBTs" /* Something went wrong. Please try again. */,
                }),
            );
          }
          return;
        }
        const data = await response.json();
        if (!isCancelled) {
          setReferral(data.referral);
        }
      } catch (error) {
        console.error(error);
        if (!isCancelled) {
          setState(
            i18n._({
              id: "fWsBTs" /* Something went wrong. Please try again. */,
            }),
          );
        }
      } finally {
        if (!isCancelled) {
          setIsLoading(false);
        }
      }
    })();
    return () => {
      isCancelled = true;
    };
  }, []);
  if (isLoading)
    return (
      <div className="text-sm text-slate-500 dark:text-slate-400 py-4">
        <Trans id="Pwqkdw" /* Loading… */ />
      </div>
    );
  if (state || !referral)
    return (
      <div>
        <AccountView4 />
        <Box
          tone="danger"
          fill="red"
          rounded="xl"
          textSize="sm"
          px="4"
          py="3"
          bordered
          line="danger"
          className="dark:border-red-500/20"
        >
          {state ||
            i18n._({
              id: "fWsBTs" /* Something went wrong. Please try again. */,
            })}
        </Box>
      </div>
    );
  const { link, friendsPurchased, totalGBEarned, recentReferrals } = referral;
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
      setIsCopied(true);
      ts("referral-link-copied", {
        source: "settings",
      });
      setTimeout(() => setIsCopied(false), 2e3);
    } catch (error) {
      console.error("clipboard write failed", error);
      if (inputRef.current) {
        inputRef.current.select();
      }
    }
  };
  return (
    <div>
      <AccountView4 />
      <ResponsiveGrid columns={2} gap={3} mb="6">
        <LabelView
          label={i18n._({
            id: "z4ZWde" /* You've earned */,
          })}
          friendsPurchased={`${totalGBEarned} GB`}
        />
        <LabelView
          label={i18n._({
            id: "P4bhCz" /* Friends who bought */,
          })}
          friendsPurchased={friendsPurchased}
        />
      </ResponsiveGrid>
      <Label
        tone="soft"
        caps
        layout="block"
        textSize="xs"
        weight="semibold"
        mb="2"
      >
        <Trans id="GLkg7p" /* Your unique link */ />
      </Label>
      <Stack position="relative" mb="3">
        <Field
          data-element-id="settings-referral-link-input"
          ref={inputRef}
          type="text"
          readOnly={true}
          value={link}
          onClick={(event) => event.target.select()}
          layout="filled"
          fill="slate"
          tone="strong"
          rounded="xl"
          fullWidth
          text="sm"
          ps="4"
          h="12"
          hint="slateLight"
          mono
          className="dark:placeholder:text-slate-400 pe-28 grow truncate"
        />
        <Button
          data-element-id="settings-referral-copy-button"
          type="button"
          onClick={handleClick}
          data-tooltip-id="global"
          data-tooltip-content={
            isCopied
              ? i18n._({
                  id: "PiH3UR" /* Copied! */,
                })
              : i18n._({
                  id: "y1eoq1" /* Copy link */,
                })
          }
          hoverFill="suffix"
          layout="inlineCenter"
          tone="heading"
          rounded="lg"
          transition="colors"
          padding="narrow"
          position="absolute"
          outlineColor="blue"
          className="end-1.5 top-1.5 bottom-1.5"
        >
          <CopyIcon className="w-4 h-4" />
          <Text ms="2" scale="sm" weight="semibold">
            {isCopied
              ? i18n._({
                  id: "PiH3UR" /* Copied! */,
                })
              : i18n._({
                  id: "he3ygx" /* Copy */,
                })}
          </Text>
        </Button>
      </Stack>
      <ResponsiveGrid columns={3} gap={2} mb="8">
        <AccountActionButton
          data-element-id="settings-referral-share-email-button"
          mode="auto"
          size="medium"
          className="h-11 gap-2"
          onClick={() => {
            ts("referral-link-shared", {
              channel: "email",
              source: "settings",
            });
            window.open(shareLinks.email, "_blank", "noopener,noreferrer");
          }}
        >
          <MailIcon className="w-4 h-4" />
          <span>
            <Trans id="O3oNi5" /* Email */ />
          </span>
        </AccountActionButton>
        <AccountActionButton
          data-element-id="settings-referral-share-x-button"
          mode="auto"
          size="medium"
          className="h-11 gap-2"
          onClick={() => {
            ts("referral-link-shared", {
              channel: "x",
              source: "settings",
            });
            window.open(shareLinks.x, "_blank", "noopener,noreferrer");
          }}
        >
          <AccountView3 className="w-4 h-4" />
          <span>
            <Trans id="0gv-T2" /* X */ />
          </span>
        </AccountActionButton>
        <AccountActionButton
          data-element-id="settings-referral-share-linkedin-button"
          mode="auto"
          size="medium"
          className="h-11 gap-2"
          onClick={() => {
            ts("referral-link-shared", {
              channel: "linkedin",
              source: "settings",
            });
            window.open(shareLinks.linkedin, "_blank", "noopener,noreferrer");
          }}
        >
          <AccountView2 className="w-4 h-4" />
          <span>
            <Trans id="gggTBm" /* LinkedIn */ />
          </span>
        </AccountActionButton>
      </ResponsiveGrid>
      {recentReferrals && recentReferrals.length ? (
        <div>
          <Heading
            level={4}
            scale="xs"
            weight="semibold"
            caps
            tone="soft"
            mb="2"
          >
            <Trans id="MVQNt0" /* Recent referrals */ />
          </Heading>
          <List
            divide="glass"
            line="slateGlass"
            rounded="2xl"
            overflow="hidden"
            bordered
          >
            {recentReferrals.map((recentReferral, index) => (
              <SplitRow as="li" px="4" py="3" fill="page" key={index}>
                <Row gap="3" minZero>
                  <Text
                    tone="positive"
                    layout="row"
                    box="8"
                    scale="xs"
                    weight="bold"
                    rounded="full"
                    justify="center"
                    shrinkNone
                    className="bg-green-50 dark:bg-green-500/10"
                  >
                    +0.5
                  </Text>
                  <Text scale="sm" tone="heading" truncate>
                    {recentReferral.maskedEmail}
                  </Text>
                </Row>
                <Text scale="xs" tone="soft" ms="2" shrinkNone>
                  {recentReferral.createdAt
                    ? new Date(recentReferral.createdAt).toLocaleDateString()
                    : ""}
                </Text>
              </SplitRow>
            ))}
          </List>
        </div>
      ) : (
        <Stack
          rounded="2xl"
          bordered
          dashed
          className="border-slate-300 dark:border-white/10"
          px="6"
          py="8"
          textAlign="center"
        >
          <Stack
            tone="faint"
            fill="slateSoft"
            box="10"
            layout="row"
            align="center"
            justify="center"
            rounded="xl"
            mb="3"
            mx="auto"
          >
            <GiftIcon width="20px" height="20px" />
          </Stack>
          <Paragraph
            tone="bodyLight"
            scale="sm"
            maxWidth="sm"
            className="mx-auto"
          >
            <Trans
              id="PWOdIg" /* No referrals yet. Share your link to get started — every friend who buys a license adds 0.... */
            />
          </Paragraph>
        </Stack>
      )}
      <Stack mt="6" pt="4" borderTop line="slateGlass">
        <Heading level={4} scale="xs" weight="semibold" caps tone="soft" mb="2">
          <Trans id="4Y5H-g" /* Terms */ />
        </Heading>
        <List tone="soft" space="1.5" textSize="xs" ps="5" marker="disc">
          <li>
            <Trans
              id="IhPzAI"
              /* You can earn up to <0>{REFERRAL_BONUS_HARD_CAP_GB} GB</0> of cloud storage in total throug... */ values={{
                REFERRAL_BONUS_HARD_CAP_GB: referralBonusHardCapGB,
              }}
              components={{
                0: <SemiboldSlateSpan />,
              }}
            />
          </li>
          <li>
            <Trans
              id="B7Vt1l" /* The 0.5 GB bonus will be removed from your account if your friend requests a refund for th... */
            />
          </li>
        </List>
      </Stack>
    </div>
  );
}
