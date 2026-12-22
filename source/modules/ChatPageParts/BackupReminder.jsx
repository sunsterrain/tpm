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
import * as React from "react";
import { Text } from "../components/ui/Text.jsx";
import { Heading } from "../components/ui/Heading.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Column } from "../components/ui/Column.jsx";
import { ResponsiveGrid } from "../components/ui/ResponsiveGrid.jsx";
import { Button } from "../components/ui/Button.jsx";
import { FieldLabel } from "../components/ui/FieldLabel.jsx";
export function BackupReminder({ open, setOpen, setOpenBackupSync }) {
  let [remindBackupDone, setRemindBackupDone] = useRemindBackupDone(false),
    [lastReminded, setLastReminded] = useLastReminded(0),
    [isChecked, setIsChecked] = React.useState(false),
    [isChecked2, setIsChecked2] = React.useState(false),
    [flag, setFlag] = React.useState(false);
  useMountEffect(() => {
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
      <Heading
        scale="xl3"
        weight="bold"
        layout="row"
        gap="2"
        my="4"
        className="tracking-tight text-center justify-center"
      >
        <ShieldHalfIcon className="inline-block text-green-500" />
        <Trans id="y-HKwM" />
      </Heading>
      <Column align="center" justify="start" gap="2" responsiveRow>
        <img
          src="/assets/privacy-badge.png"
          alt={i18n._({
            id: "SnV-up",
          })}
          className="w-48 h-48"
        />
        <Stack my="4" space="2">
          <Heading level={3} scale="lg" weight="semibold">
            <WarningTriangleIcon className="w-5 h-5 text-orange-500 me-2 inline-block" />
            <Trans id="24snR-" />
          </Heading>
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
              <Trans id="ah70YE" />
            </span>
          </Button>
          <Button
            data-element-id="remind-backup-sync-skip-button"
            onClick={() => {
              setFlag(true);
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
              <Trans id="TSjITo" />
            </span>
          </Button>
        </ResponsiveGrid>
      </Column>
      {flag ? (
        <Stack mt="4">
          <div className="text-orange-600 text-xs">
            <Trans id="HW9F5K" />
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
                  <Trans id="rNQi7X" />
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
                  <Trans id="HdQ8cc" />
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
              setFlag(false);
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
            className="border-transparent shadow-sm text-white bg-orange-600 hover:bg-orange-700 focus:ring-orange-500 disabled:bg-gray-400"
          >
            <span>{" →"}</span>
            <span>
              <Trans id="7VpPHA" />
            </span>
          </Button>
        </Stack>
      ) : null}
    </AppDialog>
  );
}
