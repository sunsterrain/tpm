import { type ComponentProps, Fragment, useEffect, useRef } from "react";
import { useSession } from "../../services/sync/Session.ts";
import { useHostedUser } from "../account/HostedUserProvider.tsx";
import { Transition, TransitionChild, Dialog, DialogPanel } from "@headlessui/react";
import { Trans } from "@lingui/react";
import { InitialSync } from "./InitialSync.tsx";

import { LinkButton } from "../../shared/ui/LinkButton.tsx";

function SignedInAsCard(props: ComponentProps<"div">) {
  return (
    <div
      className="text-gray-500 dark:text-gray-400 text-xs text-center mt-8 pt-4 border-t border-gray-100 dark:border-gray-800"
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
            <div className="fixed bg-white inset-0 sm:bg-gray-50 sm:dark:bg-gray-900 dark:bg-gray-950" />
          </TransitionChild>
          <div className="fixed overflow-y-auto inset-0">
            <div className="flex items-center justify-center min-h-full p-4 sm:p-6">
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
                      <Trans id="Your workspace opens as soon as your data is synced to this device." />
                    }
                    footer={
                      email || hasSyncError ? (
                        <SignedInAsCard>
                          {email ? (
                            <Trans
                              id="Signed in as {signedInEmail}"
                              values={{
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
                              className="font-medium"
                            >
                              <Trans id="Log out" />
                            </LinkButton>
                          ) : null}
                        </SignedInAsCard>
                      ) : null
                    }
                  />
                </DialogPanel>
              </TransitionChild>
            </div>
          </div>
        </Dialog>
      </Transition>
    </>
  );
}
