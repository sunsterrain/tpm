import { useState } from "react";
import { AppDialog } from "../../shared/ui/Dialog.tsx";
import { handleI18nMessage } from "../../i18n/ApiErrorTranslations.ts";
import { toast } from "react-hot-toast";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { TurnstileWidget } from "../authentication/TurnstileWidget.tsx";
import { DialogHeading } from "../../shared/ui/DialogHeading.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import { Box } from "../../shared/ui/Box.tsx";
import { Button } from "../../shared/ui/Button.tsx";
import { Field } from "../../shared/ui/Field.tsx";
import type { ButtonProps } from "../../shared/ui/Button.tsx";
import type { FieldProps } from "../../shared/ui/Field.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { Dispatch, SetStateAction, SubmitEvent, ComponentProps } from "react";

function ExitGiftEmoji(props: StackProps) {
  return <Box textAlign="center" my="4" className="text-6xl animate-wave" {...props} />;
}

function ExitOfferGradientText(props: ComponentProps<"span">) {
  return (
    <span
      className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-cyan-600 font-extrabold"
      {...props}
    />
  );
}

function ExitIntentEmailInput(props: FieldProps) {
  return (
    <Field
      rounded="md"
      layout="none"
      padding="x4"
      fullWidth
      text="base"
      weight="semibold"
      py="2"
      mt="4"
      lineColor="gray300"
      bordered
      focusRing="blue"
      className="text-center focus:ring-2 focus:ring-offset-2 text-gray-900"
      {...props}
    />
  );
}

function ExitIntentSubscribeButton(props: ButtonProps) {
  return (
    <Button
      variant="primaryFlat"
      rounded="md"
      weight="semibold"
      fullWidth
      focusRing
      scale="base"
      padding="md"
      align="center"
      focusRingColor="blue"
      className="mt-4"
      {...props}
    />
  );
}

function ExitOfferPrivacyNote(props: StackProps) {
  return <Stack textSize="xs" textAlign="center" my="2" tone="captionGray" {...props} />;
}

interface ExitIntentDialogProps {
  open: boolean;
  setOpen: Dispatch<SetStateAction<boolean>>;
  setOpenBuy?: (value: any) => void;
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
