import { useMountEffect } from "../ui/MountEffectHook.jsx";
import { useRemindBackupDone, useLastReminded } from "../ChatPage.jsx";
import { WarningTriangleIcon } from "../icons/ReactIconsFiveGlyphPack.jsx";
import {
  ShieldHalfIcon,
  DatabaseIcon,
} from "../icons/ReactIconsLargeSolidPack.jsx";
import { AppDialog } from "../Dialog.jsx";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import { useState } from "react";
import { Text } from "../components/ui/Text.jsx";
import { Heading } from "../components/ui/Heading.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Column } from "../components/ui/Column.jsx";
import { ResponsiveGrid } from "../components/ui/ResponsiveGrid.jsx";
import { Button } from "../components/ui/Button.jsx";
import { FieldLabel } from "../components/ui/FieldLabel.jsx";
export function BackupReminder({ open, setOpen, setOpenBackupSync }) {
  const [remindBackupDone, setRemindBackupDone] = useRemindBackupDone(false);
  const [lastReminded, setLastReminded] = useLastReminded(0);
  const [isChecked, setIsChecked] = useState(false);
  const [isChecked2, setIsChecked2] = useState(false);
  const [shouldRemind, setShouldRemind] = useState(false);
  useMountEffect(() => {
    if (remindBackupDone && Date.now() - (lastReminded || 0) > 2592e6) {
      setRemindBackupDone(false);
    }
  });
  return (
    <AppDialog
      data-element-id="remind-backup-sync-dialog"
      open={open}
      setOpen={() => {}}
      showCloseButton={false}
      max={true}
      position="top"
    >
      <Heading
        scale="xl3"
        weight="bold"
        layout="row"
        gap="2"
        my="4"
        align="center"
        justify="center"
        tracking="tight"
      >
        <ShieldHalfIcon className="inline-block text-green-500" />
        <Trans id="y-HKwM" /* Keep your data safe! */ />
      </Heading>
      <Column align="center" justify="start" gap="2" responsiveRow>
        <img
          src="/assets/privacy-badge.png"
          alt={i18n._({
            id: "SnV-up" /* Privacy Icon */,
          })}
          className="w-48 h-48"
        />
        <Stack my="4" space="2">
          <Heading level={3} scale="lg" weight="semibold">
            <WarningTriangleIcon className="w-5 h-5 text-orange-500 me-2 inline-block" />
            <Trans
              id="24snR-" /* All of your chat data is stored locally by default */
            />
          </Heading>
          <p>
            <Trans
              id="6nDmw9"
              /* TypingMind respects your privacy. Your chat history is <0>only stored on this device by de... */ components={{
                0: <b />,
              }}
            />{" "}
            <Trans
              id="sFQY0W"
              /* This means your browser cache or site data is cleared, <0>you will lose your chat history<... */ components={{
                0: <b />,
              }}
            />
          </p>
          <p>
            <Trans
              id="TT5b0p"
              /* To prevent this, you can enable <0>Backup & Sync</0>. This will allow you to sync your cha... */ components={{
                0: <b />,
              }}
            />
          </p>
        </Stack>
      </Column>
      <Column
        align="center"
        justify="center"
        gap="2"
        textAlign="center"
        wrapItems
      >
        <ResponsiveGrid columns={1} gap={2}>
          <Button
            data-element-id="remind-backup-sync-setup-button"
            onClick={() => {
              setOpen(false);
              if (isChecked2) {
                setRemindBackupDone(true);
                setLastReminded(Date.now());
              }
              setTimeout(() => {
                setOpenBackupSync(true);
              }, 700);
            }}
            type="submit"
            variant="primary"
            rounded="md"
            weight="medium"
            layout="inlineCenter"
            gap="2"
            focusRing
            scale="sm"
            padding="md"
          >
            <DatabaseIcon className="w-4 h-4" />
            <span>
              <Trans id="ah70YE" /* Setup Backup & Sync */ />
            </span>
          </Button>
          <Button
            data-element-id="remind-backup-sync-skip-button"
            onClick={() => {
              setShouldRemind(true);
            }}
            type="submit"
            layout="inlineCenter"
            padding="md"
            gap="2"
            className="text-orange-600"
            weight="semibold"
          >
            <span>→</span>
            <span>
              <Trans id="TSjITo" /* Continue without Backup & Sync */ />
            </span>
          </Button>
        </ResponsiveGrid>
      </Column>
      {shouldRemind ? (
        <Stack mt="4">
          <div className="text-orange-600 text-xs">
            <Trans
              id="HW9F5K" /* Please confirm that you may lose your data the browser cache or site data is cleared. */
            />
          </div>
          <Stack my="4" space="2">
            <div>
              <FieldLabel layout="rowStart" gap="1">
                <input
                  data-element-id="remind-backup-sync-understood-checkbox"
                  type="checkbox"
                  className="me-2"
                  checked={isChecked}
                  onChange={(event) => {
                    setIsChecked(event.target.checked);
                  }}
                />
                <Text scale="sm">
                  <Trans
                    id="rNQi7X" /* I understand that my chat history will be lost if my browser cache or site data is cleared... */
                  />
                </Text>
              </FieldLabel>
            </div>
            <div>
              <FieldLabel layout="rowStart" gap="1">
                <input
                  data-element-id="remind-backup-sync-dont-show-checkbox"
                  type="checkbox"
                  className="me-2"
                  checked={isChecked2}
                  onChange={(event) => {
                    setIsChecked2(event.target.checked);
                  }}
                />
                <Text scale="sm">
                  <Trans
                    id="HdQ8cc" /* Do not show this message again for 30 days (you can enable Backup & Sync in settings later... */
                  />
                </Text>
              </FieldLabel>
            </div>
          </Stack>
          <Button
            data-element-id="remind-backup-sync-confirm-skip-button"
            disabled={!isChecked}
            onClick={() => {
              if (isChecked2) {
                setRemindBackupDone(true);
                setLastReminded(Date.now());
              }
              setShouldRemind(false);
              setIsChecked(false);
              setOpen(false);
            }}
            type="submit"
            rounded="md"
            weight="medium"
            layout="inlineCenter"
            gap="2"
            focusRing
            scale="sm"
            padding="md"
            border
            tone="white"
            line="transparent"
            shadow="sm"
            disabledFill="gray"
            className="bg-orange-600 hover:bg-orange-700 focus:ring-orange-500"
          >
            <span>{" →"}</span>
            <span>
              <Trans id="7VpPHA" /* Confirm */ />
            </span>
          </Button>
        </Stack>
      ) : null}
    </AppDialog>
  );
}
