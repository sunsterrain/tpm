import { MountEffectHook } from "../ui/MountEffectHook.jsx";
import { useRemindBackupDone, useLastReminded } from "../ChatPage.jsx";
import { WarningTriangleIcon } from "../icons/ReactIconsFiveGlyphPack.jsx";
import {
  ShieldHalfIcon,
  DatabaseIcon,
} from "../icons/ReactIconsLargeSolidPack.jsx";
import { AppDialog } from "../Dialog.jsx";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import * as React from "react";
import { RemindBackupSyncSetupButton } from "../components/buttons/RemindBackupSyncSetupButton.jsx";
import { RemindBackupSyncSkipButton } from "../components/buttons/RemindBackupSyncSkipButton.jsx";
import { RemindBackupSyncUnderstoodCheckbox } from "../components/forms/RemindBackupSyncUnderstoodCheckbox.jsx";
import { SmallText } from "../components/text/Text.jsx";
import { RemindBackupSyncDontShowCheckbox } from "../components/forms/RemindBackupSyncDontShowCheckbox.jsx";
import { RemindBackupSyncConfirmSkipButton } from "../components/buttons/RemindBackupSyncConfirmSkipButton.jsx";
export function BackupReminder({ open, setOpen, setOpenBackupSync }) {
  let [remindBackupDone, setRemindBackupDone] = useRemindBackupDone(false),
    [lastReminded, setLastReminded] = useLastReminded(0),
    [isChecked, setIsChecked] = React.useState(false),
    [isChecked2, setIsChecked2] = React.useState(false),
    [flag, setFlag] = React.useState(false);
  MountEffectHook(() => {
    remindBackupDone &&
      Date.now() - (lastReminded || 0) > 2592e6 &&
      setRemindBackupDone(false);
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
      <h2 className="text-3xl font-bold tracking-tight my-4 text-center flex items-center justify-center gap-2">
        <ShieldHalfIcon className="inline-block text-green-500" />
        <Trans id="y-HKwM" />
      </h2>
      <div className=" flex items-center justify-start gap-2 flex-col sm:flex-row">
        <img
          src="/assets/privacy-badge.png"
          alt={i18n._({
            id: "SnV-up",
          })}
          className="w-48 h-48"
        />
        <div className="my-4 space-y-2">
          <h3 className="text-lg font-semibold">
            <WarningTriangleIcon className="w-5 h-5 text-orange-500 me-2 inline-block" />
            <Trans id="24snR-" />
          </h3>
          <p>
            <Trans
              id="6nDmw9"
              components={{
                0: <b />,
              }}
            />{" "}
            <Trans
              id="sFQY0W"
              components={{
                0: <b />,
              }}
            />
          </p>
          <p>
            <Trans
              id="TT5b0p"
              components={{
                0: <b />,
              }}
            />
          </p>
        </div>
      </div>
      <div className="text-center flex items-center justify-center gap-2 flex-wrap flex-col">
        <div className="grid grid-cols-1 gap-2">
          <RemindBackupSyncSetupButton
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
          >
            <DatabaseIcon className="w-4 h-4" />
            <span>
              <Trans id="ah70YE" />
            </span>
          </RemindBackupSyncSetupButton>
          <RemindBackupSyncSkipButton
            onClick={() => {
              setFlag(true);
            }}
            type="submit"
          >
            <span>→</span>
            <span>
              <Trans id="TSjITo" />
            </span>
          </RemindBackupSyncSkipButton>
        </div>
      </div>
      {flag ? (
        <div className="mt-4">
          <div className="text-orange-600 text-xs">
            <Trans id="HW9F5K" />
          </div>
          <div className="my-4 space-y-2">
            <div>
              <label className="flex items-center justify-start gap-1">
                <RemindBackupSyncUnderstoodCheckbox
                  type="checkbox"
                  checked={isChecked}
                  onChange={(event) => {
                    setIsChecked(event.target.checked);
                  }}
                />
                <SmallText>
                  <Trans id="rNQi7X" />
                </SmallText>
              </label>
            </div>
            <div>
              <label className="flex items-center justify-start gap-1">
                <RemindBackupSyncDontShowCheckbox
                  type="checkbox"
                  checked={isChecked2}
                  onChange={(event) => {
                    setIsChecked2(event.target.checked);
                  }}
                />
                <SmallText>
                  <Trans id="HdQ8cc" />
                </SmallText>
              </label>
            </div>
          </div>
          <RemindBackupSyncConfirmSkipButton
            disabled={!isChecked}
            onClick={() => {
              if (isChecked2) {
                setRemindBackupDone(true);
                setLastReminded(Date.now());
              }
              setFlag(false);
              setIsChecked(false);
              setOpen(false);
            }}
            type="submit"
          >
            <span>{" →"}</span>
            <span>
              <Trans id="7VpPHA" />
            </span>
          </RemindBackupSyncConfirmSkipButton>
        </div>
      ) : null}
    </AppDialog>
  );
}
