import type {
  ElementType,
  ComponentProps,
  MouseEvent,
  ReactNode,
  Dispatch,
  SetStateAction,
} from "react";

import { SparkleHexagonIcon } from "../../shared/icons/SparkleHexagonIcon.tsx";
import { tooltip } from "../../shared/ui/tooltip.ts";
import { LabeledCheckbox } from "../../shared/ui/LabeledCheckbox.tsx";
import { AlertCircleIcon } from "../../shared/icons/AlertCircleIcon.tsx";
import { SidebarIconButton } from "../settings/ui/SidebarIconButton.tsx";
import { StyledTextInput } from "../../shared/ui/StyledTextInput.tsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.tsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { Trans, useLingui } from "@lingui/react";
import { formatBytes } from "../../shared/utils/text.ts";
import { SkillsSourceLink } from "./SkillsSourceLink.tsx";

import { GreenCard } from "./ui/GreenCard.tsx";
import { ClampedItemDescription } from "../../shared/ui/text/ClampedItemDescription.tsx";
import { SkillSelectionLink } from "./ui/SkillSelectionLink.tsx";
import { SmallPlusIcon } from "../../shared/ui/icons/SmallPlusIcon.tsx";
import { TruncatedTitle } from "../../shared/ui/text/TruncatedTitle.tsx";
import { WrappingBaselineRow } from "./ui/WrappingBaselineRow.tsx";

import type { Skill, Translate } from "../../shared/types";
import { toggleInSet } from "../../shared/utils/toggleSelection.ts";

interface SkillInstallationDialogProps {
  hasPreviews: boolean;
  canSubmit: boolean;
  validating: boolean;
  installing: boolean;
  installCount: number;
  totalCount: number;
  completedCount: number;
  onCancel: (event: MouseEvent<any>) => void;
  onInstall: (event: MouseEvent<any>) => void;
  onSignIn?: ((args: MouseEvent<any>) => void) | null;
}

export function SkillInstallationDialog({
  hasPreviews,
  canSubmit,
  validating,
  installing,
  installCount,
  totalCount,
  completedCount,
  onCancel,
  onInstall,
  onSignIn,
}: SkillInstallationDialogProps) {
  const hasMultipleSkills = totalCount > 1;
  const installCurrent = Math.min((completedCount || 0) + 1, installCount);
  return (
    <SkillInstallActions>
      <ThemedButton
        data-element-id="add-skill-cancel-button"
        type="button"
        theme="transparent"
        onClick={onCancel}
        disabled={installing}
      >
        <Trans id="Cancel" />
      </ThemedButton>
      {onSignIn ? (
        <ThemedButton
          data-element-id="add-skill-sign-in-button"
          type="button"
          theme="blue"
          onClick={onSignIn}
        >
          <span className="whitespace-nowrap">
            <Trans id="Sign in" />
          </span>
        </ThemedButton>
      ) : hasPreviews ? (
        <ThemedButton
          data-element-id="add-skill-install-button"
          type="button"
          theme="green"
          onClick={onInstall}
          disabled={installing || installCount === 0}
        >
          {installing ? <LoadingSpinner className="text-white" /> : <SmallPlusIcon />}
          <span className="whitespace-nowrap">
            {installing ? (
              hasMultipleSkills ? (
                <Trans
                  id="Installing {installCurrent} of {installCount}…"
                  values={{
                    installCurrent,
                    installCount,
                  }}
                />
              ) : (
                <Trans id="Installing skill…" />
              )
            ) : hasMultipleSkills ? (
              <Trans
                id="Install {installCount} skills"
                values={{
                  installCount,
                }}
              />
            ) : (
              <Trans id="Install skill" />
            )}
          </span>
        </ThemedButton>
      ) : (
        <ThemedButton
          data-element-id="add-skill-continue-button"
          type="submit"
          theme="blue"
          disabled={!canSubmit}
        >
          {validating ? <LoadingSpinner className="text-white" /> : null}
          <span className="whitespace-nowrap">
            <Trans id="Continue" />
          </span>
        </ThemedButton>
      )}
    </SkillInstallActions>
  );
}

function SkillBadge({ children }: { children: ReactNode }) {
  return <SkillHeadingPill>{children}</SkillHeadingPill>;
}

interface SkillUrlInputProps {
  url: string;
  setUrl: (url: string) => void;
  disabled: boolean;
}

export function SkillUrlInput({ url, setUrl, disabled }: SkillUrlInputProps) {
  const { _: translate } = useLingui();
  return (
    <div className="flex flex-col gap-1.5">
      <label
        className="text-sm font-medium text-slate-800 dark:text-slate-200"
        htmlFor="add-skill-github-url"
      >
        <Trans id="GitHub repo or folder" />
      </label>
      <StyledTextInput
        data-element-id="skills-add-github-url-input"
        id="add-skill-github-url"
        type="text"
        required={true}
        value={url}
        onChange={(event) => setUrl(event.target.value)}
        disabled={disabled}
        placeholder={translate("username/repo or https://github.com/...")}
        autoComplete="off"
        autoFocus={true}
      />
      <p className="text-xs text-slate-500 dark:text-slate-400">
        <Trans
          id="Paste a GitHub URL or use the <0><owner>/<repo></0> shorthand. Points to a single skill folder, or any folder that contains multiple skills (e.g. a <1>skills/</1> subfolder). Public repos only."
          components={{
            0: <code />,
            1: <code />,
          }}
        />
      </p>
    </div>
  );
}

interface SkillPreviewProps {
  preview: { catalogueEntry: any; repackagedBlob: any; resourceZipSize: any };
}

export function SkillPreview({ preview }: SkillPreviewProps) {
  const { catalogueEntry, repackagedBlob, resourceZipSize } = preview;
  const skill = catalogueEntry?.skill || {};
  const size = Number.isFinite(resourceZipSize) ? resourceZipSize : repackagedBlob?.size;
  return (
    <GreenCard>
      <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-green-700 dark:text-green-400 mb-3">
        <SidebarIconButton className="w-4 h-4" />
        <Trans id="Ready to install" />
      </div>
      <div className="flex gap-3">
        <SparkleHexagonIcon className="w-9 h-9 shrink-0 text-slate-600 dark:text-slate-300 mt-0.5" />
        <div className="min-w-0 flex-1 space-y-1.5">
          <WrappingBaselineRow>
            <span className="font-semibold text-slate-900 dark:text-white truncate">
              {catalogueEntry.title}
            </span>
            {skill.name ? (
              <span className="text-xs text-slate-500 dark:text-slate-400 font-mono">
                {skill.name}
              </span>
            ) : null}
          </WrappingBaselineRow>
          {skill.description ? (
            <p className="text-slate-700 dark:text-slate-300 text-sm break-words">
              {skill.description}
            </p>
          ) : null}
          {size ? (
            <div className="flex flex-wrap gap-1.5 pt-1">
              <SkillBadge>
                <Trans id="Bundle:" /> {formatBytes(size)}
              </SkillBadge>
            </div>
          ) : null}
          {skill.sourceURL ? (
            <div className="pt-0.5 text-xs">
              <SkillsSourceLink sourceURL={skill.sourceURL} />
            </div>
          ) : null}
        </div>
      </div>
    </GreenCard>
  );
}

interface SkillInstallationControlProps {
  isInstalled: boolean;
  translate: Translate;
  isInstalling: boolean;
  hasFailed: boolean;
  isChecked: boolean;
  skill: Skill;
  setSelectedNames: Dispatch<SetStateAction<Set<string>>>;
  disabled: boolean;
}

function SkillInstallationControl({
  isInstalled,
  translate,
  isInstalling,
  hasFailed,
  isChecked,
  skill,
  setSelectedNames,
  disabled,
}: SkillInstallationControlProps) {
  if (isInstalled)
    return (
      <SidebarIconButton
        className="w-5 h-5 text-green-600 dark:text-green-400"
        {...tooltip(translate("Installed"))}
      />
    );
  if (isInstalling) return <LoadingSpinner className="text-blue-600 dark:text-blue-400" />;
  if (hasFailed)
    return (
      <AlertCircleIcon
        className="w-5 h-5 text-red-600 dark:text-red-400"
        {...tooltip(translate("Install failed"))}
      />
    );
  return (
    <LabeledCheckbox
      data-element-id="skills-selection-item-checkbox"
      checked={isChecked}
      onChange={() => {
        const name = skill.name;
        setSelectedNames((previousItems) => toggleInSet(previousItems, name));
      }}
      disabled={disabled}
    />
  );
}

interface SkillPreviewListProps {
  previews: any[];
  selectedNames: Set<any>;
  setSelectedNames: Dispatch<SetStateAction<Set<string>>>;
  disabled: boolean;
  installingName: string;
  completedNames: Set<any>;
  failedName: string;
}

export function SkillPreviewList({
  previews,
  selectedNames,
  setSelectedNames,
  disabled,
  installingName,
  completedNames,
  failedName,
}: SkillPreviewListProps) {
  const { _: translate } = useLingui();
  const finishedNames = completedNames || new Set();
  const skillNames = previews.map((preview) => preview.catalogueEntry?.skill?.name).filter(Boolean);
  const areAllFilteredSelected =
    skillNames.length > 0 && skillNames.every((item) => selectedNames.has(item));
  const allFilteredMatch = skillNames.every((item) => !selectedNames.has(item));
  return (
    <GreenCard>
      <div className="flex justify-between items-center gap-3 mb-3">
        <SkillInstallationDialogSidebarIconButton>
          <SidebarIconButton className="w-4 h-4" />
          <Trans
            id="Found {0} skills — select which to install"
            values={{
              0: previews.length,
            }}
          />
        </SkillInstallationDialogSidebarIconButton>
        <SkillSelectionLink
          data-element-id="skills-selection-toggle-all-button"
          type="button"
          onClick={() => {
            if (areAllFilteredSelected) {
              setSelectedNames(new Set());
            } else {
              setSelectedNames(new Set(skillNames));
            }
          }}
          disabled={disabled}
          className="shrink-0"
        >
          {areAllFilteredSelected ? <Trans id="Deselect all" /> : <Trans id="Select all" />}
        </SkillSelectionLink>
      </div>
      <ul className="flex flex-col gap-2">
        {previews.map((preview) => {
          const { catalogueEntry, repackagedBlob, resourceZipSize } = preview;
          const skill = catalogueEntry?.skill || {};
          const size = Number.isFinite(resourceZipSize) ? resourceZipSize : repackagedBlob?.size;
          const isChecked = selectedNames.has(skill.name);
          const isInstalling = skill.name && installingName === skill.name;
          const isInstalled = skill.name && finishedNames.has(skill.name);
          const hasFailed = skill.name && failedName === skill.name;
          return (
            <SkillsSelectionItem
              as="li"
              data-element-id="skills-selection-item"
              data-element-key={skill.name}
              key={skill.name || catalogueEntry.id}
            >
              <div className="flex items-center justify-center pt-0.5 h-6 w-6 shrink-0">
                <SkillInstallationControl
                  isInstalled={isInstalled}
                  translate={translate}
                  isInstalling={isInstalling}
                  hasFailed={hasFailed}
                  isChecked={isChecked}
                  skill={skill}
                  setSelectedNames={setSelectedNames}
                  disabled={disabled}
                />
              </div>
              <SparkleHexagonIcon className="w-7 h-7 shrink-0 text-slate-600 dark:text-slate-300 mt-0.5" />
              <div className="min-w-0 flex-1 space-y-1">
                <WrappingBaselineRow>
                  <TruncatedTitle>{catalogueEntry.title}</TruncatedTitle>
                  {skill.name ? (
                    <span className="text-xs text-slate-500 dark:text-slate-400 font-mono">
                      {skill.name}
                    </span>
                  ) : null}
                </WrappingBaselineRow>
                {skill.description ? (
                  <ClampedItemDescription>{skill.description}</ClampedItemDescription>
                ) : null}
                {size ? (
                  <div className="flex flex-wrap gap-1.5 pt-0.5">
                    <SkillBadge>
                      <Trans id="Bundle:" /> {formatBytes(size)}
                    </SkillBadge>
                  </div>
                ) : null}
              </div>
            </SkillsSelectionItem>
          );
        })}
      </ul>
      {allFilteredMatch ? (
        <p className="mt-3 text-xs text-slate-500 dark:text-slate-400 italic">
          <Trans id="Select at least one skill to continue." />
        </p>
      ) : null}
    </GreenCard>
  );
}

function SkillInstallActions(props: ComponentProps<"div">) {
  return (
    <div
      className="flex flex-col-reverse border-slate-200 dark:border-white/10 gap-2 pt-4 border-t sm:flex-row sm:justify-end"
      {...props}
    />
  );
}

function SkillHeadingPill(props: ComponentProps<"span">) {
  return (
    <span
      className="text-slate-700 dark:text-slate-200 inline-flex items-center bg-white dark:bg-white/10 border-slate-200 dark:border-white/10 text-xs rounded-full px-2 py-0.5 border"
      {...props}
    />
  );
}

function SkillInstallationDialogSidebarIconButton(props: ComponentProps<"div">) {
  return (
    <div
      className="uppercase tracking-wide flex items-center gap-1.5 text-xs font-semibold text-green-700 dark:text-green-400"
      {...props}
    />
  );
}

function SkillsSelectionItem({
  as: Tag = "div",
  ...props
}: ComponentProps<"div"> & { as?: ElementType }) {
  return (
    <Tag
      className="flex items-start rounded-lg border border-slate-200 dark:border-white/10 bg-white dark:bg-white/[0.04] p-3 gap-3"
      {...props}
    />
  );
}
