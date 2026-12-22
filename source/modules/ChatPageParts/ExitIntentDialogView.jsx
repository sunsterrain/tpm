import * as React from "react";
import "../ChatPage.jsx";
import { AppDialog } from "../Dialog.jsx";
import { handleI18nMessage } from "../i18n/ApiErrorTranslations.jsx";
import { toast } from "react-hot-toast";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { OnVerifyRefreshKeyView } from "./OnVerifyRefreshKeyView.jsx";
import { DialogHeading } from "../components/ui/DialogHeading.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Button } from "../components/ui/Button.jsx";
export function ExitIntentDialogView({ open, setOpen }) {
  let [value, setValue] = React.useState(""),
    [flag, setFlag] = React.useState(false),
    [text, setText] = React.useState(""),
    [refreshKey, setRefreshKey] = React.useState(0),
    [flag2, setFlag2] = React.useState(false),
    handleSubmit = async (event) => {
      event.preventDefault();
      if (!flag && text)
        try {
          setFlag(true);
          let response = await fetch("/api/subsystems/subscribe-newsletter", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              email: value,
              cfToken: text,
            }),
          });
          if (!response.ok) {
            setFlag(false);
            let data = await response.json();
            toast.error(
              handleI18nMessage({
                i18n,
                message: data.userMessage,
              }) ||
                i18n._({
                  id: "kXRNtI",
                }),
              {
                duration: 5e3,
              },
            );
            return;
          }
          setFlag(false);
          setValue("");
          setOpen(false);
          toast.success(
            i18n._({
              id: "hIaynT",
            }),
            {
              duration: 5e3,
            },
          );
        } catch (error) {
          console.error("Error subscribing to newsletter:", error);
          setFlag(false);
          toast.error(
            i18n._({
              id: "kXRNtI",
            }),
            {
              duration: 5e3,
            },
          );
        } finally {
          setText("");
          setRefreshKey((previousRefreshKey) => previousRefreshKey + 1);
        }
    };
  return (
    <AppDialog
      data-element-id="exit-intent-dialog"
      open={open}
      setOpen={setOpen}
      showCloseButton={false}
    >
      <div className="text-6xl text-center my-4 animate-wave">🎁</div>
      <DialogHeading weight="bold">
        <Trans
          id="iEXwEU"
          components={{
            0: (
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-cyan-600 font-extrabold" />
            ),
          }}
        />
      </DialogHeading>
      <Stack my="4" textAlign="center" textSize="sm">
        <Trans
          id="pODLm6"
          components={{
            0: <b />,
          }}
        />
      </Stack>
      <form
        data-element-id="exit-intent-newsletter-form"
        onSubmit={handleSubmit}
      >
        <div>
          <input
            data-element-id="exit-intent-email-input"
            className="w-full px-4 py-2 mt-4 text-base font-semibold text-center border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 text-gray-900"
            placeholder={i18n._({
              id: "C3nD_1",
            })}
            type="email"
            name="email"
            id="email"
            value={value}
            onChange={(event) => setValue(event.target.value)}
            onFocus={() => setFlag2(true)}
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
          className="mt-4 focus:ring-blue-500"
          type="submit"
          disabled={flag || (flag2 && !text)}
        >
          {flag ? <Trans id="GDNcGc" /> : <Trans id="qmm0gd" />}
        </Button>
        {open && flag2 ? (
          <Stack mt="4">
            <OnVerifyRefreshKeyView
              onVerify={setText}
              refreshKey={refreshKey}
            />
          </Stack>
        ) : null}
      </form>
      <Stack textSize="xs" textAlign="center" my="2" className="text-gray-500">
        <Trans
          id="qKRCLC"
          components={{
            0: <b />,
            1: <br />,
          }}
        />
      </Stack>
    </AppDialog>
  );
}
