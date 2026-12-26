import { tooltip } from "../../../shared/ui/tooltip.js";
import { SplitRow } from "../../../shared/ui/SplitRow.jsx";
import { MultiResponseTitle, DeleteText } from "./ResponseItemElements.jsx";
import { Text } from "../../../shared/ui/Text.jsx";
import { ResponseIconBadge } from "../ui/ResponseIconBadge.jsx";
import { ArrowRightFromFrameIcon } from "../../../shared/icons/ArrowRightFromFrameIcon.jsx";
import { CornerModelIcon } from "../ui/CornerModelIcon.jsx";
import { ModelAndProviderIcons } from "../../models/ModelAndProviderIcons.jsx";
import { RedCornerDot } from "../ui/RedCornerDot.jsx";
import { Row } from "../../../shared/ui/Row.jsx";
import { ResponseToolButton } from "../ui/ResponseToolButton.jsx";
import { NarrowResponseIcon } from "./NarrowResponseIcon.jsx";
import { WidenResponseIcon } from "./WidenResponseIcon.jsx";
import { joinClassNames } from "../../../shared/utils/joinClassNames.js";
import { SidebarIconButton } from "../../settings/ui/SidebarIconButton.jsx";
import { CheckIcon } from "../../../shared/icons/CheckIcon.jsx";
import { ConfirmationButton } from "../../../shared/ui/ConfirmationButton.jsx";
import { Trans, useLingui } from "@lingui/react";
import { TrashIcon } from "../../../shared/icons/TrashIcon.jsx";
import { InfoCircleIcon } from "../../../shared/icons/InfoCircleIcon.jsx";

export function ResponseHeader({
  onTitleClick,
  response,
  modelInfo,
  setWidenResponse,
  widenResponse,
  readOnly,
  finalized,
  onClickSetPrimary,
  isPrimary,
  onDelete,
  showMultiResponseInfo,
  onShowResponseInfo,
}) {
  const { _ } = useLingui();
  return (
    <SplitRow mb="2">
      <MultiResponseTitle data-element-id="multi-response-title-button" onClick={onTitleClick}>
        <Text position="relative">
          {response.combined ? (
            <ResponseIconBadge>
              <ArrowRightFromFrameIcon />
              <CornerModelIcon>
                <ModelAndProviderIcons
                  model={response.model}
                  size="extra-small"
                  defaultURL={modelInfo?.iconUrl}
                />
              </CornerModelIcon>
            </ResponseIconBadge>
          ) : (
            <ModelAndProviderIcons
              model={response.model}
              size="rounded-small"
              defaultURL={modelInfo?.iconUrl}
            />
          )}
          {response.error ? <RedCornerDot /> : null}
        </Text>
        <Text tone="captionGray" weight="semibold" scale="xs">
          {response.combined
            ? _({
                id: "C5ATQG" /* Finalized response */,
              })
            : modelInfo?.title}
        </Text>
      </MultiResponseTitle>
      <Row justify="end" gap="1">
        <ResponseToolButton
          data-element-id="multi-response-width-button"
          onClick={() => setWidenResponse(!widenResponse)}
          tone="grayFaint"
          className="dark:hover:text-white/80 hover:text-gray-500"
          {...tooltip(
            _({
              id: "GIuupZ" /* Adjust width */,
            }),
          )}
        >
          {widenResponse ? (
            <NarrowResponseIcon className="w-5 h-5" />
          ) : (
            <WidenResponseIcon className="w-5 h-5" />
          )}
        </ResponseToolButton>
        {readOnly || finalized ? null : (
          <ResponseToolButton
            data-element-id="multi-response-set-primary-button"
            onClick={onClickSetPrimary}
            className={joinClassNames(
              "dark:hover:text-white/80",
              isPrimary ? "text-green-500" : "text-gray-400 hover:text-gray-500 ",
            )}
            {...tooltip(
              _(
                isPrimary
                  ? {
                      id: "Td1yRL" /* Current primary response */,
                    }
                  : {
                      id: "IihslU" /* Set as primary response */,
                    },
              ),
            )}
          >
            {isPrimary ? (
              <SidebarIconButton className="w-5 h-5" />
            ) : (
              <CheckIcon className="w-5 h-5" />
            )}
          </ResponseToolButton>
        )}
        {readOnly ? null : (
          <ConfirmationButton
            data-element-id="multi-response-delete-button"
            onConfirmed={() => onDelete(response.id)}
            confirmText={() => (
              <DeleteText>
                <Trans id="go7MC4" /* Delete? */ />
              </DeleteText>
            )}
            layout="rowCenter"
            hoverFill="blackGlass"
            rounded="md"
            transition="colors"
            padding="chip"
            tone="grayFaint"
            h="9"
            className="hover:text-gray-500 dark:hover:text-white/80"
            {...tooltip(
              _({
                id: "BMEj6I" /* Delete this response */,
              }),
            )}
          >
            <TrashIcon className="w-5 h-5" />
          </ConfirmationButton>
        )}
        {!readOnly && showMultiResponseInfo ? (
          <ResponseToolButton
            data-element-id="multi-response-info-button"
            onClick={onShowResponseInfo}
            className="dark:hover:text-white/80"
            extraClassName="text-gray-400 hover:text-gray-500"
            {...tooltip(
              _({
                id: "ZCKc3z" /* About this response */,
              }),
            )}
            aria-label={_({
              id: "ZCKc3z" /* About this response */,
            })}
          >
            <InfoCircleIcon className="w-5 h-5" />
          </ResponseToolButton>
        ) : null}
      </Row>
    </SplitRow>
  );
}
