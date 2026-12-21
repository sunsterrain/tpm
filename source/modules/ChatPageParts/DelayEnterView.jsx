import { MountEffectHook } from "../ui/MountEffectHook.jsx";
import * as React from "react";
import { Transition } from "@headlessui/react";
export function DelayEnterView({
  className,
  delay = 0,
  style: style2,
  enter,
  enterFrom,
  enterTo,
  leave,
  leaveFrom,
  leaveTo,
  children,
}) {
  let [show, setShow] = React.useState(false);
  MountEffectHook(() => {
    setTimeout(() => {
      setShow(true);
    }, delay);
  });
  return (
    <Transition
      as="div"
      className={className}
      style={style2}
      appear={true}
      show={show}
      enter={enter}
      enterFrom={enterFrom}
      enterTo={enterTo}
      leave={leave}
      leaveFrom={leaveFrom}
      leaveTo={leaveTo}
    >
      {children}
    </Transition>
  );
}
