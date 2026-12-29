import { Text } from "../../../shared/ui/Text.tsx";
import type { TextProps } from "../../../shared/ui/Text.tsx";
import { tooltip } from "../../../shared/ui/tooltip.ts";
import { MultiResponseTab, UnreadResponseDot } from "./MultiResponseGroupElements.tsx";
import { ResponseIconBadge } from "../ui/ResponseIconBadge.tsx";
import { ArrowRightFromFrameIcon } from "../../../shared/icons/ArrowRightFromFrameIcon.tsx";
import { CornerModelIcon } from "../ui/CornerModelIcon.tsx";
import { ModelAndProviderIcons } from "../../models/ModelAndProviderIcons.tsx";
import { RedCornerDot } from "../ui/RedCornerDot.tsx";
import { useLingui } from "@lingui/react";
import type { Message, ModelBranch } from "../../../shared/types";

function ResponseTabIcon({ primary, ...props }: Omit<TextProps, "primary"> & { primary: boolean }) {
  return (
    <Text
      position="relative"
      className={primary ? "outline outline-2 outline-green-500 rounded-full outline-offset-2" : ""}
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
        (response.combined
          ? translate({
              id: "ahsC2t" /* Finalized by */,
            })
          : "") + modelInfoByResponse[response.id]?.title || response.model,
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
        {streamingResponses[response.id] ? <UnreadResponseDot /> : null}
      </ResponseTabIcon>
    </MultiResponseTab>
  );
}
