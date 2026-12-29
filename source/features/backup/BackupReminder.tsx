import { Box } from "../../shared/ui/Box.tsx";
import { Field } from "../../shared/ui/Field.tsx";
import { useMountEffect } from "../../shared/hooks/useMountEffect.ts";
import { useRemindBackupDone, useLastReminded } from "./syncPreferences.ts";
import { ShieldHalfIcon, DatabaseSolidIcon } from "../../shared/icons/libraryIcons.ts";
import { AppDialog } from "../../shared/ui/Dialog.tsx";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import { useState } from "react";
import { Text } from "../../shared/ui/Text.tsx";
import { Heading } from "../../shared/ui/Heading.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import { ResponsiveGrid } from "../../shared/ui/ResponsiveGrid.tsx";
import { FieldLabel } from "../../shared/ui/FieldLabel.tsx";
import { ResponsiveCenteredRow } from "../../shared/ui/layout/ResponsiveCenteredRow.tsx";
import { SmallPrimaryButton } from "../../shared/ui/buttons/SmallPrimaryButton.tsx";
import {
  BackupWarningIcon,
  KeepYourDataSafeHeading,
  RemindBackupSyncConfirmSkipButton,
  RemindBackupSyncSkipButton,
  SetupBackupSyncColumn,
} from "./BackupReminderElements.tsx";
import type { Dispatch, ReactNode, SetStateAction } from "react";

interface ReminderCheckboxProps {
  elementId: string;
  checked: boolean;
  onCheckedChange: Dispatch<SetStateAction<boolean>>;
  label: ReactNode;
}

function ReminderCheckbox({ elementId, checked, onCheckedChange, label }: ReminderCheckboxProps) {
  return (
    <FieldLabel layout="rowStart" gap="1">
      <Field
        data-element-id={elementId}
        type="checkbox"
        me="2"
        checked={checked}
        onChange={(event) => {
          onCheckedChange(event.target.checked);
        }}
      />
      <Text scale="sm">{label}</Text>
    </FieldLabel>
  );
}

interface BackupReminderProps {
  open: boolean;
  setOpen: Dispatch<SetStateAction<boolean>>;
  setIsBackupSyncDialogOpen: Dispatch<SetStateAction<boolean>>;
}

export function BackupReminder({ open, setOpen, setIsBackupSyncDialogOpen }: BackupReminderProps) {
  const [remindBackupDone, setRemindBackupDone] = useRemindBackupDone(false);
  const [lastReminded, setLastReminded] = useLastReminded(0);
  const [hasConfirmedBackup, setHasConfirmedBackup] = useState(false);
  const [dontRemindAgain, setDontRemindAgain] = useState(false);
  const [shouldRemind, setShouldRemind] = useState(false);
  useMountEffect(() => {
    if (remindBackupDone && Date.now() - (lastReminded || 0) > 2_592_000_000) {
      setRemindBackupDone(false);
    }
  });
  return (
    <AppDialog
      data-element-id="remind-backup-sync-dialog"
      open={open}
      setOpen={() => {}}
      showCloseButton={false}
      size="3xl"
      position="top"
    >
      <KeepYourDataSafeHeading>
        <ShieldHalfIcon className="inline-block text-green-500" />
        <Trans id="y-HKwM" /* Keep your data safe! */ />
      </KeepYourDataSafeHeading>
      <ResponsiveCenteredRow justify="start">
        <Box
          as="img"
          src="/assets/privacy-badge.png"
          alt={i18n._({
            id: "SnV-up" /* Privacy Icon */,
          })}
          box="48"
        />
        <Stack my="4" space="2">
          <Heading level={3} scale="lg" weight="semibold">
            <BackupWarningIcon />
            <Trans id="24snR-" /* All of your chat data is stored locally by default */ />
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
      </ResponsiveCenteredRow>
      <SetupBackupSyncColumn>
        <ResponsiveGrid columns={1} gap={2}>
          <SmallPrimaryButton
            icon={<DatabaseSolidIcon className="w-4 h-4" />}
            data-element-id="remind-backup-sync-setup-button"
            onClick={() => {
              setOpen(false);
              if (dontRemindAgain) {
                setRemindBackupDone(true);
                setLastReminded(Date.now());
              }
              setTimeout(() => {
                setIsBackupSyncDialogOpen(true);
              }, 700);
            }}
            type="submit"
            layout="inlineCenter"
            padding="md"
          >
            <Trans id="ah70YE" /* Setup Backup & Sync */ />
          </SmallPrimaryButton>
          <RemindBackupSyncSkipButton
            data-element-id="remind-backup-sync-skip-button"
            onClick={() => {
              setShouldRemind(true);
            }}
            type="submit"
          >
            <span>→</span>
            <span>
              <Trans id="TSjITo" /* Continue without Backup & Sync */ />
            </span>
          </RemindBackupSyncSkipButton>
        </ResponsiveGrid>
      </SetupBackupSyncColumn>
      {shouldRemind ? (
        <Stack mt="4">
          <Box textSize="xs" className="text-orange-600">
            <Trans
              id="HW9F5K" /* Please confirm that you may lose your data the browser cache or site data is cleared. */
            />
          </Box>
          <Stack my="4" space="2">
            <div>
              <ReminderCheckbox
                elementId="remind-backup-sync-understood-checkbox"
                checked={hasConfirmedBackup}
                onCheckedChange={setHasConfirmedBackup}
                label={
                  <Trans
                    id="rNQi7X" /* I understand that my chat history will be lost if my browser cache or site data is cleared... */
                  />
                }
              />
            </div>
            <div>
              <ReminderCheckbox
                elementId="remind-backup-sync-dont-show-checkbox"
                checked={dontRemindAgain}
                onCheckedChange={setDontRemindAgain}
                label={
                  <Trans
                    id="HdQ8cc" /* Do not show this message again for 30 days (you can enable Backup & Sync in settings later... */
                  />
                }
              />
            </div>
          </Stack>
          <RemindBackupSyncConfirmSkipButton
            data-element-id="remind-backup-sync-confirm-skip-button"
            disabled={!hasConfirmedBackup}
            onClick={() => {
              if (dontRemindAgain) {
                setRemindBackupDone(true);
                setLastReminded(Date.now());
              }
              setShouldRemind(false);
              setHasConfirmedBackup(false);
              setOpen(false);
            }}
            type="submit"
          >
            <span>{" →"}</span>
            <span>
              <Trans id="7VpPHA" /* Confirm */ />
            </span>
          </RemindBackupSyncConfirmSkipButton>
        </Stack>
      ) : null}
    </AppDialog>
  );
}
