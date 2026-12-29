import type { Model } from "../../../shared/types";

import { i18n } from "@lingui/core";

import { HeaderMenuTrigger } from "../../../shared/ui/buttons/HeaderMenuTrigger.tsx";
import { MenuChevronDown } from "../../../shared/ui/icons/MenuChevronDown.tsx";
import { ModelAndProviderIcons } from "../ModelAndProviderIcons.tsx";

interface ModelPickerTriggerProps {
  isOpen: boolean;
  selectedModels: Model[];
  fallbackModelIcon: string;
}

/** Shows the selected model, or up to three icons and a count. */
export function ModelPickerTrigger({
  isOpen,
  selectedModels,
  fallbackModelIcon,
}: ModelPickerTriggerProps) {
  return (
    <HeaderMenuTrigger
      data-element-id="model-picker-menu-button"
      aria-label={i18n._("Choose model")}
      variant={isOpen ? "highlighted" : "toolbar"}
    >
      {selectedModels.length <= 1 ? (
        <>
          <ModelAndProviderIcons
            size="size6"
            model={selectedModels[0]?.id}
            defaultURL={selectedModels[0]?.iconUrl || fallbackModelIcon}
          />
          {selectedModels[0]?.title ? (
            <span className="text-slate-900 dark:text-white text-sm truncate hidden @[430px]/chat-composer:block @[430px]/chat-composer:max-w-[110px] @[500px]/chat-composer:max-w-[150px] @[1500px]/chat-composer:max-w-[200px] leading-tight">
              {selectedModels[0].title}
            </span>
          ) : null}
          <MenuChevronDown />
        </>
      ) : (
        <div className="flex items-center justify-center ps-4 gap-x-1.5">
          {selectedModels.slice(0, 3).map((selectedModel) => (
            <div className="-ms-4" key={selectedModel.id}>
              <ModelAndProviderIcons
                size="size6"
                model={selectedModel.id}
                defaultURL={selectedModel.iconUrl || fallbackModelIcon}
              />
            </div>
          ))}
          {selectedModels.length > 3 ? (
            <span className="font-normal text-sm">+{selectedModels.length - 3}</span>
          ) : null}
          <MenuChevronDown />
        </div>
      )}
    </HeaderMenuTrigger>
  );
}
