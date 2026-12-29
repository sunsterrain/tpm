import {
  type ComponentProps,
  type Dispatch,
  type ReactNode,
  type SetStateAction,
  useState,
} from "react";
import { type ButtonProps, Button } from "../../shared/ui/Button.tsx";
import {
  WarningTriangleSolidIcon,
  ShieldHalfIcon,
  DatabaseSolidIcon,
} from "../../shared/icons/libraryIcons.ts";

import { Field } from "../../shared/ui/Field.tsx";
import { useMountEffect } from "../../shared/hooks/useMountEffect.ts";
import { useRemindBackupDone, useLastReminded } from "./syncPreferences.ts";
import { AppDialog } from "../../shared/ui/Dialog.tsx";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";

interface ReminderCheckboxProps {
  elementId: string;
  checked: boolean;
  onCheckedChange: Dispatch<SetStateAction<boolean>>;
  label: ReactNode;
}

function ReminderCheckbox({ elementId, checked, onCheckedChange, label }: ReminderCheckboxProps) {
  return (
    <label className="flex items-center justify-start gap-1">
      <Field
        data-element-id={elementId}
        type="checkbox"
        className="me-2"
        checked={checked}
        onChange={(event) => {
          onCheckedChange(event.target.checked);
        }}
      />
      <span className="text-sm">{label}</span>
    </label>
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
        <Trans id="Keep your data safe!" />
      </KeepYourDataSafeHeading>
      <div className="flex flex-col sm:flex-row items-center justify-start gap-2">
        <img src="/assets/privacy-badge.png" alt={i18n._("Privacy Icon")} className="w-48 h-48" />
        <div className="my-4 space-y-2">
          <h3 className="text-lg font-semibold">
            <WarningTriangleSolidIcon className="w-5 h-5 text-orange-500 me-2 inline-block" />
            <Trans id="All of your chat data is stored locally by default" />
          </h3>
          <p>
            <Trans
              id="TypingMind respects your privacy. Your chat history is <0>only stored on this device by default</0> and never sent to our servers."
              components={{
                0: <b />,
              }}
            />{" "}
            <Trans
              id="This means your browser cache or site data is cleared, <0>you will lose your chat history</0>."
              components={{
                0: <b />,
              }}
            />
          </p>
          <p>
            <Trans
              id={
                "To prevent this, you can enable <0>Backup & Sync</0>. This will allow you to sync your chat history across devices and restore it if you ever lose it."
              }
              components={{
                0: <b />,
              }}
            />
          </p>
        </div>
      </div>
      <div className="flex flex-col items-center justify-center gap-2 text-center flex-wrap">
        <div className="grid grid-cols-1 gap-2">
          <Button
            variant="primary"
            className="rounded-md font-medium inline-flex items-center justify-center gap-2 focus:outline-none focus:ring-2 focus:ring-offset-2 text-sm px-4 py-2"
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
          >
            <Trans id={"Setup Backup & Sync"} />
          </Button>
          <Button
            className="inline-flex items-center justify-center px-4 py-2 gap-2 text-orange-600 font-semibold"
            data-element-id="remind-backup-sync-skip-button"
            onClick={() => {
              setShouldRemind(true);
            }}
            type="submit"
          >
            <span>→</span>
            <span>
              <Trans id={"Continue without Backup & Sync"} />
            </span>
          </Button>
        </div>
      </div>
      {shouldRemind ? (
        <div className="mt-4">
          <div className="text-xs text-orange-600">
            <Trans id="Please confirm that you may lose your data the browser cache or site data is cleared." />
          </div>
          <div className="my-4 space-y-2">
            <div>
              <ReminderCheckbox
                elementId="remind-backup-sync-understood-checkbox"
                checked={hasConfirmedBackup}
                onCheckedChange={setHasConfirmedBackup}
                label={
                  <Trans id="I understand that my chat history will be lost if my browser cache or site data is cleared." />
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
                    id={
                      "Do not show this message again for 30 days (you can enable Backup & Sync in settings later)."
                    }
                  />
                }
              />
            </div>
          </div>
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
              <Trans id="Confirm" />
            </span>
          </RemindBackupSyncConfirmSkipButton>
        </div>
      ) : null}
    </AppDialog>
  );
}

function KeepYourDataSafeHeading(props: ComponentProps<"h2">) {
  return (
    <h2
      className="text-3xl font-bold flex items-center gap-2 my-4 text-center justify-center tracking-tight"
      {...props}
    />
  );
}

function RemindBackupSyncConfirmSkipButton(props: ButtonProps) {
  return (
    <Button
      className="rounded-md font-medium inline-flex items-center justify-center gap-2 focus:outline-none focus:ring-2 focus:ring-offset-2 text-sm px-4 py-2 border text-white border-transparent shadow-sm disabled:bg-gray-400 bg-orange-600 hover:bg-orange-700 focus:ring-orange-500"
      {...props}
    />
  );
}
