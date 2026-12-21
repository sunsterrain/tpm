import * as React from "react";
import "../ChatPage.jsx";
import { AppDialog } from "../Dialog.jsx";
import { handleI18nMessage } from "../i18n/ApiErrorTranslations.jsx";
import { toast } from "react-hot-toast";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { OnVerifyRefreshKeyView } from "./OnVerifyRefreshKeyView.jsx";
import { ExitIntentEmailInput } from "../components/forms/ExitIntentEmailInput.jsx";
import { ExitIntentSubscribeButton } from "../components/buttons/ExitIntentSubscribeButton.jsx";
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
      <h2 className="text-xl font-bold text-center">
        <Trans
          id="iEXwEU"
          components={{
            0: (
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-cyan-600 font-extrabold" />
            ),
          }}
        />
      </h2>
      <div className="my-4 text-center text-sm">
        <Trans
          id="pODLm6"
          components={{
            0: <b />,
          }}
        />
      </div>
      <form
        data-element-id="exit-intent-newsletter-form"
        onSubmit={handleSubmit}
      >
        <div>
          <ExitIntentEmailInput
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
        <ExitIntentSubscribeButton
          type="submit"
          disabled={flag || (flag2 && !text)}
        >
          {flag ? <Trans id="GDNcGc" /> : <Trans id="qmm0gd" />}
        </ExitIntentSubscribeButton>
        {open && flag2 ? (
          <div className="mt-4">
            <OnVerifyRefreshKeyView
              onVerify={setText}
              refreshKey={refreshKey}
            />
          </div>
        ) : null}
      </form>
      <div className="text-xs text-center my-2 text-gray-500">
        <Trans
          id="qKRCLC"
          components={{
            0: <b />,
            1: <br />,
          }}
        />
      </div>
    </AppDialog>
  );
}
