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
          <span className="whitespace-nowrap">
            <Trans id="5lWFkC" />
          </span>
        </ThemedButton>
      ) : hasPreviews ? (
        <ThemedButton
          data-element-id="add-skill-install-button"
          type="button"
          theme="green"
          onClick={onInstall}
          disabled={installing || 0 === installCount}
        >
          {installing ? (
            <LoadingSpinner className="text-white" />
          ) : (
            <PlusIcon className="w-4 h-4 shrink-0" />
          )}
          <span className="whitespace-nowrap">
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
            <Trans id="xGVfLh" />
          </span>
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
    <div className="flex flex-col gap-1.5">
      <label
        htmlFor="add-skill-github-url"
        className="text-sm font-medium text-slate-800 dark:text-slate-200"
      >
        <Trans id="tVCa6I" />
      </label>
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
      <MutedCaptionParagraph>
        <Trans
          id="6KNVO8"
          components={{
            0: <code />,
            1: <code />,
          }}
        />
      </MutedCaptionParagraph>
    </div>
  );
}
import { SkillsSourceLinkView } from "./SkillInstallationDialogParts/SkillsSourceLinkView.jsx";
import { MutedCaptionParagraph } from "../components/text/Muted.jsx";
import { SkillsSelectionToggleAllButton } from "../components/buttons/SkillsSelectionToggleAllButton.jsx";
import { SkillsSelectionItem } from "../components/layout/SkillsSelectionItem.jsx";
function SkillPreview({ preview }) {
  let { catalogueEntry, repackagedBlob, resourceZipSize } = preview,
    skill = catalogueEntry?.skill || {},
    size = Number.isFinite(resourceZipSize)
      ? resourceZipSize
      : repackagedBlob?.size;
  return (
    <div className="rounded-xl border border-green-200 dark:border-green-700/50 bg-green-50/60 dark:bg-green-900/15 p-3 sm:p-4">
      <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-green-700 dark:text-green-400 mb-3">
        <SidebarIconButton className="w-4 h-4" />
        <Trans id="33bEjA" />
      </div>
      <div className="flex gap-3">
        <SparkleHexagonIcon className="w-9 h-9 shrink-0 text-slate-600 dark:text-slate-300 mt-0.5" />
        <div className="min-w-0 flex-1 space-y-1.5">
          <div className="flex items-baseline gap-2 flex-wrap">
            <span className="font-semibold text-slate-900 dark:text-white truncate">
              {catalogueEntry.title}
            </span>
            {skill.name ? (
              <span className="text-xs text-slate-500 dark:text-slate-400 font-mono">
                {skill.name}
              </span>
            ) : null}
          </div>
          {skill.description ? (
            <p className="text-sm text-slate-700 dark:text-slate-300 break-words">
              {skill.description}
            </p>
          ) : null}
          {size ? (
            <div className="flex flex-wrap gap-1.5 pt-1">
              <SkillInstallationDialogView>
                <Trans id="7zcrGU" /> {formatBytes(size)}
              </SkillInstallationDialogView>
            </div>
          ) : null}
          {skill.sourceURL ? (
            <div className="pt-0.5 text-xs">
              <SkillsSourceLinkView sourceURL={skill.sourceURL} />
            </div>
          ) : null}
        </div>
      </div>
    </div>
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
    <div className="rounded-xl border border-green-200 dark:border-green-700/50 bg-green-50/60 dark:bg-green-900/15 p-3 sm:p-4">
      <div className="flex items-center justify-between gap-3 mb-3">
        <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-green-700 dark:text-green-400">
          <SidebarIconButton className="w-4 h-4" />
          <Trans
            id="cydPNE"
            values={{
              0: previews.length,
            }}
          />
        </div>
        <SkillsSelectionToggleAllButton
          type="button"
          onClick={() => {
            matches
              ? setSelectedNames(new Set())
              : setSelectedNames(new Set(filtered));
          }}
          disabled={disabled}
        >
          {matches ? <Trans id="U-R4tW" /> : <Trans id="wgNoIs" />}
        </SkillsSelectionToggleAllButton>
      </div>
      <ul className="flex flex-col gap-2">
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
            <SkillsSelectionItem
              data-element-key={skill.name}
              key={skill.name || catalogueEntry.id}
            >
              <div className="pt-0.5 w-6 h-6 flex items-center justify-center shrink-0">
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
              </div>
              <SparkleHexagonIcon className="w-7 h-7 shrink-0 text-slate-600 dark:text-slate-300 mt-0.5" />
              <div className="min-w-0 flex-1 space-y-1">
                <div className="flex items-baseline gap-2 flex-wrap">
                  <span className="font-semibold text-sm text-slate-900 dark:text-white truncate">
                    {catalogueEntry.title}
                  </span>
                  {skill.name ? (
                    <span className="text-xs text-slate-500 dark:text-slate-400 font-mono">
                      {skill.name}
                    </span>
                  ) : null}
                </div>
                {skill.description ? (
                  <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2 break-words">
                    {skill.description}
                  </p>
                ) : null}
                {size ? (
                  <div className="flex flex-wrap gap-1.5 pt-0.5">
                    <SkillInstallationDialogView>
                      <Trans id="7zcrGU" /> {formatBytes(size)}
                    </SkillInstallationDialogView>
                  </div>
                ) : null}
              </div>
            </SkillsSelectionItem>
          );
        })}
      </ul>
      {value2 ? (
        <p className="mt-3 text-xs text-slate-500 dark:text-slate-400 italic">
          <Trans id="Ff_C9G" />
        </p>
      ) : null}
    </div>
  );
}
function ArchiveDownloadIcon({
  className = "",
  width = "18px",
  height = "18px",
  ...rest
}) {
  return (
    <svg
      className={className}
      width={width}
      height={height}
      viewBox="0 0 18 18"
      xmlns="http://www.w3.org/2000/svg"
      {...rest}
    >
      <g fill="currentColor">
        <path
          d="m14.75,6.75v6.5c0,1.105-.895,2-2,2h-7.5c-1.105,0-2-.895-2-2v-7"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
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
    </svg>
  );
}
export { SkillInstallationDialog };
export { SkillUrlInput };
export { SkillsSourceLinkView };
export { SkillPreview };
export { SkillPreviewList };
export { ArchiveDownloadIcon };
