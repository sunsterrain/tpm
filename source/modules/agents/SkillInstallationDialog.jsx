import { LabeledCheckbox } from "../ui/LabeledCheckbox.jsx";
import { AlertCircleIcon } from "../icons/AlertCircleIcon.jsx";
import { SparkleHexagonIcon } from "../icons/SparkleHexagonIcon.jsx";
import { SidebarIconButton } from "../ui/SidebarIconButton.jsx";
import { StyledTextInput } from "../ui/StyledTextInput.jsx";
import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import "react/jsx-runtime";
import { Trans, useLingui } from "@lingui/react";
import { PlusIcon } from "../ChatStorage.jsx";
import "react";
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
  let matches = totalCount > 1,
    value = Math.min((completedCount || 0) + 1, installCount);
  return (
    <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-2 pt-4 border-t border-slate-200 dark:border-white/10">
      <ThemedButton
        data-element-id="add-skill-cancel-button"
        type="button"
        theme="transparent"
        onClick={onCancel}
        disabled={installing}
      >
        <Trans id="dEgA5A" />
      </ThemedButton>
      {onSignIn ? (
        <ThemedButton
          data-element-id="add-skill-sign-in-button"
          type="button"
          theme="blue"
          onClick={onSignIn}
        >
          <Text nowrap>
            <Trans id="5lWFkC" />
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
                  values={{
                    installCurrent: value,
                    installCount,
                  }}
                />
              ) : (
                <Trans id="ETSnTt" />
              )
            ) : matches ? (
              <Trans
                id="nGrYXR"
                values={{
                  installCount,
                }}
              />
            ) : (
              <Trans id="3qDsdf" />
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
            <Trans id="xGVfLh" />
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
  let { _: _ } = useLingui();
  return (
    <Stack layout="column" gap="1.5">
      <FieldLabel
        htmlFor="add-skill-github-url"
        scale="sm"
        weight="medium"
        className="text-slate-800 dark:text-slate-200"
      >
        <Trans id="tVCa6I" />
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
          id: "AN14Dp",
        })}
        autoComplete="off"
        autoFocus={true}
      />
      <Text as="p" scale="xs" tone="soft">
        <Trans
          id="6KNVO8"
          components={{
            0: <code />,
            1: <code />,
          }}
        />
      </Text>
    </Stack>
  );
}
import { SkillsSourceLinkView } from "./SkillInstallationDialogParts/SkillsSourceLinkView.jsx";
import { Text } from "../components/ui/Text.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { FieldLabel } from "../components/ui/FieldLabel.jsx";
import { GreenCard } from "../components/common/GreenCard.jsx";
import { Button } from "../components/ui/Button.jsx";
import { StrokePath } from "../components/ui/StrokePath.jsx";
import { SvgIcon } from "../components/ui/SvgIcon.jsx";
function SkillPreview({ preview }) {
  let { catalogueEntry, repackagedBlob, resourceZipSize } = preview,
    skill = catalogueEntry?.skill || {},
    size = Number.isFinite(resourceZipSize)
      ? resourceZipSize
      : repackagedBlob?.size;
  return (
    <GreenCard>
      <Stack
        layout="row"
        align="center"
        gap="1.5"
        textSize="xs"
        weight="semibold"
        className="uppercase tracking-wide text-green-700 dark:text-green-400"
        mb="3"
      >
        <SidebarIconButton className="w-4 h-4" />
        <Trans id="33bEjA" />
      </Stack>
      <Stack layout="row" gap="3">
        <SparkleHexagonIcon className="w-9 h-9 shrink-0 text-slate-600 dark:text-slate-300 mt-0.5" />
        <Stack minZero grow space="1.5">
          <Stack layout="row" className="items-baseline" gap="2" wrapItems>
            <Text weight="semibold" tone="strong" truncate>
              {catalogueEntry.title}
            </Text>
            {skill.name ? (
              <Text scale="xs" tone="soft" className="font-mono">
                {skill.name}
              </Text>
            ) : null}
          </Stack>
          {skill.description ? (
            <p className="text-sm text-slate-700 dark:text-slate-300 break-words">
              {skill.description}
            </p>
          ) : null}
          {size ? (
            <Stack layout="wrap" gap="1.5" pt="1">
              <SkillInstallationDialogView>
                <Trans id="7zcrGU" /> {formatBytes(size)}
              </SkillInstallationDialogView>
            </Stack>
          ) : null}
          {skill.sourceURL ? (
            <Stack pt="0.5" textSize="xs">
              <SkillsSourceLinkView sourceURL={skill.sourceURL} />
            </Stack>
          ) : null}
        </Stack>
      </Stack>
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
  let { _: _10 } = useLingui(),
    value = completedNames || new Set(),
    filtered = previews
      .map((preview) => preview.catalogueEntry?.skill?.name)
      .filter(Boolean),
    matches =
      filtered.length > 0 && filtered.every((item) => selectedNames.has(item)),
    value2 = filtered.every((item) => !selectedNames.has(item));
  return (
    <GreenCard>
      <Stack layout="row" align="center" justify="between" gap="3" mb="3">
        <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-green-700 dark:text-green-400">
          <SidebarIconButton className="w-4 h-4" />
          <Trans
            id="cydPNE"
            values={{
              0: previews.length,
            }}
          />
        </div>
        <Button
          data-element-id="skills-selection-toggle-all-button"
          type="button"
          onClick={() => {
            matches
              ? setSelectedNames(new Set())
              : setSelectedNames(new Set(filtered));
          }}
          disabled={disabled}
          variant="linkSoft"
          weight="medium"
          scale="xs"
          noShrink
          className="disabled:opacity-50"
        >
          {matches ? <Trans id="U-R4tW" /> : <Trans id="wgNoIs" />}
        </Button>
      </Stack>
      <Stack as="ul" layout="column" gap="2">
        {previews.map((preview) => {
          let { catalogueEntry, repackagedBlob, resourceZipSize } = preview,
            skill = catalogueEntry?.skill || {},
            size = Number.isFinite(resourceZipSize)
              ? resourceZipSize
              : repackagedBlob?.size,
            isChecked = selectedNames.has(skill.name),
            name = skill.name && installingName === skill.name,
            _ = skill.name && value.has(skill.name),
            name2 = skill.name && failedName === skill.name;
          return (
            <Stack
              as="li"
              data-element-id="skills-selection-item"
              data-element-key={skill.name}
              rounded="lg"
              bordered
              className="border-slate-200 dark:border-white/10 bg-white dark:bg-white/[0.04]"
              padding="3"
              layout="row"
              align="start"
              gap="3"
              key={skill.name || catalogueEntry.id}
            >
              <Stack
                pt="0.5"
                className="w-6 h-6"
                layout="row"
                align="center"
                justify="center"
                noShrink
              >
                {_ ? (
                  <SidebarIconButton
                    className="w-5 h-5 text-green-600 dark:text-green-400"
                    data-tooltip-id="global"
                    data-tooltip-content={_10({
                      id: "eQkgKV",
                    })}
                  />
                ) : name ? (
                  <LoadingSpinner className="text-blue-600 dark:text-blue-400" />
                ) : name2 ? (
                  <AlertCircleIcon
                    className="w-5 h-5 text-red-600 dark:text-red-400"
                    data-tooltip-id="global"
                    data-tooltip-content={_10({
                      id: "Eje-qh",
                    })}
                  />
                ) : (
                  <LabeledCheckbox
                    data-element-id="skills-selection-item-checkbox"
                    checked={isChecked}
                    onChange={() => {
                      var name3;
                      name3 = skill.name;
                      return void setSelectedNames((previousSelectedNames) => {
                        let set = new Set(previousSelectedNames);
                        set.has(name3) ? set.delete(name3) : set.add(name3);
                        return set;
                      });
                    }}
                    disabled={disabled}
                  />
                )}
              </Stack>
              <SparkleHexagonIcon className="w-7 h-7 shrink-0 text-slate-600 dark:text-slate-300 mt-0.5" />
              <Stack minZero grow space="1">
                <Stack
                  layout="row"
                  className="items-baseline"
                  gap="2"
                  wrapItems
                >
                  <Text weight="semibold" scale="sm" tone="strong" truncate>
                    {catalogueEntry.title}
                  </Text>
                  {skill.name ? (
                    <Text scale="xs" tone="soft" className="font-mono">
                      {skill.name}
                    </Text>
                  ) : null}
                </Stack>
                {skill.description ? (
                  <Text
                    as="p"
                    scale="xs"
                    tone="body"
                    className="line-clamp-2 break-words"
                  >
                    {skill.description}
                  </Text>
                ) : null}
                {size ? (
                  <Stack layout="wrap" gap="1.5" pt="0.5">
                    <SkillInstallationDialogView>
                      <Trans id="7zcrGU" /> {formatBytes(size)}
                    </SkillInstallationDialogView>
                  </Stack>
                ) : null}
              </Stack>
            </Stack>
          );
        })}
      </Stack>
      {value2 ? (
        <Text as="p" mt="3" scale="xs" tone="soft" italic>
          <Trans id="Ff_C9G" />
        </Text>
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
