import type { Translate } from "../../shared/types";
import { EditPencilIcon } from "../../shared/icons/EditPencilIcon.tsx";
import { OverlappingSquaresIcon } from "../../shared/icons/OverlappingSquaresIcon.tsx";
import { TrashIcon } from "../../shared/icons/TrashIcon.tsx";
import { ConfirmationButton } from "../../shared/ui/ConfirmationButton.tsx";

import { tooltip } from "../../shared/ui/tooltip.ts";
import { joinClassNames } from "../../shared/utils/joinClassNames.ts";
import type { ComponentProps, ElementType, Key, MouseEventHandler } from "react";

const editButtonClasses =
  "focus-visible:outline-slate-900 text-slate-900 dark:text-white disabled:cursor-default disabled:bg-transparent disabled:text-neutral-400 transition-colors hover:bg-slate-900/20 active:bg-slate-900/25 h-10 flex items-center justify-center rounded-xl gap-2";

type ModelIconButtonProps = Omit<ComponentProps<"button">, "icon" | "label"> & {
  icon: ElementType<any>;
  label: Key;
};

function ModelIconButton({ icon: Icon, label, ...props }: ModelIconButtonProps) {
  return (
    <button className={joinClassNames("w-10", editButtonClasses)} {...tooltip(label)} {...props}>
      <Icon className="w-5 h-5" />
    </button>
  );
}

interface ModelEditButtonsProps {
  onEdit: MouseEventHandler<HTMLButtonElement>;
  onDuplicate: MouseEventHandler<HTMLButtonElement>;
  onDelete: () => void;
  disabled: boolean;
  translate: Translate;
}

// Edit, duplicate and delete, for models the user added.
export function ModelEditButtons({
  onEdit,
  onDuplicate,
  onDelete,
  disabled,
  translate,
}: ModelEditButtonsProps) {
  return (
    <div className="flex items-center gap-1">
      <ModelIconButton
        data-element-id="models-detail-edit-button"
        type="submit"
        icon={EditPencilIcon}
        label={translate("Edit")}
        onClick={onEdit}
        disabled={disabled}
      />
      <ModelIconButton
        data-element-id="models-detail-duplicate-button"
        icon={OverlappingSquaresIcon}
        label={translate("Duplicate")}
        onClick={onDuplicate}
        disabled={disabled}
      />
      <ConfirmationButton
        data-element-id="models-detail-delete-button"
        type="submit"
        className={joinClassNames("px-2.5", editButtonClasses)}
        onConfirmed={onDelete}
        disabled={disabled}
        {...tooltip(translate("Delete"))}
      >
        <TrashIcon className="w-5 h-5" />
      </ConfirmationButton>
    </div>
  );
}
