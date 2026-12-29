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
import { Text } from "../../shared/ui/Text.tsx";
import { Paragraph } from "../../shared/ui/Paragraph.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import { CenteredRow } from "../../shared/ui/CenteredRow.tsx";
import { Column } from "../../shared/ui/Column.tsx";
import { Row } from "../../shared/ui/Row.tsx";
import { SplitRow } from "../../shared/ui/SplitRow.tsx";
import { WrappingRow } from "../../shared/ui/WrappingRow.tsx";
import { GreenCard } from "./ui/GreenCard.tsx";
import { ClampedItemDescription } from "../../shared/ui/text/ClampedItemDescription.tsx";
import { SkillSelectionLink } from "./ui/SkillSelectionLink.tsx";
import { SmallPlusIcon } from "../../shared/ui/icons/SmallPlusIcon.tsx";
import { TruncatedTitle } from "../../shared/ui/text/TruncatedTitle.tsx";
import { WrappingBaselineRow } from "./ui/WrappingBaselineRow.tsx";
import {
  GitHubRepoOrFolderLabel,
  ReadyToInstallRow,
  SkillHeadingPill,
  SkillInstallActions,
  SkillInstallationDialogSidebarIconButton,
  SkillListIcon,
  SkillPreviewIcon,
  SkillSelectionError,
  SkillsSelectionItem,
} from "./SkillInstallationDialogElements.tsx";
import type { Skill, Translate } from "../../shared/types";
import type { MouseEvent, ReactNode } from "react";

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
        <Trans id="dEgA5A" /* Cancel */ />
      </ThemedButton>
      {onSignIn ? (
        <ThemedButton
          data-element-id="add-skill-sign-in-button"
          type="button"
          theme="blue"
          onClick={onSignIn}
        >
          <Text nowrap>
            <Trans id="5lWFkC" /* Sign in */ />
          </Text>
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
          <Text nowrap>
            {installing ? (
              hasMultipleSkills ? (
                <Trans
                  id="3yMqUG"
                  /* Installing {installCurrent} of {installCount}… */ values={{
                    installCurrent,
                    installCount,
                  }}
                />
              ) : (
                <Trans id="ETSnTt" /* Installing skill… */ />
              )
            ) : hasMultipleSkills ? (
              <Trans
                id="nGrYXR"
                /* Install {installCount} skills */ values={{
                  installCount,
                }}
              />
            ) : (
              <Trans id="3qDsdf" /* Install skill */ />
            )}
          </Text>
        </ThemedButton>
      ) : (
        <ThemedButton
          data-element-id="add-skill-continue-button"
          type="submit"
          theme="blue"
          disabled={!canSubmit}
        >
          {validating ? <LoadingSpinner className="text-white" /> : null}
          <Text nowrap>
            <Trans id="xGVfLh" /* Continue */ />
          </Text>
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
  const { _ } = useLingui();
  return (
    <Column gap="1.5">
      <GitHubRepoOrFolderLabel htmlFor="add-skill-github-url">
        <Trans id="tVCa6I" /* GitHub repo or folder */ />
      </GitHubRepoOrFolderLabel>
      <StyledTextInput
        data-element-id="skills-add-github-url-input"
        id="add-skill-github-url"
        type="text"
        required={true}
        value={url}
        onChange={(event) => setUrl(event.target.value)}
        disabled={disabled}
        placeholder={_({
          id: "AN14Dp" /* username/repo or https://github.com/... */,
        })}
        autoComplete="off"
        autoFocus={true}
      />
      <Paragraph scale="xs" tone="soft">
        <Trans
          id="6KNVO8"
          /* Paste a GitHub URL or use the <0><owner>/<repo></0> shorthand. Points to a single skill fo... */ components={{
            0: <code />,
            1: <code />,
          }}
        />
      </Paragraph>
    </Column>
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
      <ReadyToInstallRow>
        <SidebarIconButton size="4" />
        <Trans id="33bEjA" /* Ready to install */ />
      </ReadyToInstallRow>
      <Row gap="3" align="none">
        <SkillPreviewIcon />
        <Stack minZero grow space="1.5">
          <WrappingBaselineRow>
            <Text weight="semibold" tone="strong" truncate>
              {catalogueEntry.title}
            </Text>
            {skill.name ? (
              <Text scale="xs" tone="soft" mono>
                {skill.name}
              </Text>
            ) : null}
          </WrappingBaselineRow>
          {skill.description ? (
            <Paragraph tone="label" scale="sm" breakWords>
              {skill.description}
            </Paragraph>
          ) : null}
          {size ? (
            <WrappingRow gap="1.5" pt="1">
              <SkillBadge>
                <Trans id="7zcrGU" /* Bundle: */ /> {formatBytes(size)}
              </SkillBadge>
            </WrappingRow>
          ) : null}
          {skill.sourceURL ? (
            <Stack pt="0.5" textSize="xs">
              <SkillsSourceLink sourceURL={skill.sourceURL} />
            </Stack>
          ) : null}
        </Stack>
      </Row>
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
  setSelectedNames: (value: (previousSelectedNames: Iterable<string>) => Set<string>) => void;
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
        {...tooltip(
          translate({
            id: "eQkgKV" /* Installed */,
          }),
        )}
      />
    );
  if (isInstalling) return <LoadingSpinner className="text-blue-600 dark:text-blue-400" />;
  if (hasFailed)
    return (
      <AlertCircleIcon
        className="w-5 h-5 text-red-600 dark:text-red-400"
        {...tooltip(
          translate({
            id: "Eje-qh" /* Install failed */,
          }),
        )}
      />
    );
  return (
    <LabeledCheckbox
      data-element-id="skills-selection-item-checkbox"
      checked={isChecked}
      onChange={() => {
        const name = skill.name;
        setSelectedNames((previousSelectedNames) => {
          const previousSelectedNamesSet = new Set(previousSelectedNames);
          if (previousSelectedNamesSet.has(name)) {
            previousSelectedNamesSet.delete(name);
          } else {
            previousSelectedNamesSet.add(name);
          }
          return previousSelectedNamesSet;
        });
      }}
      disabled={disabled}
    />
  );
}

interface SkillPreviewListProps {
  previews: any[];
  selectedNames: Set<any>;
  setSelectedNames: (
    value: Set<any> | ((previousSelectedNames: Iterable<string>) => Set<string>),
  ) => void;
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
      <SplitRow gap="3" mb="3">
        <SkillInstallationDialogSidebarIconButton>
          <SidebarIconButton size="4" />
          <Trans
            id="cydPNE"
            /* Found {0} skills — select which to install */ values={{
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
          noShrink
        >
          {areAllFilteredSelected ? (
            <Trans id="U-R4tW" /* Deselect all */ />
          ) : (
            <Trans id="wgNoIs" /* Select all */ />
          )}
        </SkillSelectionLink>
      </SplitRow>
      <Column as="ul" gap="2">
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
              <CenteredRow pt="0.5" box="6" noShrink>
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
              </CenteredRow>
              <SkillListIcon />
              <Stack minZero grow space="1">
                <WrappingBaselineRow>
                  <TruncatedTitle>{catalogueEntry.title}</TruncatedTitle>
                  {skill.name ? (
                    <Text scale="xs" tone="soft" mono>
                      {skill.name}
                    </Text>
                  ) : null}
                </WrappingBaselineRow>
                {skill.description ? (
                  <ClampedItemDescription>{skill.description}</ClampedItemDescription>
                ) : null}
                {size ? (
                  <WrappingRow gap="1.5" pt="0.5">
                    <SkillBadge>
                      <Trans id="7zcrGU" /* Bundle: */ /> {formatBytes(size)}
                    </SkillBadge>
                  </WrappingRow>
                ) : null}
              </Stack>
            </SkillsSelectionItem>
          );
        })}
      </Column>
      {allFilteredMatch ? (
        <SkillSelectionError>
          <Trans id="Ff_C9G" /* Select at least one skill to continue. */ />
        </SkillSelectionError>
      ) : null}
    </GreenCard>
  );
}
