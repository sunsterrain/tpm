import "../ChatPage.jsx";
import { useSession } from "../Session.jsx";
import { useHostedUser } from "../account/HostedUserProvider.jsx";
import {
  Transition,
  TransitionChild,
  Dialog,
  DialogPanel,
} from "@headlessui/react";
import { Trans } from "@lingui/react";
import { Fragment, useEffect, useRef } from "react";
import { InitialSync } from "./InitialSync.jsx";
import { CenteredRow } from "../components/ui/CenteredRow.jsx";
import { LinkButton } from "../components/ui/LinkButton.jsx";
import { Box } from "../components/ui/Box.jsx";
export function FirstSyncScreen({ open }) {
  const { user, logout } = useHostedUser();
  const { syncStatus } = useSession();
  const matches = syncStatus === "error";
  const email = user?.email;
  const spanRef = useRef(null);
  useEffect(() => {
    if (!open) return;
    const found = [...document.body.children].find((item) =>
      item.contains(spanRef.current),
    );
    if (found && !found.inert) {
      found.inert = true;
      return () => {
        found.inert = false;
      };
    }
  }, [open]);
  useEffect(() => {
    if (!open) return;
    const handleKeydown = (event) => {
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
            <Box
              position="fixed"
              fill="white"
              edges="all"
              className="dark:bg-gray-950 sm:bg-gray-50 sm:dark:bg-gray-900"
            />
          </TransitionChild>
          <Box position="fixed" overflow="yAuto" edges="all">
            <CenteredRow className="min-h-full" padding="4" paddingSm="6">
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
                      email || matches ? (
                        <Box
                          tone="grayMuted"
                          textSize="xs"
                          textAlign="center"
                          mt="8"
                          pt="4"
                          borderTop
                          line="grayFaint"
                          className="dark:border-gray-800"
                        >
                          {email ? (
                            <Trans
                              id="fLuooo"
                              /* Signed in as {signedInEmail} */ values={{
                                signedInEmail: email,
                              }}
                            />
                          ) : null}
                          {email && matches ? " · " : null}
                          {matches ? (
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
                        </Box>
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
