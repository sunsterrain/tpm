import { Stack } from "../../../shared/ui/Stack.jsx";
import { Box } from "../../../shared/ui/Box.jsx";
import { Trans } from "@lingui/react";
import {
  ProjectSettingsTitle,
  ProjectSettingsTitleEditButton,
  ProjectIconEditMark,
} from "./ProjectSettingsElements.jsx";
import { localizeExamplesFolderTitle } from "../history/ExamplesFolderLocalization.js";

/** Folder title of the project; click it to rename. */
export function ProjectTitleField({
  isEditingTitle,
  folderTitle,
  setFolderTitle,
  setIsEditingTitle,
  folder,
  locked,
}) {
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
