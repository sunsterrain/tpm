import type { FieldProps } from "../../shared/ui/Field.tsx";
import { SelectField } from "../../shared/ui/SelectField.tsx";

import type { ComponentProps, Dispatch, SetStateAction } from "react";
import { ChevronRightIcon } from "../../shared/icons/ChevronRightIcon.tsx";
import { SettingsGearIcon } from "../../shared/icons/SettingsGearIcon.tsx";
import { PlusIcon } from "../../shared/icons/PlusIcon.tsx";
import { MinusIcon } from "../../shared/icons/MinusIcon.tsx";

import { PromptGroupCaption } from "./ui/PromptGroupCaption.tsx";

import { Trans, useLingui } from "@lingui/react";

import { PromptTagsInput } from "../agents/PromptTagsInput.tsx";
import { SpacedDisclosure } from "../../shared/ui/common/SpacedDisclosure.tsx";

import { promptEditorExamples } from "./promptLibraryExamples.tsx";

interface PromptOrganizationFieldsProps {
  tags: string[];
  setTags: (
    tags:
      | { id: string; name: string }[]
      | ((prevState: { id: string; name: string }[]) => { id: string; name: string }[])
      | (string | { name: string; id: string })[],
  ) => void;
  tagSuggestions: { id: string; name: string }[];
  showUserGroups: boolean;
  isLimitedToGroups: boolean;
  isExcludedForUserTags: boolean;
  setIsExcludedForUserTags: (value: boolean) => void;
  setIsLimitedToGroups: Dispatch<SetStateAction<boolean>>;
  setDraftTags: (
    tags:
      | { id: string; name: string }[]
      | ((prevState: { id: string; name: string }[]) => { id: string; name: string }[])
      | (string | { name: string; id: string })[],
  ) => void;
  draftTags: any[];
  orgUserGroups: any[];
}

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
}: PromptOrganizationFieldsProps) {
  const { _: translate, i18n } = useLingui();
  return (
    <div className="flex flex-col gap-y-4">
      <PromptGroupCaption>
        <SettingsGearIcon className="w-5 h-5 md:w-4 md:h-4 shrink-0" />
        <Trans id={"Settings & Tips"} />
      </PromptGroupCaption>
      <div className="flex flex-col gap-4">
        <div className="space-y-2">
          <div data-element-id="add-new-prompt-tags" className="font-medium">
            <Trans id="Tags" />
          </div>
          <PromptTagsInput
            data-element-id="prompt-library-form-tags-input"
            tags={tags}
            setTags={setTags}
            allowNew={true}
            suggestions={tagSuggestions}
          />
        </div>
        {showUserGroups && (
          <div className="space-y-2">
            <div className="font-medium">
              <Trans id="Visibility" />
            </div>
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
              <option value="all">{translate("Visible to all users")}</option>
              <option value="onlyTags">
                {translate("Visible only to users in specific groups")}
              </option>
              <option value="exceptTags">
                {translate("Visible to all users except users from specific groups")}
              </option>
            </PromptLibraryFormVisibilitySelect>
          </div>
        )}
        {isLimitedToGroups && (
          <div className="space-y-2">
            <div className="font-medium">
              <Trans id="User Groups" />
            </div>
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
                placeholder={translate("Select groups")}
              />
            </div>
          </div>
        )}
      </div>
      <SpacedDisclosure open={true}>
        <TipsSummary>
          <PromptDetailsChevron />
          <Trans id="Tips" />
        </TipsSummary>
        <div className="ps-5 pe-2">
          <div className="flex flex-col gap-5">
            <div className="space-y-4">
              {promptEditorExamples.map((promptEditorExample) => (
                <details
                  className="group/details no-marker overflow-hidden"
                  key={promptEditorExample.id}
                >
                  <PromptExampleSummary>
                    {i18n._(promptEditorExample.title)}
                    <PlusIcon className="w-5 h-5 md:w-4 md:h-4 group-open/details:hidden block transition-all" />
                    <MinusIcon className="w-5 h-5 md:w-4 md:h-4 group-open/details:block hidden transition-all" />
                  </PromptExampleSummary>
                  <ul className="flex flex-col gap-y-2 py-2 ps-7 pe-3 list-disc">
                    {promptEditorExample.content.map((item, index) => (
                      <li
                        className="text-gray-700 dark:text-gray-200 space-y-1.5 text-sm"
                        key={index}
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </details>
              ))}
            </div>
          </div>
        </div>
      </SpacedDisclosure>
    </div>
  );
}

function PromptLibraryFormVisibilitySelect(props: FieldProps) {
  return (
    <SelectField
      scale="roomy"
      className="rounded-md dark:bg-zinc-700 border-gray-300 border focus:ring-blue-600 focus:border-blue-600"
      layout="animated"
      {...props}
    />
  );
}

function TipsSummary(props: ComponentProps<"summary">) {
  return (
    <summary
      className="flex items-center text-base font-medium gap-1 rounded-md py-2 w-full transition-all cursor-default [&[data-state=open]>svg]:rotate-90"
      {...props}
    />
  );
}

function PromptDetailsChevron(props: ComponentProps<typeof ChevronRightIcon>) {
  return (
    <ChevronRightIcon
      className="w-5 h-5 md:w-4 md:h-4 text-gray-700 dark:text-gray-200 transition-all group-open:rotate-90 rtl:group-open:-rotate-90"
      {...props}
    />
  );
}

function PromptExampleSummary(props: ComponentProps<"summary">) {
  return (
    <summary
      className="flex items-center text-sm font-medium rounded-lg p-3 w-full bg-gray-100 transition-colors justify-between cursor-default dark:bg-zinc-700 hover:bg-gray-200"
      {...props}
    />
  );
}
