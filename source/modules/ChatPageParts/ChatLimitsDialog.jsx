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
import "react/jsx-runtime";
import { DialogHeading } from "../components/ui/DialogHeading.jsx";
import { Paragraph } from "../components/ui/Paragraph.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Row } from "../components/ui/Row.jsx";
export function ChatLimitsDialog({
  open,
  setOpen,
  modelID,
  characterID,
  pluginUUIDs = [],
}) {
  let [flag, setFlag] = React.useState(false),
    [flag2, setFlag2] = React.useState(false),
    [items, setItems] = React.useState([]),
    text = pluginUUIDs.length ? pluginUUIDs.join(",") : "",
    callback = React.useCallback(async () => {
      try {
        setFlag(true);
        setFlag2("");
        let uRLSearchParams = new URLSearchParams(
            Object.entries({
              characterID,
              modelID,
              pluginUUIDs: text,
            })
              .filter(([, value]) => value != null && value !== "")
              .map(([value, value2]) => [value, String(value2)]),
          ),
          value3 = await fetch(
            `/api/hosted-users/applicable-limits?${uRLSearchParams.toString()}`,
          ).then((result) => result.json());
        setItems(value3?.applicableLimits || []);
      } catch (error) {
        setFlag2(
          i18n._({
            id: "fWsBTs",
          }),
        );
      } finally {
        setFlag(false);
      }
    }, [modelID, characterID, text]);
  React.useEffect(() => {
    open && callback();
  }, [open, callback]);
  return (
    <AppDialog
      data-element-id="chat-limits-dialog"
      open={open}
      setOpen={setOpen}
      showCloseButton={true}
    >
      <DialogHeading weight="bold">
        <Trans id="6BDqha" />
      </DialogHeading>
      <Stack space="8" mt="4">
        {flag ? (
          <Row justify="center" align="none">
            <LoadingSpinner />
          </Row>
        ) : flag2 ? (
          <Paragraph layout="center" tone="error">
            {flag2}
          </Paragraph>
        ) : items.length === 0 ? (
          <Paragraph layout="center">
            <Trans id="_8bJTq" />
          </Paragraph>
        ) : (
          <div>
            <Stack as="ul" className="list-disc" space="2" px="4" mt="4">
              {items.map((item, index) =>
                item.limitBy === LIMIT_RULE_TYPE.MESSAGES_BY_TIME ? (
                  <li key={index}>
                    {item.entity === LIMIT_BY.PLUGIN ? (
                      <>
                        <b>
                          {item.name} <Trans id="eUZysV" />
                        </b>
                        {":"}{" "}
                        <Trans
                          id="Tr56w4"
                          values={{
                            0: item.quantity,
                          }}
                        />
                      </>
                    ) : (
                      <Trans
                        id="Cwe7mf"
                        values={{
                          0: item.quantity,
                        }}
                      />
                    )}{" "}
                    {item.timeUnit === "hour" ? (
                      <Trans
                        id="6UqxzA"
                        values={{
                          0: item.timeValue,
                        }}
                      />
                    ) : item.timeUnit === "day" ? (
                      <Trans
                        id="Betvyb"
                        values={{
                          0: item.timeValue,
                        }}
                      />
                    ) : (
                      <Trans
                        id="BRJBtW"
                        values={{
                          0: item.timeValue,
                        }}
                      />
                    )}
                    {","}{" "}
                    <b>
                      <Trans
                        id="2OP12J"
                        values={{
                          0: item.usage,
                          1: item.quantity,
                        }}
                      />
                    </b>
                  </li>
                ) : item.limitBy ===
                  LIMIT_RULE_TYPE.CHARACTERS_BY_MESSAGE_AND_TIME ? (
                  <li key={index}>
                    <Trans
                      id="IPXOXm"
                      values={{
                        0: item.quantity,
                      }}
                    />{" "}
                    {item.timeUnit === "hour" ? (
                      <Trans
                        id="6UqxzA"
                        values={{
                          0: item.timeValue,
                        }}
                      />
                    ) : item.timeUnit === "day" ? (
                      <Trans
                        id="Betvyb"
                        values={{
                          0: item.timeValue,
                        }}
                      />
                    ) : (
                      <Trans
                        id="BRJBtW"
                        values={{
                          0: item.timeValue,
                        }}
                      />
                    )}
                    {","}{" "}
                    <b>
                      <Trans
                        id="2OP12J"
                        values={{
                          0: item.usage || 0,
                          1: item.quantity,
                        }}
                      />
                    </b>
                  </li>
                ) : item.limitBy === LIMIT_RULE_TYPE.CHARACTERS_BY_MESSAGE ? (
                  <li key={index}>
                    <Trans
                      id="myhHcE"
                      values={{
                        0: item.quantity,
                      }}
                    />
                  </li>
                ) : item.limitBy === LIMIT_RULE_TYPE.TOKENS_BY_TIME ? (
                  <li key={index}>
                    <Trans
                      id="5xe2p4"
                      values={{
                        0: item.quantity,
                      }}
                    />{" "}
                    {item.timeUnit === "hour" ? (
                      <Trans
                        id="6UqxzA"
                        values={{
                          0: item.timeValue,
                        }}
                      />
                    ) : item.timeUnit === "day" ? (
                      <Trans
                        id="Betvyb"
                        values={{
                          0: item.timeValue,
                        }}
                      />
                    ) : (
                      <Trans
                        id="BRJBtW"
                        values={{
                          0: item.timeValue,
                        }}
                      />
                    )}
                    {","}{" "}
                    <b>
                      <Trans
                        id="2OP12J"
                        values={{
                          0: item.usage || 0,
                          1: item.quantity,
                        }}
                      />
                    </b>
                  </li>
                ) : null,
              )}
            </Stack>
          </div>
        )}
      </Stack>
    </AppDialog>
  );
}
