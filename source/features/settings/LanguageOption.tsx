import { LocaleFlag } from "../../i18n/LocaleFlag.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import { TruncatedCaption } from "../../shared/ui/text/TruncatedCaption.tsx";
import { TruncatedTitle } from "../../shared/ui/text/TruncatedTitle.tsx";
import { Button } from "../../shared/ui/Button.tsx";
import { CheckCircleFilledIcon } from "../../shared/icons/CheckCircleFilledIcon.tsx";
import { InlineRow } from "../../shared/ui/InlineRow.tsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.tsx";
import type { ButtonProps } from "../../shared/ui/Button.tsx";
import type { SvgIconProps } from "../../shared/ui/SvgIcon.tsx";
import type { TextProps } from "../../shared/ui/Text.tsx";
import type { ComponentProps } from "react";

function LanguageOptionFrame({
  selected,
  ...props
}: Omit<ButtonProps, "selected"> & { selected: boolean }) {
  return (
    <Button
      rounded="xl"
      layout="row"
      gap="2"
      fullWidth
      transition="colors"
      align="start"
      border
      outlineOffset
      ring
      padding="y2"
      outlineColor="blue"
      outlineWidth="2"
      px="2.5"
      minWidthNone
      className={
        selected
          ? "border-blue-600 bg-blue-50 ring-1 ring-blue-600 dark:border-blue-500 dark:bg-blue-500/10 dark:ring-blue-500"
          : "border-slate-200 hover:border-slate-300 hover:bg-slate-50 dark:border-white/10 dark:hover:border-white/20 dark:hover:bg-white/5"
      }
      {...props}
    />
  );
}

function LanguageFlagFrame(props: TextProps) {
  return (
    <InlineRow noShrink position="relative" w="5" justify="center" className="h-6" {...props} />
  );
}

function SelectedLanguageCheck(props: ComponentProps<typeof CheckCircleFilledIcon>) {
  return (
    <CheckCircleFilledIcon
      className="absolute -bottom-1 -end-1 h-3.5 w-3.5 rounded-full bg-white text-blue-600 dark:bg-zinc-950 dark:text-blue-500"
      {...props}
    />
  );
}

function LanguageLoadingSpinner(props: SvgIconProps) {
  return (
    <LoadingSpinner className="h-4 w-4 shrink-0 text-blue-600 dark:text-blue-500" {...props} />
  );
}

interface LanguageOptionProps {
  language: { locale: string; name: string; nativeName: any };
  selected: boolean;
  switching: boolean;
  onSelect: (localeCookie: string) => void;
}

export function LanguageOption({ language, selected, switching, onSelect }: LanguageOptionProps) {
  const { locale, name, nativeName } = language;
  const showsNativeName = !!nativeName && nativeName !== name;
  return (
    <LanguageOptionFrame
      type="button"
      data-element-id="language-option"
      aria-current={selected ? "true" : undefined}
      aria-busy={switching ? "true" : undefined}
      onClick={() => onSelect(locale)}
      minHeight="14"
      selected={selected}
    >
      <LanguageFlagFrame aria-hidden="true">
        <LocaleFlag locale={locale} size="small" />
        {selected ? <SelectedLanguageCheck /> : null}
      </LanguageFlagFrame>
      <Text minZero grow>
        <TruncatedTitle lang={showsNativeName ? locale : undefined} block weight="medium">
          {showsNativeName ? nativeName : name}
        </TruncatedTitle>
        {showsNativeName ? <TruncatedCaption>{name}</TruncatedCaption> : null}
      </Text>
      {switching ? <LanguageLoadingSpinner /> : null}
    </LanguageOptionFrame>
  );
}
