import { Column } from "../../shared/ui/Column.jsx";
import { PromptGroupCaption } from "./ui/PromptGroupCaption.jsx";
import {
  PromptSettingsIcon,
  PromptLibraryFormVisibilitySelect,
  TipsSummary,
  PromptDetailsChevron,
  PromptExampleSummary,
  PromptExampleOpenIcon,
  PromptExampleCloseIcon,
  PromptExampleList,
} from "./PromptFormElements.jsx";
import { Trans, useLingui } from "@lingui/react";
import { Stack } from "../../shared/ui/Stack.jsx";
import { PromptTagsInput } from "../agents/PromptTagsInput.jsx";
import { SpacedDisclosure } from "../../shared/ui/common/SpacedDisclosure.jsx";
import { Box } from "../../shared/ui/Box.jsx";
import { promptEditorExamples } from "./promptLibraryExamples.jsx";

export function PromptOrganizationFields({
  tags,
  setTags,
  tagSuggestions,
  showUserGroups,
  isLimitedToGroups,
  isExcludedForUserTags,
  setIsExcludedForUserTags,
  setIsLimitedToGroups,
  setDraftTags,
  draftTags,
  orgUserGroups,
}) {
  const { _: translate, i18n } = useLingui();
  return (
    <Column gapY="4">
      <PromptGroupCaption>
        <PromptSettingsIcon />
        <Trans id="Ykx85n" /* Settings & Tips */ />
      </PromptGroupCaption>
      <Column gap="4">
        <Stack space="2">
          <Stack data-element-id="add-new-prompt-tags" weight="medium">
            <Trans id="OYHzN1" /* Tags */ />
          </Stack>
          <PromptTagsInput
            data-element-id="prompt-library-form-tags-input"
            tags={tags}
            setTags={setTags}
            allowNew={true}
            suggestions={tagSuggestions}
          />
        </Stack>
        {showUserGroups && (
          <Stack space="2">
            <Stack weight="medium">
              <Trans id="2q_Q7x" /* Visibility */ />
            </Stack>
            <PromptLibraryFormVisibilitySelect
              data-element-id="prompt-library-form-visibility-select"
              value={
                isLimitedToGroups ? (isExcludedForUserTags ? "exceptTags" : "onlyTags") : "all"
              }
              onChange={(event) => {
                const inputValue = event.target.value;
                if (inputValue === "exceptTags") {
                  setIsExcludedForUserTags(true);
                } else {
                  setIsExcludedForUserTags(false);
                }
                if (inputValue == "all") {
                  setIsLimitedToGroups(false);
                  setDraftTags([]);
                } else setIsLimitedToGroups(true);
              }}
            >
              <option value="all">
                {translate({
                  id: "tIbOVw" /* Visible to all users */,
                })}
              </option>
              <option value="onlyTags">
                {translate({
                  id: "29GlL_" /* Visible only to users in specific groups */,
                })}
              </option>
              <option value="exceptTags">
                {translate({
                  id: "wZORIX" /* Visible to all users except users from specific groups */,
                })}
              </option>
            </PromptLibraryFormVisibilitySelect>
          </Stack>
        )}
        {isLimitedToGroups && (
          <Stack space="2">
            <Stack weight="medium">
              <Trans id="FLoqsu" /* User Groups */ />
            </Stack>
            <div>
              <PromptTagsInput
                data-element-id="prompt-library-form-user-groups-input"
                tags={draftTags}
                setTags={setDraftTags}
                allowNew={false}
                suggestions={orgUserGroups?.map((orgUserGroup) => ({
                  id: orgUserGroup.id,
                  name: orgUserGroup.title,
                }))}
                placeholder={translate({
                  id: "H7uKqh" /* Select groups */,
                })}
              />
            </div>
          </Stack>
        )}
      </Column>
      <SpacedDisclosure open={true}>
        <TipsSummary>
          <PromptDetailsChevron />
          <Trans id="x4f8pZ" /* Tips */ />
        </TipsSummary>
        <Box ps="5" pe="2">
          <Column gap="5">
            <Stack space="4">
              {promptEditorExamples.map((promptEditorExample) => (
                <details
                  className="group/details no-marker overflow-hidden"
                  key={promptEditorExample.id}
                >
                  <PromptExampleSummary>
                    {i18n._(promptEditorExample.title)}
                    <PromptExampleOpenIcon />
                    <PromptExampleCloseIcon />
                  </PromptExampleSummary>
                  <PromptExampleList>
                    {promptEditorExample.content.map((item, index) => (
                      <li
                        className="text-sm dark:text-gray-200 text-gray-700 space-y-1.5"
                        key={index}
                      >
                        {item}
                      </li>
                    ))}
                  </PromptExampleList>
                </details>
              ))}
            </Stack>
          </Column>
        </Box>
      </SpacedDisclosure>
    </Column>
  );
}
