import { Fragment, type ComponentProps } from "react";
import { Transition } from "@headlessui/react";

// Lets a menu or a small panel pop in and out.
// It pops in with an animation: Headless UI can leave a menu on the page, invisible but
// still catching clicks, when it closes while a transition is still running.
// Every other prop goes to Transition.
export function PopTransition(props: ComponentProps<typeof Transition>) {
  return (
    <Transition
      as={Fragment}
      enter="animate-pop-in"
      entered="animate-pop-in"
      leave="transition ease-in duration-75"
      leaveFrom="transform opacity-100 scale-100"
      leaveTo="transform opacity-0 scale-95"
      {...props}
    />
  );
}
