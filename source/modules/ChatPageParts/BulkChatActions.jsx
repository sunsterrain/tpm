import { TrashIcon } from "../icons/TrashIcon.jsx";
import { ConfirmationButton } from "../ui/ConfirmationButton.jsx";
import { EyeOffIcon } from "../icons/EyeOffIcon.jsx";
import { EyeIcon } from "../icons/EyeIcon.jsx";
import { ShuffleIcon } from "../icons/ShuffleIcon.jsx";
import { CloseIcon } from "../icons/CloseIcon.jsx";
import { CheckIcon } from "../icons/CheckIcon.jsx";
import { ChevronDownIcon } from "../icons/ChevronDownIcon.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import "../ChatPage.jsx";
import "../ChatUtilities.jsx";
import { useTextDirection } from "../i18n/TextDirectionHook.jsx";
import { MenuItem } from "@headlessui/react";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import { Stack } from "../components/ui/Stack.jsx";
import { Row } from "../components/ui/Row.jsx";
import { SplitRow } from "../components/ui/SplitRow.jsx";
import { Button } from "../components/ui/Button.jsx";
import { Text } from "../components/ui/Text.jsx";
import { MobileOnlyText } from "../components/common/MobileOnlyText.jsx";
import { Box } from "../components/ui/Box.jsx";
import { Dropdown } from "../components/ui/Dropdown.jsx";
import { MenuPanel } from "../components/ui/MenuPanel.jsx";
import { MenuTrigger } from "../components/ui/MenuTrigger.jsx";
import { PopTransition } from "../components/ui/PopTransition.jsx";
export function BulkChatActions({
  selectedCount,
  contentWidth,
  onSelectAll,
  onDeselectAll,
  onInvertSelections,
  onIncludeInContext,
  onExcludeFromContext,
  onDelete,
  onExit,
}) {
  const { inlineStartPlace } = useTextDirection();
  return (
    <Box px="4" layer="30" transition="all" duration="300">
      <Stack
        fullWidth
        mx="auto"
        pt="2.5"
        transition="all"
        noPrint
        style={{
          maxWidth: contentWidth,
        }}
      >
        <SplitRow gap="4" pb="4">
          <Row gap="2">
            <Dropdown position="relative">
              <MenuTrigger
                data-element-id="chat-select-mode-selection-menu-button"
                as={ThemedButton}
                theme="transparent"
                truncate
              >
                <Trans
                  id="6XtCKk"
                  /* {selectedCount} selected */ values={{
                    selectedCount,
                  }}
                />
                <ChevronDownIcon className="w-4 h-4" />
              </MenuTrigger>
              <PopTransition>
                <MenuPanel
                  data-element-id="chat-select-mode-selection-menu"
                  anchor="top start"
                  ring="glass"
                  fill="popup"
                  rounded="xl"
                  padding="1"
                  offset="up2"
                  layer="50"
                  width="48"
                  quiet
                  shadow="lg"
                >
                  <MenuItem>
                    {({ focus }) => (
                      <Button
                        data-element-id="chat-select-mode-select-all-menu-item"
                        onClick={onSelectAll}
                        rounded="md"
                        layout="row"
                        gap="2"
                        fullWidth
                        scale="sm"
                        padding="slim"
                        group
                        variant={focus ? "highlighted" : undefined}
                        tone={focus ? undefined : "strong"}
                      >
                        <CheckIcon className="w-4 h-4" />
                        <Trans id="wgNoIs" /* Select all */ />
                      </Button>
                    )}
                  </MenuItem>
                  <MenuItem>
                    {({ focus }) => (
                      <Button
                        data-element-id="chat-select-mode-deselect-all-menu-item"
                        onClick={onDeselectAll}
                        rounded="md"
                        layout="row"
                        gap="2"
                        fullWidth
                        scale="sm"
                        padding="slim"
                        group
                        variant={focus ? "highlighted" : undefined}
                        tone={focus ? undefined : "strong"}
                      >
                        <CloseIcon className="w-4 h-4" />
                        <Trans id="U-R4tW" /* Deselect all */ />
                      </Button>
                    )}
                  </MenuItem>
                  <MenuItem>
                    {({ focus }) => (
                      <Button
                        data-element-id="chat-select-mode-invert-menu-item"
                        onClick={onInvertSelections}
                        rounded="md"
                        layout="row"
                        gap="2"
                        fullWidth
                        scale="sm"
                        padding="slim"
                        group
                        variant={focus ? "highlighted" : undefined}
                        tone={focus ? undefined : "strong"}
                      >
                        <ShuffleIcon className="w-4 h-4" />
                        <Trans id="IikikE" /* Invert selections */ />
                      </Button>
                    )}
                  </MenuItem>
                </MenuPanel>
              </PopTransition>
            </Dropdown>
          </Row>
          <Row gap="2">
            <Dropdown position="relative">
              <MenuTrigger
                data-element-id="chat-select-mode-bulk-menu-button"
                as={ThemedButton}
                theme="slate"
                truncate
                cursor={selectedCount === 0 ? "notAllowed" : undefined}
                opacity={selectedCount === 0 ? "half" : undefined}
                disabled={selectedCount === 0}
              >
                <Text hidden from="smallInline">
                  <Trans id="PwAfFX" /* Bulk actions */ />
                </Text>
                <MobileOnlyText>
                  <Trans id="r1LXoG" /* Bulk */ />
                </MobileOnlyText>
                <ChevronDownIcon className="w-4 h-4" />
              </MenuTrigger>
              <PopTransition>
                <MenuPanel
                  data-element-id="chat-select-mode-bulk-menu"
                  anchor="top end"
                  ring="glass"
                  fill="popup"
                  rounded="xl"
                  padding="1"
                  offset="up2"
                  layer="50"
                  width="48"
                  quiet
                  shadow="lg"
                >
                  <MenuItem>
                    {({ focus }) => (
                      <Button
                        data-element-id="chat-select-mode-include-menu-item"
                        onClick={onIncludeInContext}
                        data-tooltip-id="global"
                        data-tooltip-content={i18n._({
                          id: "Pp3b0e" /* Include selected messages in the conversation context so the AI can see them in future res... */,
                        })}
                        data-tooltip-place={inlineStartPlace}
                        rounded="md"
                        layout="row"
                        gap="2"
                        fullWidth
                        scale="sm"
                        padding="slim"
                        group
                        variant={focus ? "highlighted" : undefined}
                        tone={focus ? undefined : "strong"}
                      >
                        <EyeIcon className="w-4 h-4" />
                        <Trans id="8W_ZNi" /* Include in context */ />
                      </Button>
                    )}
                  </MenuItem>
                  <MenuItem>
                    {({ focus }) => (
                      <Button
                        data-element-id="chat-select-mode-exclude-menu-item"
                        onClick={onExcludeFromContext}
                        data-tooltip-id="global"
                        data-tooltip-content={i18n._({
                          id: "9vsDNo" /* Exclude selected messages from the conversation context so the AI won't see them in future... */,
                        })}
                        data-tooltip-place={inlineStartPlace}
                        rounded="md"
                        layout="row"
                        gap="2"
                        fullWidth
                        scale="sm"
                        padding="slim"
                        group
                        variant={focus ? "highlighted" : undefined}
                        tone={focus ? undefined : "strong"}
                      >
                        <EyeOffIcon className="w-4 h-4" />
                        <Trans id="9q4vMl" /* Exclude from context */ />
                      </Button>
                    )}
                  </MenuItem>
                  <div className={""}>
                    <ConfirmationButton
                      data-element-id="chat-select-mode-delete-menu-item"
                      onConfirmed={onDelete}
                      layout="row"
                      padding="slim"
                      tone="danger"
                      rounded="md"
                      gap="2"
                      fullWidth
                      scale="sm"
                      group
                      className="hover:bg-red-500/20 dark:hover:bg-red-500/20"
                      confirmText={() => (
                        <Text weight="semibold">
                          <Trans id="Aqw8Kb" /* Sure? */ />
                        </Text>
                      )}
                    >
                      <TrashIcon className="w-4 h-4" />
                      <Trans id="cnGeoo" /* Delete */ />
                    </ConfirmationButton>
                  </div>
                </MenuPanel>
              </PopTransition>
            </Dropdown>
            <ThemedButton
              data-element-id="chat-select-mode-exit-button"
              onClick={onExit}
              theme="transparent"
              truncate
            >
              <CloseIcon className="w-4 h-4" />
              <Trans id="ydzS9x" /* Exit */ />
            </ThemedButton>
          </Row>
        </SplitRow>
      </Stack>
    </Box>
  );
}
