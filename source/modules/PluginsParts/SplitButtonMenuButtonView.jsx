import { ChevronDownIcon } from "../icons/ChevronDownIcon.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import { JoinClassNames } from "../ui/JoinClassNames.jsx";
import { Menu, MenuButton, MenuItems, MenuItem } from "@headlessui/react";
import { Trans } from "@lingui/react";
import { Text } from "../components/ui/Text.jsx";
import { Button } from "../components/ui/Button.jsx";
export function SplitButtonMenuButtonView({
  children,
  onClick,
  items,
  className,
  disabled = false,
  "data-element-id": value,
}) {
  return (
    <div className={JoinClassNames("inline-flex items-center", className)}>
      <ThemedButton
        data-element-id={value}
        onClick={onClick}
        className="grow rounded-e-none"
        disabled={disabled}
      >
        {children}
      </ThemedButton>
      <Menu as="div" className="relative -ms-px">
        <MenuButton
          data-element-id="split-button-menu-button"
          disabled={disabled}
          className="h-10 px-2 rounded-xl rounded-s-none border-s border-black/40 inline-flex justify-center items-center text-white bg-blue-600 hover:bg-blue-700 active:bg-blue-800 disabled:cursor-default disabled:opacity-50 focus-visible:outline-blue-600 focus-visible:outline-offset-2 transition-colors"
        >
          <Text srOnly>
            <Trans id="aR3Jrq" />
          </Text>
          <ChevronDownIcon className="w-5 h-5" aria-hidden="true" />
        </MenuButton>
        <MenuItems
          data-element-id="split-button-menu"
          className="antialiased flex flex-col gap-1 justify-center w-60 mt-2 mx-0 p-2 ring-1 ring-slate-200 dark:ring-white/[15%] [--anchor-gap:1px] dark:bg-[--main-dark-popup-color] rounded-xl bg-white shadow-lg focus:outline-none absolute end-0 z-20"
        >
          {items.map(
            ({ id: id, label: label2, Icon: _Viewa, onClick: onClick2 }) => (
              <MenuItem disabled={disabled} key={id}>
                <Button
                  type="button"
                  data-element-id="split-button-menu-item"
                  data-element-key={id}
                  fullWidth
                  rounded="lg"
                  className="text-slate-900"
                  padding="slim"
                  scale="base"
                  layout="rowStart"
                  gap="2"
                  wrap="nowrap"
                  extraClassName="hover:bg-slate-900/20 active:bg-slate-900/25 dark:text-white dark:hover:bg-white/20 dark:active:bg-white/25"
                  onClick={onClick2}
                  disabled={disabled}
                >
                  <_Viewa className="w-[18px] h-[18px] shrink-0" />
                  {label2}
                </Button>
              </MenuItem>
            ),
          )}
        </MenuItems>
      </Menu>
    </div>
  );
}
