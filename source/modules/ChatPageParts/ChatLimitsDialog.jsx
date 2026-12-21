import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import * as React from "react";
import "../ChatPage.jsx";
import {
  LIMIT_RULE_TYPE,
  LIMIT_BY,
} from "../providers/UsageLimitUtilities.jsx";
import { AppDialog } from "../Dialog.jsx";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import * as ReactJsxRuntime from "react/jsx-runtime";
export function ChatLimitsDialog({
  open,
  setOpen,
  modelID,
  characterID,
  pluginUUIDs = [],
}) {
  let [i, r] = React.useState(false),
    [l, o] = React.useState(false),
    [d, c] = React.useState([]),
    u = pluginUUIDs.length ? pluginUUIDs.join(",") : "",
    m = React.useCallback(async () => {
      try {
        r(true);
        o("");
        let uRLSearchParams = new URLSearchParams(
            Object.entries({
              characterID,
              modelID,
              pluginUUIDs: u,
            })
              .filter(([, e]) => null != e && "" !== e)
              .map(([e, t]) => [e, String(t)]),
          ),
          t = await fetch(
            `/api/hosted-users/applicable-limits?${uRLSearchParams.toString()}`,
          ).then((e) => e.json());
        c(t?.applicableLimits || []);
      } catch (error) {
        o(
          i18n._({
            id: "fWsBTs",
          }),
        );
      } finally {
        r(false);
      }
    }, [modelID, characterID, u]);
  React.useEffect(() => {
    open && m();
  }, [open, m]);
  return (
    <AppDialog
      data-element-id="chat-limits-dialog"
      open={open}
      setOpen={setOpen}
      showCloseButton={true}
    >
      <h2 className="text-center text-xl font-bold">
        <Trans id="6BDqha" />
      </h2>
      <div className="space-y-8 mt-4">
        {i ? (
          <div className="flex justify-center">
            <LoadingSpinner />
          </div>
        ) : l ? (
          <p className="text-center text-red-500">{l}</p>
        ) : 0 === d.length ? (
          <p className="text-center">
            <Trans id="_8bJTq" />
          </p>
        ) : (
          <div>
            <ul className="list-disc space-y-2 px-4 mt-4">
              {d.map((e, t) =>
                e.limitBy === LIMIT_RULE_TYPE.MESSAGES_BY_TIME ? (
                  <li key={t}>
                    {e.entity === LIMIT_BY.PLUGIN ? (
                      <ReactJsxRuntime.Fragment>
                        <b>
                          {e.name} <Trans id="eUZysV" />
                        </b>
                        {":"}{" "}
                        <Trans
                          id="Tr56w4"
                          values={{
                            0: e.quantity,
                          }}
                        />
                      </ReactJsxRuntime.Fragment>
                    ) : (
                      <Trans
                        id="Cwe7mf"
                        values={{
                          0: e.quantity,
                        }}
                      />
                    )}{" "}
                    {"hour" === e.timeUnit ? (
                      <Trans
                        id="6UqxzA"
                        values={{
                          0: e.timeValue,
                        }}
                      />
                    ) : "day" === e.timeUnit ? (
                      <Trans
                        id="Betvyb"
                        values={{
                          0: e.timeValue,
                        }}
                      />
                    ) : (
                      <Trans
                        id="BRJBtW"
                        values={{
                          0: e.timeValue,
                        }}
                      />
                    )}
                    {","}{" "}
                    <b>
                      <Trans
                        id="2OP12J"
                        values={{
                          0: e.usage,
                          1: e.quantity,
                        }}
                      />
                    </b>
                  </li>
                ) : e.limitBy ===
                  LIMIT_RULE_TYPE.CHARACTERS_BY_MESSAGE_AND_TIME ? (
                  <li key={t}>
                    <Trans
                      id="IPXOXm"
                      values={{
                        0: e.quantity,
                      }}
                    />{" "}
                    {"hour" === e.timeUnit ? (
                      <Trans
                        id="6UqxzA"
                        values={{
                          0: e.timeValue,
                        }}
                      />
                    ) : "day" === e.timeUnit ? (
                      <Trans
                        id="Betvyb"
                        values={{
                          0: e.timeValue,
                        }}
                      />
                    ) : (
                      <Trans
                        id="BRJBtW"
                        values={{
                          0: e.timeValue,
                        }}
                      />
                    )}
                    {","}{" "}
                    <b>
                      <Trans
                        id="2OP12J"
                        values={{
                          0: e.usage || 0,
                          1: e.quantity,
                        }}
                      />
                    </b>
                  </li>
                ) : e.limitBy === LIMIT_RULE_TYPE.CHARACTERS_BY_MESSAGE ? (
                  <li key={t}>
                    <Trans
                      id="myhHcE"
                      values={{
                        0: e.quantity,
                      }}
                    />
                  </li>
                ) : e.limitBy === LIMIT_RULE_TYPE.TOKENS_BY_TIME ? (
                  <li key={t}>
                    <Trans
                      id="5xe2p4"
                      values={{
                        0: e.quantity,
                      }}
                    />{" "}
                    {"hour" === e.timeUnit ? (
                      <Trans
                        id="6UqxzA"
                        values={{
                          0: e.timeValue,
                        }}
                      />
                    ) : "day" === e.timeUnit ? (
                      <Trans
                        id="Betvyb"
                        values={{
                          0: e.timeValue,
                        }}
                      />
                    ) : (
                      <Trans
                        id="BRJBtW"
                        values={{
                          0: e.timeValue,
                        }}
                      />
                    )}
                    {","}{" "}
                    <b>
                      <Trans
                        id="2OP12J"
                        values={{
                          0: e.usage || 0,
                          1: e.quantity,
                        }}
                      />
                    </b>
                  </li>
                ) : null,
              )}
            </ul>
          </div>
        )}
      </div>
    </AppDialog>
  );
}
