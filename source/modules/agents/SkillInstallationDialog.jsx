import { LabeledCheckbox } from "../ui/LabeledCheckbox.jsx";
import { AlertCircleIcon } from "../icons/AlertCircleIcon.jsx";
import { SparkleHexagonIcon } from "../icons/SparkleHexagonIcon.jsx";
import { SidebarIconButton } from "../ui/SidebarIconButton.jsx";
import { StyledTextInput } from "../ui/StyledTextInput.jsx";
import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import { Trans, useLingui } from "@lingui/react";
import { PlusIcon } from "../ChatStorage.jsx";
import "../icons/ReactIconsLargeSolidPack.jsx";
import { formatBytes } from "../ChatUtilities.jsx";
function SkillInstallationDialog({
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
    <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-2 pt-4 border-t border-slate-200 dark:border-white/10">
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
            <PlusIcon className="w-4 h-4 shrink-0" />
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
    </div>
  );
}
function SkillInstallationDialogView({ children }) {
  return (
    <span className="inline-flex items-center text-xs px-2 py-0.5 rounded-full bg-white dark:bg-white/10 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-white/10">
      {children}
    </span>
  );
}
function SkillUrlInput({ url, setUrl, disabled }) {
  const { _ } = useLingui();
  return (
    <Column gap="1.5">
      <FieldLabel
        htmlFor="add-skill-github-url"
        scale="sm"
        weight="medium"
        className="text-slate-800 dark:text-slate-200"
      >
        <Trans id="tVCa6I" /* GitHub repo or folder */ />
      </FieldLabel>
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
import { SkillsSourceLink as SkillsSourceLinkView } from "./SkillInstallationDialogParts/SkillsSourceLink.jsx";
import { Text } from "../components/ui/Text.jsx";
import { Paragraph } from "../components/ui/Paragraph.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { CenteredRow } from "../components/ui/CenteredRow.jsx";
import { Column } from "../components/ui/Column.jsx";
import { Row } from "../components/ui/Row.jsx";
import { SplitRow } from "../components/ui/SplitRow.jsx";
import { WrappingRow } from "../components/ui/WrappingRow.jsx";
import { FieldLabel } from "../components/ui/FieldLabel.jsx";
import { GreenCard } from "../components/common/GreenCard.jsx";
import { LinkButton } from "../components/ui/LinkButton.jsx";
import { StrokePath } from "../components/ui/StrokePath.jsx";
import { SvgIcon } from "../components/ui/SvgIcon.jsx";
function SkillPreview({ preview }) {
  const { catalogueEntry, repackagedBlob, resourceZipSize } = preview;
  const skill = catalogueEntry?.skill || {};
  const size = Number.isFinite(resourceZipSize)
    ? resourceZipSize
    : repackagedBlob?.size;
  return (
    <GreenCard>
      <Row
        gap="1.5"
        textSize="xs"
        weight="semibold"
        className="uppercase tracking-wide text-green-700 dark:text-green-400"
        mb="3"
      >
        <SidebarIconButton className="w-4 h-4" />
        <Trans id="33bEjA" /* Ready to install */ />
      </Row>
      <Row gap="3" align="none">
        <SparkleHexagonIcon className="w-9 h-9 shrink-0 text-slate-600 dark:text-slate-300 mt-0.5" />
        <Stack minZero grow space="1.5">
          <Row className="items-baseline" gap="2" wrapItems align="none">
            <Text weight="semibold" tone="strong" truncate>
              {catalogueEntry.title}
            </Text>
            {skill.name ? (
              <Text scale="xs" tone="soft" className="font-mono">
                {skill.name}
              </Text>
            ) : null}
          </Row>
          {skill.description ? (
            <p className="text-sm text-slate-700 dark:text-slate-300 break-words">
              {skill.description}
            </p>
          ) : null}
          {size ? (
            <WrappingRow gap="1.5" pt="1">
              <SkillInstallationDialogView>
                <Trans id="7zcrGU" /* Bundle: */ /> {formatBytes(size)}
              </SkillInstallationDialogView>
            </WrappingRow>
          ) : null}
          {skill.sourceURL ? (
            <Stack pt="0.5" textSize="xs">
              <SkillsSourceLinkView sourceURL={skill.sourceURL} />
            </Stack>
          ) : null}
        </Stack>
      </Row>
    </GreenCard>
  );
}
function SkillPreviewList({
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
        <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-green-700 dark:text-green-400">
          <SidebarIconButton className="w-4 h-4" />
          <Trans
            id="cydPNE"
            /* Found {0} skills — select which to install */ values={{
              0: previews.length,
            }}
          />
        </div>
        <LinkButton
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
          variant="linkSoft"
          weight="medium"
          scale="xs"
          noShrink
          className="disabled:opacity-50"
        >
          {matches ? (
            <Trans id="U-R4tW" /* Deselect all */ />
          ) : (
            <Trans id="wgNoIs" /* Select all */ />
          )}
        </LinkButton>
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
            <Row
              as="li"
              data-element-id="skills-selection-item"
              data-element-key={skill.name}
              rounded="lg"
              bordered
              className="border-slate-200 dark:border-white/10 bg-white dark:bg-white/[0.04]"
              padding="3"
              align="start"
              gap="3"
              key={skill.name || catalogueEntry.id}
            >
              <CenteredRow pt="0.5" className="w-6 h-6" noShrink>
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
                        const set = new Set(previousSelectedNames);
                        if (set.has(name)) {
                          set.delete(name);
                        } else {
                          set.add(name);
                        }
                        return set;
                      });
                    }}
                    disabled={disabled}
                  />
                )}
              </CenteredRow>
              <SparkleHexagonIcon className="w-7 h-7 shrink-0 text-slate-600 dark:text-slate-300 mt-0.5" />
              <Stack minZero grow space="1">
                <Row className="items-baseline" gap="2" wrapItems align="none">
                  <Text weight="semibold" scale="sm" tone="strong" truncate>
                    {catalogueEntry.title}
                  </Text>
                  {skill.name ? (
                    <Text scale="xs" tone="soft" className="font-mono">
                      {skill.name}
                    </Text>
                  ) : null}
                </Row>
                {skill.description ? (
                  <Paragraph
                    scale="xs"
                    tone="body"
                    className="line-clamp-2 break-words"
                  >
                    {skill.description}
                  </Paragraph>
                ) : null}
                {size ? (
                  <WrappingRow gap="1.5" pt="0.5">
                    <SkillInstallationDialogView>
                      <Trans id="7zcrGU" /* Bundle: */ /> {formatBytes(size)}
                    </SkillInstallationDialogView>
                  </WrappingRow>
                ) : null}
              </Stack>
            </Row>
          );
        })}
      </Column>
      {allFilteredMatch ? (
        <Paragraph mt="3" scale="xs" tone="soft" italic>
          <Trans id="Ff_C9G" /* Select at least one skill to continue. */ />
        </Paragraph>
      ) : null}
    </GreenCard>
  );
}
function ArchiveDownloadIcon({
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
export { SkillInstallationDialog };
export { SkillUrlInput };
export { SkillsSourceLinkView };
export { SkillPreview };
export { SkillPreviewList };
export { ArchiveDownloadIcon };
