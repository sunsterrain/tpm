import { Transition, Dialog, TransitionChild } from "@headlessui/react";
import { Fragment } from "react";
import {
  LandingDialogBackdrop,
  LandingDialogFrame,
  LandingDialog,
  LandingCloseButton,
  LandingScrollbar,
  LandingScrollThumb,
} from "./LandingPageElements.tsx";
import { ContainerBox } from "../../shared/ui/ContainerBox.tsx";
import { Root, Viewport } from "@radix-ui/react-scroll-area";
import { SmallCloseIcon } from "../../shared/icons/libraryIcons.ts";
import type { Dispatch, ReactNode, SetStateAction } from "react";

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
          <LandingDialogBackdrop className="bg-opacity-60" />
        </TransitionChild>
        <ContainerBox position="fixed" antialiased edges="all">
          <LandingDialogFrame>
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
          </LandingDialogFrame>
        </ContainerBox>
      </Dialog>
    </Transition>
  );
}
