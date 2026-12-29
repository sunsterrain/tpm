import { useState, type Dispatch, type SetStateAction, type SubmitEvent } from "react";
import { AppDialog } from "../../shared/ui/Dialog.tsx";
import { handleI18nMessage } from "../../i18n/ApiErrorTranslations.ts";
import { toast } from "react-hot-toast";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { TurnstileWidget } from "../authentication/TurnstileWidget.tsx";

import { Button, type ButtonProps } from "../../shared/ui/Button.tsx";
import { Field, type FieldProps } from "../../shared/ui/Field.tsx";

function ExitIntentEmailInput(props: FieldProps) {
  return (
    <Field
      className="rounded-md px-4 w-full text-base font-semibold py-2 mt-4 border-gray-300 border focus:ring-blue-500 text-center focus:ring-2 focus:ring-offset-2 text-gray-900"
      layout="none"
      {...props}
    />
  );
}

function ExitIntentSubscribeButton(props: ButtonProps) {
  return (
    <Button
      variant="primaryFlat"
      className="rounded-md font-semibold w-full focus:outline-none focus:ring-2 focus:ring-offset-2 text-base px-4 py-2 text-center focus:ring-blue-500 mt-4"
      {...props}
    />
  );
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
            }) || i18n._("Failed to subscribe to the newsletter. Please try again."),
            {
              duration: 5000,
            },
          );
          return;
        }
        setIsSubmitting(false);
        setEmail("");
        setOpen(false);
        toast.success(i18n._("Successfully subscribed to the newsletter!"), {
          duration: 5000,
        });
      } catch (error) {
        console.error("Error subscribing to newsletter:", error);
        setIsSubmitting(false);
        toast.error(i18n._("Failed to subscribe to the newsletter. Please try again."), {
          duration: 5000,
        });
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
      <div className="text-center my-4 text-6xl animate-wave">🎁</div>
      <h2 className="text-center text-xl font-bold">
        <Trans
          id="<0>Premium License</0> Giveaway!"
          components={{
            0: (
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-cyan-600 font-extrabold" />
            ),
          }}
        />
      </h2>
      <div className="my-4 text-center text-sm">
        <Trans
          id="<0>Get notified about new features and future giveaways</0> by subscribing to our newsletter 👇"
          components={{
            0: <b />,
          }}
        />
      </div>
      <form data-element-id="exit-intent-newsletter-form" onSubmit={handleSubmit}>
        <div>
          <ExitIntentEmailInput
            data-element-id="exit-intent-email-input"
            placeholder={i18n._("Enter your email")}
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
          {isSubmitting ? <Trans id="Subscribing" /> : <Trans id="Notify Me" />}
        </ExitIntentSubscribeButton>
        {open && isSubmitted ? (
          <div className="mt-4">
            <TurnstileWidget setCfToken={setCfToken} refreshKey={refreshKey} />
          </div>
        ) : null}
      </form>
      <div className="text-xs text-center my-2 text-gray-500">
        <Trans
          id="We only notify you when <0>new features</0> are added.<1/>No spam. Unsubscribe anytime."
          components={{
            0: <b />,
            1: <br />,
          }}
        />
      </div>
    </AppDialog>
  );
}
