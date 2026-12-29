import { type FieldProps, Field } from "../../../shared/ui/Field.tsx";
import type { ComponentProps, Dispatch, ReactNode, SetStateAction } from "react";

import { EditPencilIcon } from "../../../shared/icons/EditPencilIcon.tsx";

import { Trans } from "@lingui/react";

import { localizeExamplesFolderTitle } from "../history/ExamplesFolderLocalization.ts";
import type { Folder } from "../../../shared/types";

interface ProjectTitleFieldProps {
  isEditingTitle: boolean;
  folderTitle: ReactNode;
  setFolderTitle: Dispatch<any>;
  setIsEditingTitle: Dispatch<SetStateAction<boolean>>;
  folder: Folder;
  locked: boolean;
}

/** Folder title of the project; click it to rename. */
export function ProjectTitleField({
  isEditingTitle,
  folderTitle,
  setFolderTitle,
  setIsEditingTitle,
  folder,
  locked,
}: ProjectTitleFieldProps) {
  return (
    <div className="flex-1 min-w-0">
      <div className="text-slate-600 dark:text-slate-400 text-xs">
        <Trans id="Project" />
      </div>
      {isEditingTitle ? (
        <ProjectSettingsTitle
          data-element-id="project-settings-title-input"
          type="text"
          value={folderTitle}
          onChange={(event) => setFolderTitle(event.target.value)}
          onBlur={() => setIsEditingTitle(false)}
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              setIsEditingTitle(false);
            }
            if (event.key === "Escape") {
              setFolderTitle(folder?.title || "");
              setIsEditingTitle(false);
            }
          }}
          autoFocus={true}
        />
      ) : (
        <ProjectSettingsTitleEditButton
          data-element-id="project-settings-title-edit-button"
          onClick={() => !locked && setIsEditingTitle(true)}
        >
          {folderTitle && folderTitle !== folder.title
            ? folderTitle
            : localizeExamplesFolderTitle(folder)}
          <ProjectIconEditMark />
        </ProjectSettingsTitleEditButton>
      )}
    </div>
  );
}

function ProjectSettingsTitle(props: Omit<FieldProps, "value"> & { value?: any }) {
  return (
    <Field
      className="text-slate-900 dark:text-white rounded-md w-full text-base font-semibold bg-transparent px-2 py-0.5 border-b border-blue-500 outline-none"
      {...props}
    />
  );
}

function ProjectSettingsTitleEditButton(props: ComponentProps<"div">) {
  return (
    <div
      className="flex items-center text-base font-semibold text-slate-900 dark:text-white cursor-pointer hover:text-blue-600 dark:hover:text-blue-400 group gap-1"
      {...props}
    />
  );
}

function ProjectIconEditMark(props: ComponentProps<typeof EditPencilIcon>) {
  return (
    <EditPencilIcon
      className="w-4 h-4 text-slate-600 dark:text-slate-400 group-hover:text-blue-600 dark:group-hover:text-blue-400"
      {...props}
    />
  );
}
