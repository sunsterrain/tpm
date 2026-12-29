import { tooltip } from "../../shared/ui/tooltip.ts";
import { PLUGIN_PERMISSION_OPTIONS } from "../../shared/constants/ApplicationConstants.ts";
import { Stack } from "../../shared/ui/Stack.tsx";
import { LabeledCheckbox } from "../../shared/ui/LabeledCheckbox.tsx";
import { InlineRow } from "../../shared/ui/InlineRow.tsx";
import { ThemedBadge } from "../../shared/ui/ThemedBadge.tsx";
import { AddPluginButton, SearchExpandButton } from "./PluginsElements.tsx";
import { PlusIcon } from "../../shared/icons/PlusIcon.tsx";
import { Column } from "../../shared/ui/Column.tsx";
import { Heading } from "../../shared/ui/Heading.tsx";
import { WrappingRow } from "../../shared/ui/WrappingRow.tsx";
import { useLingui } from "@lingui/react";
import { useState } from "react";
import { SearchInput } from "../../shared/ui/SearchInput.tsx";
import { SearchIcon } from "../../shared/icons/SearchIcon.tsx";
import type {
  ComponentProps,
  Dispatch,
  FocusEvent,
  MouseEventHandler,
  ReactNode,
  SetStateAction,
} from "react";

interface PluginsPermissionCheckboxViewProps {
  permissions: string[];
  setPermissions: Dispatch<SetStateAction<string[]>>;
  disabled: boolean;
}

export function PluginsPermissionCheckboxView({
  permissions,
  setPermissions,
  disabled,
}: PluginsPermissionCheckboxViewProps) {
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
              setPermissions((permissions || []).filter((permission) => permission !== id));
            } else {
              setPermissions([...(permissions || []), id]);
            }
          }}
          disabled={disabled}
          containerClassName="items-start"
          labelClassName="text-sm"
          label={
            <InlineRow gap="2" wrapItems>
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

interface AddToStoreCardButtonProps {
  children: ReactNode;
  onClick: MouseEventHandler<HTMLButtonElement>;
  disabled?: boolean;
  "data-element-id"?: string;
}

export function AddToStoreCardButton({
  children,
  onClick,
  disabled = false,
  "data-element-id": elementID = "store-add-card-button",
}: AddToStoreCardButtonProps) {
  return (
    <AddPluginButton
      icon={<PlusIcon size="6" noShrink aria-hidden="true" />}
      data-element-id={elementID}
      type="button"
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </AddPluginButton>
  );
}

interface StoreSectionHeaderProps {
  title?: ReactNode;
  leading: ReactNode;
  children?: ReactNode;
  hidden?: boolean;
}

export function StoreSectionHeader({
  title,
  leading,
  children,
  hidden = false,
}: StoreSectionHeaderProps) {
  if (!hidden && (title || leading || children)) {
    return (
      <Column
        justify="between"
        gap="4"
        noShrink
        directionLg="row"
        alignLg="center"
        className={
          leading ? "lg:border-b lg:border-slate-200 lg:dark:border-white/20 mb-6" : "pb-6"
        }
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
            wrapItemsMd="nowrap"
            justifyMd={leading ? "end" : undefined}
            justify={leading ? undefined : "between"}
            wMd={title ? "fit" : undefined}
          >
            {children}
          </WrappingRow>
        ) : null}
      </Column>
    );
  }
  return null;
}

type ExpandingSearchInputProps = Omit<
  WithDefaults<ComponentProps<typeof SearchInput>, "value" | "placeholder">,
  "searchText" | "placeholder" | "onBlur"
> & {
  searchText: string;
  placeholder: string;
  onBlur?: (event: FocusEvent<HTMLInputElement>) => void;
};

export function ExpandingSearchInput({
  searchText,
  placeholder,
  onBlur,
  ...rest
}: ExpandingSearchInputProps) {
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
      {...tooltip(restEntry)}
    >
      <SearchIcon size="5" aria-hidden="true" />
    </SearchExpandButton>
  );
}
