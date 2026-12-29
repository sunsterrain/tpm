import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";
import type { IconButton } from "../../../shared/ui/IconButton.tsx";
import { tooltip } from "../../../shared/ui/tooltip.ts";
import { SplitRow } from "../../../shared/ui/SplitRow.tsx";
import { MultiResponseTitle, DeleteText } from "./ResponseItemElements.tsx";
import { Text } from "../../../shared/ui/Text.tsx";
import { ResponseIconBadge } from "../ui/ResponseIconBadge.tsx";
import { ArrowRightFromFrameIcon } from "../../../shared/icons/ArrowRightFromFrameIcon.tsx";
import { CornerModelIcon } from "../ui/CornerModelIcon.tsx";
import { ModelAndProviderIcons } from "../../models/ModelAndProviderIcons.tsx";
import { RedCornerDot } from "../ui/RedCornerDot.tsx";
import { Row } from "../../../shared/ui/Row.tsx";
import { ResponseToolButton } from "../ui/ResponseToolButton.tsx";
import { NarrowResponseIcon } from "./NarrowResponseIcon.tsx";
import { WidenResponseIcon } from "./WidenResponseIcon.tsx";
import { SidebarIconButton } from "../../settings/ui/SidebarIconButton.tsx";
import { CheckIcon } from "../../../shared/icons/CheckIcon.tsx";
import { ConfirmationButton } from "../../../shared/ui/ConfirmationButton.tsx";
import { Trans, useLingui } from "@lingui/react";
import { TrashIcon } from "../../../shared/icons/TrashIcon.tsx";
import { InfoCircleIcon } from "../../../shared/icons/InfoCircleIcon.tsx";
import type { Model, ModelBranch } from "../../../shared/types";
import type { MouseEventHandler, ComponentProps } from "react";

type PrimaryResponseButtonProps = Omit<ComponentProps<typeof IconButton>, "isPrimary"> & {
  isPrimary: boolean;
};

function PrimaryResponseButton({ isPrimary, ...props }: PrimaryResponseButtonProps) {
  return (
    <ResponseToolButton
      className={joinClassNames(
        "dark:hover:text-white/80",
        isPrimary ? "text-green-500" : "text-gray-400 hover:text-gray-500 ",
      )}
      {...props}
    />
  );
}

interface ResponseHeaderProps {
  onTitleClick: MouseEventHandler<HTMLButtonElement>;
  response: ModelBranch;
  modelInfo: Model;
  setWidenResponse: (nextStateOrUpdater: boolean) => void;
  widenResponse: boolean;
  readOnly: boolean;
  finalized: boolean;
  onClickSetPrimary: MouseEventHandler<HTMLButtonElement>;
  isPrimary: boolean;
  onDelete: (id: string) => void;
  showMultiResponseInfo: boolean | undefined;
  onShowResponseInfo: MouseEventHandler<HTMLButtonElement>;
}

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
}: ResponseHeaderProps) {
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
          {widenResponse ? <NarrowResponseIcon size="5" /> : <WidenResponseIcon size="5" />}
        </ResponseToolButton>
        {readOnly || finalized ? null : (
          <PrimaryResponseButton
            data-element-id="multi-response-set-primary-button"
            onClick={onClickSetPrimary}
            isPrimary={isPrimary}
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
            {isPrimary ? <SidebarIconButton size="5" /> : <CheckIcon size="5" />}
          </PrimaryResponseButton>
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
            <TrashIcon size="5" />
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
            <InfoCircleIcon size="5" />
          </ResponseToolButton>
        ) : null}
      </Row>
    </SplitRow>
  );
}
