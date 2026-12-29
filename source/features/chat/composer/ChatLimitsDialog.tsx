import { LoadingSpinner } from "../../../shared/icons/LoadingSpinner.tsx";
import {
  useCallback,
  useEffect,
  useState,
  type Dispatch,
  type ReactNode,
  type SetStateAction,
} from "react";
import { LIMIT_RULE_TYPE, LIMIT_BY } from "../../account/UsageLimitUtilities.ts";
import { AppDialog } from "../../../shared/ui/Dialog.tsx";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";

import type { ToolCall } from "../../../shared/types";

/** "every 3 hours", "every 2 days" or "every 1 months". */
function LimitPeriod({ limit }: { limit: any }) {
  if (limit.timeUnit === "hour")
    return (
      <Trans
        id="{0, plural, one {per hour} other {every # hours}}"
        values={{ 0: limit.timeValue }}
      />
    );
  if (limit.timeUnit === "day")
    return (
      <Trans id="{0, plural, one {per day} other {every # days}}" values={{ 0: limit.timeValue }} />
    );
  return (
    <Trans
      id="{0, plural, one {per month} other {every # months}}"
      values={{ 0: limit.timeValue }}
    />
  );
}

/** A limit that resets after a period, with how much of it is used. */
function TimedLimitItem({ limit, amount }: { limit: any; amount: ReactNode }) {
  return (
    <li>
      {amount} <LimitPeriod limit={limit} />
      {", "}
      <b>
        <Trans id="{0}/{1} used." values={{ 0: limit.usage || 0, 1: limit.quantity }} />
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
      <div className="flex justify-center">
        <LoadingSpinner />
      </div>
    );
  if (errorText) return <p className="text-center text-red-500">{errorText}</p>;
  if (applicableLimits.length === 0)
    return (
      <p className="text-center">
        <Trans id="There are no limits for this chat!" />
      </p>
    );
  return (
    <div>
      <ul className="list-disc space-y-2 px-4 mt-4">
        {applicableLimits.map((applicableLimit, index) => {
          if (applicableLimit.limitBy === LIMIT_RULE_TYPE.MESSAGES_BY_TIME)
            return (
              <li key={index}>
                {applicableLimit.entity === LIMIT_BY.PLUGIN ? (
                  <>
                    <b>
                      {applicableLimit.name} <Trans id="plugin" />
                    </b>
                    {":"}{" "}
                    <Trans
                      id="{0, plural, one {# call} other {# calls}}"
                      values={{
                        0: applicableLimit.quantity,
                      }}
                    />
                  </>
                ) : (
                  <Trans
                    id="{0, plural, one {# request} other {# requests}}"
                    values={{
                      0: applicableLimit.quantity,
                    }}
                  />
                )}{" "}
                <LimitPeriod limit={applicableLimit} />
                {","}{" "}
                <b>
                  <Trans
                    id="{0}/{1} used."
                    values={{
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
                    id="{0, plural, one {# character} other {# characters}}"
                    values={{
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
                  id="{0, plural, one {# character} other {# characters}} per message."
                  values={{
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
                    id="{0, plural, one {# token} other {# tokens}}"
                    values={{
                      0: applicableLimit.quantity,
                    }}
                  />
                }
              />
            );
          return null;
        })}
      </ul>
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
      setErrorText(i18n._("Something went wrong. Please try again.") as any);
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
      <h2 className="text-center text-xl font-bold">
        <Trans id="Limits" />
      </h2>
      <div className="space-y-8 mt-4">
        <ApplicableLimitsContent
          isLoading={isLoading}
          errorText={errorText}
          applicableLimits={applicableLimits}
        />
      </div>
    </AppDialog>
  );
}
