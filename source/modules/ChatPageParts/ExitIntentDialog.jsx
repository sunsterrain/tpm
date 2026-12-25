import { useState } from "react";
import "../ChatPage.jsx";
import { AppDialog } from "../Dialog.jsx";
import { handleI18nMessage } from "../i18n/ApiErrorTranslations.jsx";
import { toast } from "react-hot-toast";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { TurnstileWidget } from "./TurnstileWidget.jsx";
import { DialogHeading } from "../components/ui/DialogHeading.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Button } from "../components/ui/Button.jsx";
import { Box } from "../components/ui/Box.jsx";
import { Field } from "../components/ui/Field.jsx";
export function ExitIntentDialog({ open, setOpen }) {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [text, setText] = useState("");
  const [refreshKey, setRefreshKey] = useState(0);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!isSubmitting && text) {
      try {
        setIsSubmitting(true);
        const response = await fetch("/api/subsystems/subscribe-newsletter", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email,
            cfToken: text,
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
              duration: 5e3,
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
            duration: 5e3,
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
            duration: 5e3,
          },
        );
      } finally {
        setText("");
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
      <Box textAlign="center" my="4" className="text-6xl animate-wave">
        🎁
      </Box>
      <DialogHeading weight="bold">
        <Trans
          id="iEXwEU"
          /* <0>Premium License</0> Giveaway! */ components={{
            0: (
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-cyan-600 font-extrabold" />
            ),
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
      <form
        data-element-id="exit-intent-newsletter-form"
        onSubmit={handleSubmit}
      >
        <div>
          <Field
            data-element-id="exit-intent-email-input"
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
        <Button
          data-element-id="exit-intent-subscribe-button"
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
          type="submit"
          disabled={isSubmitting || (isSubmitted && !text)}
        >
          {isSubmitting ? (
            <Trans id="GDNcGc" /* Subscribing */ />
          ) : (
            <Trans id="qmm0gd" /* Notify Me */ />
          )}
        </Button>
        {open && isSubmitted ? (
          <Stack mt="4">
            <TurnstileWidget onVerify={setText} refreshKey={refreshKey} />
          </Stack>
        ) : null}
      </form>
      <Stack textSize="xs" textAlign="center" my="2" tone="captionGray">
        <Trans
          id="qKRCLC"
          /* We only notify you when <0>new features</0> are added.<1/>No spam. Unsubscribe anytime. */ components={{
            0: <b />,
            1: <br />,
          }}
        />
      </Stack>
    </AppDialog>
  );
}
