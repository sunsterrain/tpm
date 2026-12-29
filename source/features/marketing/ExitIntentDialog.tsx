import { useState } from "react";
import { AppDialog } from "../../shared/ui/Dialog.tsx";
import { handleI18nMessage } from "../../i18n/ApiErrorTranslations.ts";
import { toast } from "react-hot-toast";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { TurnstileWidget } from "../authentication/TurnstileWidget.tsx";
import { DialogHeading } from "../../shared/ui/DialogHeading.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import {
  ExitGiftEmoji,
  ExitIntentEmailInput,
  ExitIntentSubscribeButton,
  ExitOfferGradientText,
  ExitOfferPrivacyNote,
} from "./ExitIntentDialogElements.tsx";
import type { Dispatch, SetStateAction, SubmitEvent } from "react";

interface ExitIntentDialogProps {
  open: boolean;
  setOpen: Dispatch<SetStateAction<boolean>>;
  setOpenBuy?: (value: string) => void;
}

export function ExitIntentDialog({ open, setOpen }: ExitIntentDialogProps) {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [cfToken, setCfToken] = useState("");
  const [refreshKey, setRefreshKey] = useState(0);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const handleSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!isSubmitting && cfToken) {
      try {
        setIsSubmitting(true);
        const response = await fetch("/api/subsystems/subscribe-newsletter", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email,
            cfToken,
          }),
        });
        if (!response.ok) {
          setIsSubmitting(false);
          const responseData = await response.json();
          toast.error(
            handleI18nMessage({
              i18n,
              message: responseData.userMessage,
            }) ||
              i18n._({
                id: "kXRNtI" /* Failed to subscribe to the newsletter. Please try again. */,
              }),
            {
              duration: 5000,
            },
          );
          return;
        }
        setIsSubmitting(false);
        setEmail("");
        setOpen(false);
        toast.success(
          i18n._({
            id: "hIaynT" /* Successfully subscribed to the newsletter! */,
          }),
          {
            duration: 5000,
          },
        );
      } catch (error) {
        console.error("Error subscribing to newsletter:", error);
        setIsSubmitting(false);
        toast.error(
          i18n._({
            id: "kXRNtI" /* Failed to subscribe to the newsletter. Please try again. */,
          }),
          {
            duration: 5000,
          },
        );
      } finally {
        setCfToken("");
        setRefreshKey((previousRefreshKey) => previousRefreshKey + 1);
      }
    }
  };
  return (
    <AppDialog
      data-element-id="exit-intent-dialog"
      open={open}
      setOpen={setOpen}
      showCloseButton={false}
    >
      <ExitGiftEmoji>🎁</ExitGiftEmoji>
      <DialogHeading weight="bold">
        <Trans
          id="iEXwEU"
          /* <0>Premium License</0> Giveaway! */ components={{
            0: <ExitOfferGradientText />,
          }}
        />
      </DialogHeading>
      <Stack my="4" textAlign="center" textSize="sm">
        <Trans
          id="pODLm6"
          /* <0>Get notified about new features and future giveaways</0> by subscribing to our newslett... */ components={{
            0: <b />,
          }}
        />
      </Stack>
      <form data-element-id="exit-intent-newsletter-form" onSubmit={handleSubmit}>
        <div>
          <ExitIntentEmailInput
            data-element-id="exit-intent-email-input"
            placeholder={i18n._({
              id: "C3nD_1" /* Enter your email */,
            })}
            type="email"
            name="email"
            id="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            onFocus={() => setIsSubmitted(true)}
            required={true}
          />
        </div>
        <ExitIntentSubscribeButton
          data-element-id="exit-intent-subscribe-button"
          type="submit"
          disabled={isSubmitting || (isSubmitted && !cfToken)}
        >
          {isSubmitting ? (
            <Trans id="GDNcGc" /* Subscribing */ />
          ) : (
            <Trans id="qmm0gd" /* Notify Me */ />
          )}
        </ExitIntentSubscribeButton>
        {open && isSubmitted ? (
          <Stack mt="4">
            <TurnstileWidget setCfToken={setCfToken} refreshKey={refreshKey} />
          </Stack>
        ) : null}
      </form>
      <ExitOfferPrivacyNote>
        <Trans
          id="qKRCLC"
          /* We only notify you when <0>new features</0> are added.<1/>No spam. Unsubscribe anytime. */ components={{
            0: <b />,
            1: <br />,
          }}
        />
      </ExitOfferPrivacyNote>
    </AppDialog>
  );
}
