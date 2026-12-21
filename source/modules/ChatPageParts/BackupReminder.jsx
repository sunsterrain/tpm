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
export function BackupReminder({ open, setOpen, setOpenBackupSync }) {
  let [remindBackupDone, setRemindBackupDone] = useRemindBackupDone(false),
    [lastReminded, setLastReminded] = useLastReminded(0),
    [l, o] = React.useState(false),
    [d, c] = React.useState(false),
    [u, m] = React.useState(false);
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
          <button
            data-element-id="remind-backup-sync-setup-button"
            onClick={() => {
              setOpen(false);
              if (d) {
                setRemindBackupDone(true);
                setLastReminded(Date.now());
              }
              setTimeout(() => {
                setOpenBackupSync(true);
              }, 700);
            }}
            type="submit"
            className="inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-gray-400 gap-2"
          >
            <DatabaseIcon className="w-4 h-4" />
            <span>
              <Trans id="ah70YE" />
            </span>
          </button>
          <button
            data-element-id="remind-backup-sync-skip-button"
            onClick={() => {
              m(true);
            }}
            type="submit"
            className="inline-flex items-center justify-center px-4 py-2 gap-2 text-orange-600 font-semibold"
          >
            <span>→</span>
            <span>
              <Trans id="TSjITo" />
            </span>
          </button>
        </div>
      </div>
      {u ? (
        <div className="mt-4">
          <div className="text-orange-600 text-xs">
            <Trans id="HW9F5K" />
          </div>
          <div className="my-4 space-y-2">
            <div>
              <label className="flex items-center justify-start gap-1">
                <input
                  data-element-id="remind-backup-sync-understood-checkbox"
                  type="checkbox"
                  className="me-2"
                  checked={l}
                  onChange={(e) => {
                    o(e.target.checked);
                  }}
                />
                <span className="text-sm">
                  <Trans id="rNQi7X" />
                </span>
              </label>
            </div>
            <div>
              <label className="flex items-center justify-start gap-1">
                <input
                  data-element-id="remind-backup-sync-dont-show-checkbox"
                  type="checkbox"
                  className="me-2"
                  checked={d}
                  onChange={(e) => {
                    c(e.target.checked);
                  }}
                />
                <span className="text-sm">
                  <Trans id="HdQ8cc" />
                </span>
              </label>
            </div>
          </div>
          <button
            data-element-id="remind-backup-sync-confirm-skip-button"
            disabled={!l}
            onClick={() => {
              if (d) {
                setRemindBackupDone(true);
                setLastReminded(Date.now());
              }
              m(false);
              o(false);
              setOpen(false);
            }}
            type="submit"
            className="inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-orange-600 hover:bg-orange-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 disabled:bg-gray-400 gap-2"
          >
            <span>{" →"}</span>
            <span>
              <Trans id="7VpPHA" />
            </span>
          </button>
        </div>
      ) : null}
    </AppDialog>
  );
}
