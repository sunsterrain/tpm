import { LabeledCheckbox } from "../../shared/ui/LabeledCheckbox.jsx";
import { AlertCircleIcon } from "../../shared/icons/AlertCircleIcon.jsx";
import { SidebarIconButton } from "../../shared/ui/SidebarIconButton.jsx";
import { StyledTextInput } from "../../shared/ui/StyledTextInput.jsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.jsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.jsx";
import { Trans, useLingui } from "@lingui/react";
import { formatBytes } from "../../shared/utils/text.js";
import { SkillsSourceLink } from "./SkillsSourceLink.jsx";
import { Text } from "../../shared/ui/Text.jsx";
import { Paragraph } from "../../shared/ui/Paragraph.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";
import { CenteredRow } from "../../shared/ui/CenteredRow.jsx";
import { Column } from "../../shared/ui/Column.jsx";
import { Row } from "../../shared/ui/Row.jsx";
import { SplitRow } from "../../shared/ui/SplitRow.jsx";
import { WrappingRow } from "../../shared/ui/WrappingRow.jsx";
import { GreenCard } from "../../shared/ui/common/GreenCard.jsx";
import { StrokePath } from "../../shared/ui/StrokePath.jsx";
import { SvgIcon } from "../../shared/ui/SvgIcon.jsx";
import { ClampedItemDescription } from "../../shared/ui/text/ClampedItemDescription.jsx";
import { SkillSelectionLink } from "../../shared/ui/buttons/SkillSelectionLink.jsx";
import { SmallPlusIcon } from "../../shared/ui/icons/SmallPlusIcon.jsx";
import { TruncatedTitle } from "../../shared/ui/text/TruncatedTitle.jsx";
import { WrappingBaselineRow } from "../../shared/ui/layout/WrappingBaselineRow.jsx";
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
} from "./SkillInstallationDialogElements.jsx";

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
}) {
  const matches = totalCount > 1;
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
          {installing ? (
            <LoadingSpinner className="text-white" />
          ) : (
            <SmallPlusIcon />
          )}
          <Text nowrap>
            {installing ? (
              matches ? (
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
            ) : matches ? (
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

function SkillBadge({ children }) {
  return <SkillHeadingPill>{children}</SkillHeadingPill>;
}

export function SkillUrlInput({ url, setUrl, disabled }) {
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

export function SkillPreview({ preview }) {
  const { catalogueEntry, repackagedBlob, resourceZipSize } = preview;
  const skill = catalogueEntry?.skill || {};
  const size = Number.isFinite(resourceZipSize)
    ? resourceZipSize
    : repackagedBlob?.size;
  return (
    <GreenCard>
      <ReadyToInstallRow>
        <SidebarIconButton className="w-4 h-4" />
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

export function SkillPreviewList({
  previews,
  selectedNames,
  setSelectedNames,
  disabled,
  installingName,
  completedNames,
  failedName,
}) {
  const { _: translate } = useLingui();
  const completedNames2 = completedNames || new Set();
  const filtered = previews
    .map((preview) => preview.catalogueEntry?.skill?.name)
    .filter(Boolean);
  const matches =
    filtered.length > 0 && filtered.every((item) => selectedNames.has(item));
  const allFilteredMatch = filtered.every((item) => !selectedNames.has(item));
  return (
    <GreenCard>
      <SplitRow gap="3" mb="3">
        <SkillInstallationDialogSidebarIconButton>
          <SidebarIconButton className="w-4 h-4" />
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
            if (matches) {
              setSelectedNames(new Set());
            } else {
              setSelectedNames(new Set(filtered));
            }
          }}
          disabled={disabled}
          noShrink
        >
          {matches ? (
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
          const size = Number.isFinite(resourceZipSize)
            ? resourceZipSize
            : repackagedBlob?.size;
          const isChecked = selectedNames.has(skill.name);
          const name = skill.name && installingName === skill.name;
          const _ = skill.name && completedNames2.has(skill.name);
          const name2 = skill.name && failedName === skill.name;
          return (
            <SkillsSelectionItem
              as="li"
              data-element-id="skills-selection-item"
              data-element-key={skill.name}
              key={skill.name || catalogueEntry.id}
            >
              <CenteredRow pt="0.5" box="6" noShrink>
                {_ ? (
                  <SidebarIconButton
                    className="w-5 h-5 text-green-600 dark:text-green-400"
                    data-tooltip-id="global"
                    data-tooltip-content={translate({
                      id: "eQkgKV" /* Installed */,
                    })}
                  />
                ) : name ? (
                  <LoadingSpinner className="text-blue-600 dark:text-blue-400" />
                ) : name2 ? (
                  <AlertCircleIcon
                    className="w-5 h-5 text-red-600 dark:text-red-400"
                    data-tooltip-id="global"
                    data-tooltip-content={translate({
                      id: "Eje-qh" /* Install failed */,
                    })}
                  />
                ) : (
                  <LabeledCheckbox
                    data-element-id="skills-selection-item-checkbox"
                    checked={isChecked}
                    onChange={() => {
                      const name = skill.name;
                      setSelectedNames((previousSelectedNames) => {
                        const previousSelectedNamesSet = new Set(
                          previousSelectedNames,
                        );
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
                )}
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
                  <ClampedItemDescription>
                    {skill.description}
                  </ClampedItemDescription>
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

export function ArchiveDownloadIcon({
  className = "",
  width = "18px",
  height = "18px",
  ...rest
}) {
  return (
    <SvgIcon
      className={className}
      width={width}
      height={height}
      viewBox="0 0 18 18"
      {...rest}
    >
      <g fill="currentColor">
        <StrokePath d="m14.75,6.75v6.5c0,1.105-.895,2-2,2h-7.5c-1.105,0-2-.895-2-2v-7" />
        <rect
          height="3.5"
          width="14.5"
          fill="none"
          rx="1"
          ry="1"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          transform="translate(-.4164 1.3332) rotate(-8.6003)"
          x="1.4068"
          y="1.6855"
        />
        <polyline
          fill="none"
          points="11.25 10 9 12.25 6.75 10"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
        <line
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          x1="9"
          x2="9"
          y1="12"
          y2="7.75"
        />
      </g>
    </SvgIcon>
  );
}
