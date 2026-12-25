import { LoadingSpinner } from "../../../shared/icons/LoadingSpinner.jsx";
import { useCallback, useEffect, useState } from "react";
import {
  LIMIT_RULE_TYPE,
  LIMIT_BY,
} from "../../account/UsageLimitUtilities.js";
import { AppDialog } from "../../../shared/ui/Dialog.jsx";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { DialogHeading } from "../../../shared/ui/DialogHeading.jsx";
import { Paragraph } from "../../../shared/ui/Paragraph.jsx";
import { Stack } from "../../../shared/ui/Stack.jsx";
import { Row } from "../../../shared/ui/Row.jsx";
import { PluginSection } from "./PluginSection.jsx";

export function ChatLimitsDialog({
  open,
  setOpen,
  modelID,
  characterID,
  pluginUUIDs = [],
}) {
  const [showRow, setShowRow] = useState(false);
  const [errorText, setErrorText] = useState(false);
  const [applicableLimits, setApplicableLimits] = useState([]);
  const pluginUUIDs2 = pluginUUIDs.length ? pluginUUIDs.join(",") : "";
  const loadLimits = useCallback(async () => {
    try {
      setShowRow(true);
      setErrorText("");
      const uRLSearchParams = new URLSearchParams(
        Object.entries({
          characterID,
          modelID,
          pluginUUIDs: pluginUUIDs2,
        })
          .filter(([, paramValue]) => paramValue != null && paramValue !== "")
          .map(([paramName, paramValue]) => [paramName, String(paramValue)]),
      );
      const response = await fetch(
        `/api/hosted-users/applicable-limits?${uRLSearchParams.toString()}`,
      ).then((response) => response.json());
      setApplicableLimits(response?.applicableLimits || []);
    } catch (error) {
      setErrorText(
        i18n._({
          id: "fWsBTs" /* Something went wrong. Please try again. */,
        }),
      );
    } finally {
      setShowRow(false);
    }
  }, [modelID, characterID, pluginUUIDs2]);
  useEffect(() => {
    if (open) {
      loadLimits();
    }
  }, [open, loadLimits]);
  return (
    <AppDialog
      data-element-id="chat-limits-dialog"
      open={open}
      setOpen={setOpen}
      showCloseButton={true}
    >
      <DialogHeading weight="bold">
        <Trans id="6BDqha" /* Limits */ />
      </DialogHeading>
      <Stack space="8" mt="4">
        {showRow ? (
          <Row justify="center" align="none">
            <LoadingSpinner />
          </Row>
        ) : errorText ? (
          <Paragraph layout="center" tone="error">
            {errorText}
          </Paragraph>
        ) : applicableLimits.length === 0 ? (
          <Paragraph layout="center">
            <Trans id="_8bJTq" /* There are no limits for this chat! */ />
          </Paragraph>
        ) : (
          <div>
            <PluginSection as="ul">
              {applicableLimits.map((applicableLimit, index) =>
                applicableLimit.limitBy === LIMIT_RULE_TYPE.MESSAGES_BY_TIME ? (
                  <li key={index}>
                    {applicableLimit.entity === LIMIT_BY.PLUGIN ? (
                      <>
                        <b>
                          {applicableLimit.name}{" "}
                          <Trans id="eUZysV" /* plugin */ />
                        </b>
                        {":"}{" "}
                        <Trans
                          id="Tr56w4"
                          /* {0} calls */ values={{
                            0: applicableLimit.quantity,
                          }}
                        />
                      </>
                    ) : (
                      <Trans
                        id="Cwe7mf"
                        /* {0} requests */ values={{
                          0: applicableLimit.quantity,
                        }}
                      />
                    )}{" "}
                    {applicableLimit.timeUnit === "hour" ? (
                      <Trans
                        id="6UqxzA"
                        /* every {0} hours */ values={{
                          0: applicableLimit.timeValue,
                        }}
                      />
                    ) : applicableLimit.timeUnit === "day" ? (
                      <Trans
                        id="Betvyb"
                        /* every {0} days */ values={{
                          0: applicableLimit.timeValue,
                        }}
                      />
                    ) : (
                      <Trans
                        id="BRJBtW"
                        /* every {0} months */ values={{
                          0: applicableLimit.timeValue,
                        }}
                      />
                    )}
                    {","}{" "}
                    <b>
                      <Trans
                        id="2OP12J"
                        /* {0}/{1} used. */ values={{
                          0: applicableLimit.usage,
                          1: applicableLimit.quantity,
                        }}
                      />
                    </b>
                  </li>
                ) : applicableLimit.limitBy ===
                  LIMIT_RULE_TYPE.CHARACTERS_BY_MESSAGE_AND_TIME ? (
                  <li key={index}>
                    <Trans
                      id="IPXOXm"
                      /* {0} characters */ values={{
                        0: applicableLimit.quantity,
                      }}
                    />{" "}
                    {applicableLimit.timeUnit === "hour" ? (
                      <Trans
                        id="6UqxzA"
                        /* every {0} hours */ values={{
                          0: applicableLimit.timeValue,
                        }}
                      />
                    ) : applicableLimit.timeUnit === "day" ? (
                      <Trans
                        id="Betvyb"
                        /* every {0} days */ values={{
                          0: applicableLimit.timeValue,
                        }}
                      />
                    ) : (
                      <Trans
                        id="BRJBtW"
                        /* every {0} months */ values={{
                          0: applicableLimit.timeValue,
                        }}
                      />
                    )}
                    {","}{" "}
                    <b>
                      <Trans
                        id="2OP12J"
                        /* {0}/{1} used. */ values={{
                          0: applicableLimit.usage || 0,
                          1: applicableLimit.quantity,
                        }}
                      />
                    </b>
                  </li>
                ) : applicableLimit.limitBy ===
                  LIMIT_RULE_TYPE.CHARACTERS_BY_MESSAGE ? (
                  <li key={index}>
                    <Trans
                      id="myhHcE"
                      /* {0} characters per message. */ values={{
                        0: applicableLimit.quantity,
                      }}
                    />
                  </li>
                ) : applicableLimit.limitBy ===
                  LIMIT_RULE_TYPE.TOKENS_BY_TIME ? (
                  <li key={index}>
                    <Trans
                      id="5xe2p4"
                      /* {0} tokens */ values={{
                        0: applicableLimit.quantity,
                      }}
                    />{" "}
                    {applicableLimit.timeUnit === "hour" ? (
                      <Trans
                        id="6UqxzA"
                        /* every {0} hours */ values={{
                          0: applicableLimit.timeValue,
                        }}
                      />
                    ) : applicableLimit.timeUnit === "day" ? (
                      <Trans
                        id="Betvyb"
                        /* every {0} days */ values={{
                          0: applicableLimit.timeValue,
                        }}
                      />
                    ) : (
                      <Trans
                        id="BRJBtW"
                        /* every {0} months */ values={{
                          0: applicableLimit.timeValue,
                        }}
                      />
                    )}
                    {","}{" "}
                    <b>
                      <Trans
                        id="2OP12J"
                        /* {0}/{1} used. */ values={{
                          0: applicableLimit.usage || 0,
                          1: applicableLimit.quantity,
                        }}
                      />
                    </b>
                  </li>
                ) : null,
              )}
            </PluginSection>
          </div>
        )}
      </Stack>
    </AppDialog>
  );
}
