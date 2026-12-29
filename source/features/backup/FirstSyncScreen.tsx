import { useSession } from "../../services/sync/Session.ts";
import { useHostedUser } from "../account/HostedUserProvider.tsx";
import { Transition, TransitionChild, Dialog, DialogPanel } from "@headlessui/react";
import { Trans } from "@lingui/react";
import { Fragment, useEffect, useRef } from "react";
import { InitialSync } from "./InitialSync.tsx";
import { CenteredRow } from "../../shared/ui/CenteredRow.tsx";
import { LinkButton } from "../../shared/ui/LinkButton.tsx";
import { Box } from "../../shared/ui/Box.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";

function FirstSyncBackdrop(props: StackProps) {
  return <Box position="fixed" fill="white" edges="all" {...props} />;
}

function SignedInAsCard(props: StackProps) {
  return (
    <Box
      tone="grayMuted"
      textSize="xs"
      textAlign="center"
      mt="8"
      pt="4"
      borderTop
      line="grayFaint"
      className="dark:border-gray-800"
      {...props}
    />
  );
}

export function FirstSyncScreen({ open }: { open: boolean }) {
  const { user, logout } = useHostedUser();
  const { syncStatus } = useSession();
  const hasSyncError = syncStatus === "error";
  const email = user?.email;
  const spanRef = useRef<HTMLSpanElement | null>(null);
  useEffect(() => {
    if (!open) return;
    const screenRoot: any = [...document.body.children].find((item) =>
      item.contains(spanRef.current),
    );
    if (screenRoot && !screenRoot.inert) {
      screenRoot.inert = true;
      return () => {
        screenRoot.inert = false;
      };
    }
  }, [open]);
  useEffect(() => {
    if (!open) return;
    const handleKeydown = (event: KeyboardEvent) => {
      if (event.ctrlKey || event.metaKey || event.altKey) {
        event.stopImmediatePropagation();
      }
    };
    window.addEventListener("keydown", handleKeydown, true);
    return () => {
      window.removeEventListener("keydown", handleKeydown, true);
    };
  }, [open]);
  return (
    <>
      <span ref={spanRef} hidden={true} />
      <Transition show={open} as={Fragment}>
        <Dialog as="div" className="relative z-[60]" onClose={() => {}}>
          <TransitionChild
            as={Fragment}
            leave="transition-opacity duration-300 ease-in"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <FirstSyncBackdrop fillSm="gray-50 | gray-900" className="dark:bg-gray-950" />
          </TransitionChild>
          <Box position="fixed" overflow="yAuto" edges="all">
            <CenteredRow minHeight="full" padding="4" paddingSm="6">
              <TransitionChild
                as={Fragment}
                enter="transition duration-300 ease-out"
                enterFrom="opacity-0 translate-y-2"
                enterTo="opacity-100 translate-y-0"
                leave="transition-opacity duration-200 ease-in"
                leaveFrom="opacity-100"
                leaveTo="opacity-0"
              >
                <DialogPanel
                  data-element-id="first-sync-screen"
                  className="w-full max-w-md rounded-2xl bg-white px-6 py-8 dark:bg-gray-950 sm:px-8 sm:py-10 sm:shadow-sm sm:ring-1 sm:ring-black/5 sm:dark:bg-gray-950/50 sm:dark:ring-white/10"
                >
                  <InitialSync
                    active={open}
                    failedHint={
                      <Trans
                        id="UGe6Kl" /* Your workspace opens as soon as your data is synced to this device. */
                      />
                    }
                    footer={
                      email || hasSyncError ? (
                        <SignedInAsCard>
                          {email ? (
                            <Trans
                              id="fLuooo"
                              /* Signed in as {signedInEmail} */ values={{
                                signedInEmail: email,
                              }}
                            />
                          ) : null}
                          {email && hasSyncError ? " · " : null}
                          {hasSyncError ? (
                            <LinkButton
                              data-element-id="org-first-sync-logout-button"
                              type="button"
                              onClick={logout}
                              variant="linkSoft"
                              weight="medium"
                            >
                              <Trans id="FgAxTj" /* Log out */ />
                            </LinkButton>
                          ) : null}
                        </SignedInAsCard>
                      ) : null
                    }
                  />
                </DialogPanel>
              </TransitionChild>
            </CenteredRow>
          </Box>
        </Dialog>
      </Transition>
    </>
  );
}
