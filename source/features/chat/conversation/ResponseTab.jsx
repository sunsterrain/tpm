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
  item,
  modelInfoByResponse,
  setActiveResponseID,
  setId,
  scrollToResponse,
  activeResponseID,
  message,
  expandedResponses,
}) {
  const { _: translate } = useLingui();
  return (
    <MultiResponseTab
      data-element-id="multi-response-tab"
      data-element-key={item.id}
      data-tooltip-id="global"
      data-tooltip-content={
        (item.combined
          ? translate({
              id: "ahsC2t" /* Finalized by */,
            })
          : "") + modelInfoByResponse[item.id]?.title || item.model
      }
      onClick={() => {
        setActiveResponseID(item.id);
        setId(item.id);
        scrollToResponse(item.id);
      }}
      className={joinClassNames(
        "sm:p-2 border-b-2",
        item.id === activeResponseID
          ? "border-blue-500"
          : "border-transparent hover:border-blue-300",
      )}
      key={item.id}
    >
      <Text
        position="relative"
        className={joinClassNames(
          item.id === message.primaryResponseID
            ? "outline outline-2 outline-green-500 rounded-full outline-offset-2"
            : "",
        )}
      >
        {item.combined ? (
          <ResponseIconBadge>
            <ArrowRightFromFrameIcon />
            <CornerModelIcon>
              <ModelAndProviderIcons
                model={item.model}
                size="extra-small"
                defaultURL={modelInfoByResponse[item.id]?.iconUrl}
              />
            </CornerModelIcon>
          </ResponseIconBadge>
        ) : (
          <ModelAndProviderIcons
            model={item.model}
            size="rounded-small"
            defaultURL={modelInfoByResponse[item.id]?.iconUrl}
          />
        )}
        {item.error ? <RedCornerDot /> : null}
        {expandedResponses[item.id] ? <UnreadResponseDot /> : null}
      </Text>
    </MultiResponseTab>
  );
}
