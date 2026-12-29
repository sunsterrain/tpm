import { joinClassNames } from "../../shared/utils/joinClassNames.ts";
import { LocaleFlag } from "../../i18n/LocaleFlag.tsx";

import { TruncatedCaption } from "../../shared/ui/text/TruncatedCaption.tsx";

import { Button, type ButtonProps } from "../../shared/ui/Button.tsx";
import { CheckCircleFilledIcon } from "../../shared/icons/CheckCircleFilledIcon.tsx";

import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.tsx";

import type { ComponentProps } from "react";

function LanguageOptionFrame({
  selected,
  ...props
}: Omit<ButtonProps, "selected"> & { selected: boolean }) {
  return (
    <Button
      {...props}
      className={joinClassNames(
        `rounded-xl flex items-center gap-2 w-full transition-colors text-start border focus-visible:outline-offset-2 focus-visible:outline py-2 focus-visible:outline-blue-600 focus-visible:outline-2 px-2.5 min-w-0 ${
          selected
            ? "border-blue-600 bg-blue-50 ring-1 ring-blue-600 dark:border-blue-500 dark:bg-blue-500/10 dark:ring-blue-500"
            : "border-slate-200 hover:border-slate-300 hover:bg-slate-50 dark:border-white/10 dark:hover:border-white/20 dark:hover:bg-white/5"
        }`,
        props.className,
      )}
    />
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
      className="min-h-14"
      selected={selected}
    >
      <span
        className="flex items-center shrink-0 relative w-5 justify-center h-6"
        aria-hidden="true"
      >
        <LocaleFlag locale={locale} size="small" />
        {selected ? <SelectedLanguageCheck /> : null}
      </span>
      <span className="min-w-0 flex-1">
        <span
          lang={showsNativeName ? locale : undefined}
          className="text-sm font-medium text-slate-900 dark:text-white truncate block"
        >
          {showsNativeName ? nativeName : name}
        </span>
        {showsNativeName ? <TruncatedCaption>{name}</TruncatedCaption> : null}
      </span>
      {switching ? (
        <LoadingSpinner className="h-4 w-4 shrink-0 text-blue-600 dark:text-blue-500" />
      ) : null}
    </LanguageOptionFrame>
  );
}
