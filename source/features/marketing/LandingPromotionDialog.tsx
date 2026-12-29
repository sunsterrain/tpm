import {
  type ComponentProps,
  type Dispatch,
  type ReactNode,
  type SetStateAction,
  Fragment,
} from "react";
import { DialogPanel, Transition, Dialog, TransitionChild } from "@headlessui/react";
import { ScrollAreaScrollbar, ScrollAreaThumb, Root, Viewport } from "@radix-ui/react-scroll-area";

import { SmallCloseIcon } from "../../shared/icons/libraryIcons.ts";

interface LandingPromotionDialogProps {
  open: boolean;
  onClosed?: () => void;
  setOpen: Dispatch<SetStateAction<boolean>>;
  renderBanner: () => ReactNode;
}

export function LandingPromotionDialog({
  open,
  onClosed,
  setOpen,
  renderBanner,
}: LandingPromotionDialogProps) {
  return (
    <Transition show={open} as={Fragment} afterLeave={onClosed}>
      <Dialog
        data-element-id="landing-dialog"
        as="div"
        className="relative z-[100] antialiased"
        onClose={() => setOpen(false)}
      >
        <TransitionChild
          as={Fragment}
          enter="ease-out duration-300"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-200"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed bg-black inset-0 transition-opacity bg-opacity-60" />
        </TransitionChild>
        <div className="@container fixed antialiased inset-0">
          <div className="flex items-end text-slate-900 justify-center text-center sm:items-center sm:p-0">
            <TransitionChild
              as={Fragment}
              enter="ease-out duration-700"
              enterFrom="opacity-0 translate-y-40"
              enterTo="opacity-100 translate-y-0"
              leave="ease-in duration-300"
              leaveFrom="opacity-100 translate-y-0"
              leaveTo="opacity-0 translate-y-40"
            >
              <Root type={"none" as any} className="w-screen h-screen">
                <Viewport className="w-full h-full relative z-50">
                  <LandingDialog data-element-id="landing-dialog-panel">
                    {renderBanner()}
                  </LandingDialog>
                  <LandingCloseButton
                    data-element-id="landing-close-button"
                    onClick={() => setOpen(false)}
                  >
                    <SmallCloseIcon className="w-6 h-6 shrink-0" />
                  </LandingCloseButton>
                </Viewport>
                <LandingScrollbar orientation="vertical">
                  <LandingScrollThumb />
                </LandingScrollbar>
              </Root>
            </TransitionChild>
          </div>
        </div>
      </Dialog>
    </Transition>
  );
}

function LandingDialog(props: ComponentProps<typeof DialogPanel>) {
  return (
    <DialogPanel
      className="@container relative transform rounded-t-2xl sm:rounded-t-[45px] h-full bg-white transition-all max-w-6xl 0 mt-16 sm:mt-8 sm:mx-6 lg:mx-16 xl:mx-auto"
      {...props}
    />
  );
}

function LandingCloseButton(props: ComponentProps<"button">) {
  return (
    <button
      className="fixed end-0 lg:end-8 xl:end-20 top-6 p-1 sm:p-0.5 sm:top-8 text-slate-50 z-10 text-sm bg-gray-900 rounded-s-lg sm:rounded-lg"
      {...props}
    />
  );
}

function LandingScrollbar(props: {
  orientation?: "vertical" | "horizontal";
  children?: ReactNode;
}) {
  return (
    <ScrollAreaScrollbar
      className="flex touch-none p-0.5 rounded-full bg-gray-100 transition-colors duration-150 ease-out hover:bg-gray-200 data-[orientation=vertical]:w-2.5 data-[orientation=horizontal]:flex-col data-[orientation=horizontal]:h-2.5 dark:bg-transparent"
      {...props}
    />
  );
}

function LandingScrollThumb(props: {}) {
  return (
    <ScrollAreaThumb
      className="flex-1 bg-gray-400 rounded-full relative dark:bg-zinc-700"
      {...props}
    />
  );
}
