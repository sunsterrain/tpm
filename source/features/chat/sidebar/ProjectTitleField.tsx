import { Stack } from "../../../shared/ui/Stack.tsx";
import { Box } from "../../../shared/ui/Box.tsx";
import { Trans } from "@lingui/react";
import {
  ProjectSettingsTitle,
  ProjectSettingsTitleEditButton,
  ProjectIconEditMark,
} from "./ProjectSettingsElements.tsx";
import { localizeExamplesFolderTitle } from "../history/ExamplesFolderLocalization.ts";
import type { Folder } from "../../../shared/types";
import type { Dispatch, ReactNode, SetStateAction } from "react";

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
    <Stack grow minZero>
      <Box tone="body" textSize="xs">
        <Trans id="e0NrBM" /* Project */ />
      </Box>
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
    </Stack>
  );
}
