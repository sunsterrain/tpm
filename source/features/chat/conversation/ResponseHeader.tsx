import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";
import type { IconButton } from "../../../shared/ui/IconButton.tsx";
import { tooltip } from "../../../shared/ui/tooltip.ts";

import { MultiResponseTitle } from "./ResponseItemElements.tsx";

import { ResponseIconBadge } from "../ui/ResponseIconBadge.tsx";
import { ArrowRightFromFrameIcon } from "../../../shared/icons/ArrowRightFromFrameIcon.tsx";
import { CornerModelIcon } from "../ui/CornerModelIcon.tsx";
import { ModelAndProviderIcons } from "../../models/ModelAndProviderIcons.tsx";
import { RedCornerDot } from "../ui/RedCornerDot.tsx";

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
  const { _: translate } = useLingui();
  return (
    <div className="flex justify-between items-center mb-2">
      <MultiResponseTitle data-element-id="multi-response-title-button" onClick={onTitleClick}>
        <span className="relative">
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
        </span>
        <span className="text-gray-500 font-semibold text-xs">
          {response.combined ? translate("Finalized response") : modelInfo?.title}
        </span>
      </MultiResponseTitle>
      <div className="flex items-center justify-end gap-1">
        <ResponseToolButton
          data-element-id="multi-response-width-button"
          onClick={() => setWidenResponse(!widenResponse)}
          className="text-gray-400 dark:hover:text-white/80 hover:text-gray-500"
          {...tooltip(translate("Adjust width"))}
        >
          {widenResponse ? (
            <NarrowResponseIcon className="w-5 h-5" />
          ) : (
            <WidenResponseIcon className="w-5 h-5" />
          )}
        </ResponseToolButton>
        {readOnly || finalized ? null : (
          <PrimaryResponseButton
            data-element-id="multi-response-set-primary-button"
            onClick={onClickSetPrimary}
            isPrimary={isPrimary}
            {...tooltip(
              translate(
                isPrimary
                  ? {
                      id: "Current primary response",
                    }
                  : {
                      id: "Set as primary response",
                    },
              ),
            )}
          >
            {isPrimary ? (
              <SidebarIconButton className="w-5 h-5" />
            ) : (
              <CheckIcon className="w-5 h-5" />
            )}
          </PrimaryResponseButton>
        )}
        {readOnly ? null : (
          <ConfirmationButton
            data-element-id="multi-response-delete-button"
            onConfirmed={() => onDelete(response.id)}
            confirmText={() => (
              <span className="text-red-500 hover:underline font-semibold text-sm">
                <Trans id="Delete?" />
              </span>
            )}
            className="flex items-center justify-center hover:bg-black/5 dark:hover:bg-white/20 rounded-md transition-colors px-2 text-gray-400 h-9 hover:text-gray-500 dark:hover:text-white/80"
            {...tooltip(translate("Delete this response"))}
          >
            <TrashIcon className="w-5 h-5" />
          </ConfirmationButton>
        )}
        {!readOnly && showMultiResponseInfo ? (
          <ResponseToolButton
            data-element-id="multi-response-info-button"
            onClick={onShowResponseInfo}
            className="dark:hover:text-white/80 text-gray-400 hover:text-gray-500"
            {...tooltip(translate("About this response"))}
            aria-label={translate("About this response")}
          >
            <InfoCircleIcon className="w-5 h-5" />
          </ResponseToolButton>
        ) : null}
      </div>
    </div>
  );
}
