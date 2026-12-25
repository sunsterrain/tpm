import { PLUGIN_PERMISSION_OPTIONS } from "../../shared/constants/ApplicationConstants.js";
import { Stack } from "../../shared/ui/Stack.jsx";
import { LabeledCheckbox } from "../../shared/ui/LabeledCheckbox.jsx";
import { InlineRow } from "../../shared/ui/InlineRow.jsx";
import { ThemedBadge } from "../../shared/ui/ThemedBadge.jsx";
import { AddPluginButton, SearchExpandButton } from "./PluginsElements.jsx";
import { PlusIcon } from "../../services/storage/ChatStorage.jsx";
import { Column } from "../../shared/ui/Column.jsx";
import { joinClassNames } from "../../shared/utils/joinClassNames.js";
import { Heading } from "../../shared/ui/Heading.jsx";
import { WrappingRow } from "../../shared/ui/WrappingRow.jsx";
import { useLingui } from "@lingui/react";
import { useState } from "react";
import { SearchInput } from "../../shared/ui/SearchInput.jsx";
import { SearchIcon } from "../../shared/icons/ClockSearchAndUtilityIcons.jsx";

export function PluginsPermissionCheckboxView({
  permissions,
  setPermissions,
  disabled,
}) {
  if (PLUGIN_PERMISSION_OPTIONS.length === 0) return null;
  return (
    <Stack space="4">
      {PLUGIN_PERMISSION_OPTIONS.map((item) => (
        <LabeledCheckbox
          data-element-id="plugins-permission-checkbox"
          data-element-key={item.id}
          checked={(permissions || []).includes(item.id)}
          onChange={() => {
            const id = item.id;
            if ((permissions || []).includes(id)) {
              setPermissions(
                (permissions || []).filter((permission) => permission !== id),
              );
            } else {
              setPermissions([...(permissions || []), id]);
            }
          }}
          disabled={disabled}
          containerClassName="items-start"
          labelClassName="text-sm"
          label={
            <InlineRow gap="2" className="flex-wrap">
              <span>{item.label}</span>
              <ThemedBadge
                theme="default-light"
                className="font-mono dark:bg-white/10 dark:text-white"
              >
                {item.id}
              </ThemedBadge>
            </InlineRow>
          }
          description={item.description}
          key={item.id}
        />
      ))}
    </Stack>
  );
}

export function AddToStoreCardButton({
  children,
  onClick,
  disabled = false,
  "data-element-id": elementID = "store-add-card-button",
}) {
  return (
    <AddPluginButton
      data-element-id={elementID}
      type="button"
      onClick={onClick}
      disabled={disabled}
    >
      <PlusIcon className="h-6 w-6 shrink-0" aria-hidden="true" />
      <span>{children}</span>
    </AddPluginButton>
  );
}

export function StoreSectionHeader({
  title,
  leading,
  children,
  hidden = false,
}) {
  if (!hidden && (title || leading || children)) {
    return (
      <Column
        justify="between"
        gap="4"
        noShrink
        className={joinClassNames(
          "lg:flex-row lg:items-center",
          leading
            ? "lg:border-b lg:border-slate-200 lg:dark:border-white/20 mb-6"
            : "pb-6",
        )}
      >
        {title ? (
          <Heading nowrap scale="xl2" weight="semibold">
            {title}
          </Heading>
        ) : null}
        {leading}
        {children ? (
          <WrappingRow
            align="center"
            gap="2"
            fullWidth
            className={joinClassNames(
              "md:flex-nowrap",
              leading ? "md:justify-end" : "justify-between",
              title ? "md:w-fit" : "",
            )}
          >
            {children}
          </WrappingRow>
        ) : null}
      </Column>
    );
  }
  return null;
}

export function ExpandingSearchInput({
  value: searchText,
  placeholder,
  onBlur,
  ...rest
}) {
  const { _ } = useLingui();
  const [isExpanded, setIsExpanded] = useState(false);
  const restEntry =
    rest["aria-label"] ||
    placeholder ||
    _({
      id: "A1taO8" /* Search */,
    });
  return isExpanded || searchText ? (
    <SearchInput
      {...rest}
      value={searchText}
      placeholder={placeholder}
      autoFocus={true}
      onBlur={(event) => {
        onBlur?.(event);
        if (!event.currentTarget.value) {
          setIsExpanded(false);
        }
      }}
    />
  ) : (
    <SearchExpandButton
      type="button"
      data-element-id="search-expand-button"
      onClick={() => setIsExpanded(true)}
      aria-label={restEntry}
      aria-expanded={false}
      data-tooltip-id="global"
      data-tooltip-content={restEntry}
    >
      <SearchIcon className="h-5 w-5" aria-hidden="true" />
    </SearchExpandButton>
  );
}
