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
import * as React from "react";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { InitialSync } from "./InitialSync.jsx";
export function FirstSyncScreenView({ open }) {
  let { user, logout } = useHostedUser(),
    { syncStatus } = useSession(),
    n = "error" === syncStatus,
    i = user?.email,
    spanRef = React.useRef(null);
  React.useEffect(() => {
    if (!open) return;
    let t = [...document.body.children].find((e) =>
      e.contains(spanRef.current),
    );
    if (t && !t.inert) {
      t.inert = true;
      return () => {
        t.inert = false;
      };
    }
  }, [open]);
  React.useEffect(() => {
    if (!open) return;
    let t = (e) => {
      (e.ctrlKey || e.metaKey || e.altKey) && e.stopImmediatePropagation();
    };
    window.addEventListener("keydown", t, true);
    return () => {
      window.removeEventListener("keydown", t, true);
    };
  }, [open]);
  return (
    <ReactJsxRuntime.Fragment>
      <span ref={spanRef} hidden={true} />
      <Transition show={open} as={React.Fragment}>
        <Dialog as="div" className="relative z-[60]" onClose={() => {}}>
          <TransitionChild
            as={React.Fragment}
            leave="transition-opacity duration-300 ease-in"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <div className="fixed inset-0 bg-white dark:bg-gray-950 sm:bg-gray-50 sm:dark:bg-gray-900" />
          </TransitionChild>
          <div className="fixed inset-0 overflow-y-auto">
            <div className="flex min-h-full items-center justify-center p-4 sm:p-6">
              <TransitionChild
                as={React.Fragment}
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
                    failedHint={<Trans id="UGe6Kl" />}
                    footer={
                      i || n ? (
                        <div className="mt-8 border-t border-gray-100 pt-4 text-center text-xs text-gray-500 dark:border-gray-800 dark:text-gray-400">
                          {i ? (
                            <Trans
                              id="fLuooo"
                              values={{
                                signedInEmail: i,
                              }}
                            />
                          ) : null}
                          {i && n ? " · " : null}
                          {n ? (
                            <button
                              data-element-id="org-first-sync-logout-button"
                              type="button"
                              onClick={logout}
                              className="font-medium text-blue-600 hover:underline dark:text-blue-400"
                            >
                              <Trans id="FgAxTj" />
                            </button>
                          ) : null}
                        </div>
                      ) : null
                    }
                  />
                </DialogPanel>
              </TransitionChild>
            </div>
          </div>
        </Dialog>
      </Transition>
    </ReactJsxRuntime.Fragment>
  );
}
