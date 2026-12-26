import { tooltip } from "../../../shared/ui/tooltip.js";
import { MultiResponseTab, UnreadResponseDot } from "./MultiResponseGroupElements.jsx";
import { joinClassNames } from "../../../shared/utils/joinClassNames.js";
import { Text } from "../../../shared/ui/Text.jsx";
import { ResponseIconBadge } from "../ui/ResponseIconBadge.jsx";
import { ArrowRightFromFrameIcon } from "../../../shared/icons/ArrowRightFromFrameIcon.jsx";
import { CornerModelIcon } from "../ui/CornerModelIcon.jsx";
import { ModelAndProviderIcons } from "../../models/ModelAndProviderIcons.jsx";
import { RedCornerDot } from "../ui/RedCornerDot.jsx";
import { useLingui } from "@lingui/react";

export function ResponseTab({
  response,
  modelInfoByResponse,
  onShow,
  activeResponseID,
  message,
  streamingResponses,
}) {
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
      className={joinClassNames(
        "sm:p-2 border-b-2",
        response.id === activeResponseID
          ? "border-blue-500"
          : "border-transparent hover:border-blue-300",
      )}
      key={response.id}
    >
      <Text
        position="relative"
        className={joinClassNames(
          response.id === message.primaryResponseID
            ? "outline outline-2 outline-green-500 rounded-full outline-offset-2"
            : "",
        )}
      >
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
      </Text>
    </MultiResponseTab>
  );
}
