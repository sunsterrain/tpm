import { EditPencilIcon } from "../../shared/icons/EditPencilIcon.jsx";
import { OverlappingSquaresIcon } from "../../shared/icons/OverlappingSquaresIcon.jsx";
import { TrashIcon } from "../../shared/icons/TrashIcon.jsx";
import { ConfirmationButton } from "../../shared/ui/ConfirmationButton.jsx";
import { Row } from "../../shared/ui/Row.jsx";
import { tooltip } from "../../shared/ui/tooltip.ts";
import { joinClassNames } from "../../shared/utils/joinClassNames.ts";

const editButtonClasses =
  "focus-visible:outline-slate-900 text-slate-900 dark:text-white disabled:cursor-default disabled:bg-transparent disabled:text-neutral-400 transition-colors hover:bg-slate-900/20 active:bg-slate-900/25 h-10 flex items-center justify-center rounded-xl gap-2";

function ModelIconButton({ icon: Icon, label, ...props }) {
  return (
    <button className={joinClassNames("w-10", editButtonClasses)} {...tooltip(label)} {...props}>
      <Icon className="w-5 h-5" />
    </button>
  );
}

// Edit, duplicate and delete, for models the user added.
export function ModelEditButtons({ onEdit, onDuplicate, onDelete, disabled, translate }) {
  return (
    <Row gap="1">
      <ModelIconButton
        data-element-id="models-detail-edit-button"
        type="submit"
        icon={EditPencilIcon}
        label={translate({ id: "ePK91l" /* Edit */ })}
        onClick={onEdit}
        disabled={disabled}
      />
      <ModelIconButton
        data-element-id="models-detail-duplicate-button"
        icon={OverlappingSquaresIcon}
        label={translate({ id: "euc6Ns" /* Duplicate */ })}
        onClick={onDuplicate}
        disabled={disabled}
      />
      <ConfirmationButton
        data-element-id="models-detail-delete-button"
        type="submit"
        px="2.5"
        className={editButtonClasses}
        onConfirmed={onDelete}
        disabled={disabled}
        {...tooltip(translate({ id: "cnGeoo" /* Delete */ }))}
      >
        <TrashIcon className="w-5 h-5" />
      </ConfirmationButton>
    </Row>
  );
}
