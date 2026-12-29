import { LoadingSpinner } from "../../../shared/icons/LoadingSpinner.tsx";
import { useCallback, useEffect, useState } from "react";
import { LIMIT_RULE_TYPE, LIMIT_BY } from "../../account/UsageLimitUtilities.ts";
import { AppDialog } from "../../../shared/ui/Dialog.tsx";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { DialogHeading } from "../../../shared/ui/DialogHeading.tsx";
import { Paragraph } from "../../../shared/ui/Paragraph.tsx";
import { Stack } from "../../../shared/ui/Stack.tsx";
import { Row } from "../../../shared/ui/Row.tsx";
import { PluginSection } from "./PluginSection.tsx";
import type { ToolCall } from "../../../shared/types";
import type { Dispatch, ReactNode, SetStateAction } from "react";

/** "every 3 hours", "every 2 days" or "every 1 months". */
function LimitPeriod({ limit }: { limit: any }) {
  if (limit.timeUnit === "hour")
    return <Trans id="6UqxzA" /* every {0} hours */ values={{ 0: limit.timeValue }} />;
  if (limit.timeUnit === "day")
    return <Trans id="Betvyb" /* every {0} days */ values={{ 0: limit.timeValue }} />;
  return <Trans id="BRJBtW" /* every {0} months */ values={{ 0: limit.timeValue }} />;
}

/** A limit that resets after a period, with how much of it is used. */
function TimedLimitItem({ limit, amount }: { limit: any; amount: ReactNode }) {
  return (
    <li>
      {amount} <LimitPeriod limit={limit} />
      {", "}
      <b>
        <Trans
          id="2OP12J"
          /* {0}/{1} used. */ values={{ 0: limit.usage || 0, 1: limit.quantity }}
        />
      </b>
    </li>
  );
}

interface ApplicableLimitsContentProps {
  isLoading: boolean;
  errorText: boolean;
  applicableLimits: any[];
}

function ApplicableLimitsContent({
  isLoading,
  errorText,
  applicableLimits,
}: ApplicableLimitsContentProps) {
  if (isLoading)
    return (
      <Row justify="center" align="none">
        <LoadingSpinner />
      </Row>
    );
  if (errorText)
    return (
      <Paragraph layout="center" tone="error">
        {errorText}
      </Paragraph>
    );
  if (applicableLimits.length === 0)
    return (
      <Paragraph layout="center">
        <Trans id="_8bJTq" /* There are no limits for this chat! */ />
      </Paragraph>
    );
  return (
    <div>
      <PluginSection as="ul">
        {applicableLimits.map((applicableLimit, index) => {
          if (applicableLimit.limitBy === LIMIT_RULE_TYPE.MESSAGES_BY_TIME)
            return (
              <li key={index}>
                {applicableLimit.entity === LIMIT_BY.PLUGIN ? (
                  <>
                    <b>
                      {applicableLimit.name} <Trans id="eUZysV" /* plugin */ />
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
                <LimitPeriod limit={applicableLimit} />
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
            );
          if (applicableLimit.limitBy === LIMIT_RULE_TYPE.CHARACTERS_BY_MESSAGE_AND_TIME)
            return (
              <TimedLimitItem
                key={index}
                limit={applicableLimit}
                amount={
                  <Trans
                    id="IPXOXm"
                    /* {0} characters */ values={{
                      0: applicableLimit.quantity,
                    }}
                  />
                }
              />
            );
          if (applicableLimit.limitBy === LIMIT_RULE_TYPE.CHARACTERS_BY_MESSAGE)
            return (
              <li key={index}>
                <Trans
                  id="myhHcE"
                  /* {0} characters per message. */ values={{
                    0: applicableLimit.quantity,
                  }}
                />
              </li>
            );
          if (applicableLimit.limitBy === LIMIT_RULE_TYPE.TOKENS_BY_TIME)
            return (
              <TimedLimitItem
                key={index}
                limit={applicableLimit}
                amount={
                  <Trans
                    id="5xe2p4"
                    /* {0} tokens */ values={{
                      0: applicableLimit.quantity,
                    }}
                  />
                }
              />
            );
          return null;
        })}
      </PluginSection>
    </div>
  );
}

interface ChatLimitsDialogProps {
  open: boolean | ToolCall;
  setOpen: Dispatch<SetStateAction<boolean>>;
  modelID: string;
  characterID: string;
  pluginUUIDs?: string[];
}

export function ChatLimitsDialog({
  open,
  setOpen,
  modelID,
  characterID,
  pluginUUIDs = [],
}: ChatLimitsDialogProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [errorText, setErrorText] = useState(false);
  const [applicableLimits, setApplicableLimits] = useState<any>([]);
  const pluginUUIDsKey = pluginUUIDs.length ? pluginUUIDs.join(",") : "";
  const loadLimits = useCallback(async () => {
    try {
      setIsLoading(true);
      setErrorText("" as any);
      const urlSearchParams = new URLSearchParams(
        Object.entries({
          characterID,
          modelID,
          pluginUUIDs: pluginUUIDsKey,
        })
          .filter(([, paramValue]) => paramValue != null && paramValue !== "")
          .map(([paramName, paramValue]) => [paramName, String(paramValue)]),
      );
      const response = await fetch(
        `/api/hosted-users/applicable-limits?${urlSearchParams.toString()}`,
      ).then((response) => response.json());
      setApplicableLimits(response?.applicableLimits || []);
    } catch (error) {
      setErrorText(
        i18n._({
          id: "fWsBTs" /* Something went wrong. Please try again. */,
        }) as any,
      );
    } finally {
      setIsLoading(false);
    }
  }, [modelID, characterID, pluginUUIDsKey]);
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
        <ApplicableLimitsContent
          isLoading={isLoading}
          errorText={errorText}
          applicableLimits={applicableLimits}
        />
      </Stack>
    </AppDialog>
  );
}
