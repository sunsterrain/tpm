import type { ComponentProps } from "react";
import { IconButton } from "../../../shared/ui/IconButton.tsx";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

import { tooltip } from "../../../shared/ui/tooltip.ts";

import { ResponseIconBadge } from "../ui/ResponseIconBadge.tsx";
import { ArrowRightFromFrameIcon } from "../../../shared/icons/ArrowRightFromFrameIcon.tsx";
import { CornerModelIcon } from "../ui/CornerModelIcon.tsx";
import { ModelAndProviderIcons } from "../../models/ModelAndProviderIcons.tsx";
import { RedCornerDot } from "../ui/RedCornerDot.tsx";
import { useLingui } from "@lingui/react";
import type { Message, ModelBranch } from "../../../shared/types";

function ResponseTabIcon({
  primary,
  ...props
}: Omit<ComponentProps<"span">, "primary"> & { primary: boolean }) {
  return (
    <span
      className={`relative ${primary ? "outline outline-2 outline-green-500 rounded-full outline-offset-2" : ""}`}
      {...props}
    />
  );
}

interface ResponseTabProps {
  response: ModelBranch;
  modelInfoByResponse: Record<string, any>;
  onShow: (responseID: string) => void;
  activeResponseID: string | boolean;
  message: Message;
  streamingResponses: Record<string, any>;
}

export function ResponseTab({
  response,
  modelInfoByResponse,
  onShow,
  activeResponseID,
  message,
  streamingResponses,
}: ResponseTabProps) {
  const { _: translate } = useLingui();
  return (
    <MultiResponseTab
      data-element-id="multi-response-tab"
      data-element-key={response.id}
      {...tooltip(
        (response.combined ? translate("Finalized by ") : "") +
          modelInfoByResponse[response.id]?.title || response.model,
      )}
      onClick={() => onShow(response.id)}
      selected={response.id === activeResponseID}
      key={response.id}
    >
      <ResponseTabIcon primary={response.id === message.primaryResponseID}>
        {response.combined ? (
          <ResponseIconBadge>
            <ArrowRightFromFrameIcon />
            <CornerModelIcon>
              <ModelAndProviderIcons
                model={response.model}
                size="extra-small"
                defaultURL={modelInfoByResponse[response.id]?.iconUrl}
              />
            </CornerModelIcon>
          </ResponseIconBadge>
        ) : (
          <ModelAndProviderIcons
            model={response.model}
            size="rounded-small"
            defaultURL={modelInfoByResponse[response.id]?.iconUrl}
          />
        )}
        {response.error ? <RedCornerDot /> : null}
        {streamingResponses[response.id] ? (
          <span className="bottom-0 end-0 h-2 w-2 rounded-full absolute bg-green-500 animate-pulse" />
        ) : null}
      </ResponseTabIcon>
    </MultiResponseTab>
  );
}

type MultiResponseTabProps = Omit<ComponentProps<typeof IconButton>, "selected"> & {
  selected: boolean;
};

function MultiResponseTab({ selected, ...props }: MultiResponseTabProps) {
  return (
    <IconButton
      className={joinClassNames(
        "flex items-center justify-start gap-2 transition-colors whitespace-nowrap sm:p-2 border-b-2",
        selected ? "border-blue-500" : "border-transparent hover:border-blue-300",
      )}
      padding="icon"
      {...props}
    />
  );
}
