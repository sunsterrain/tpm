import { useMountEffect } from "../hooks/useMountEffect.js";
import { useState } from "react";
import { Transition } from "@headlessui/react";

export function DelayedTransition({
  className,
  delay = 0,
  style,
  enter,
  enterFrom,
  enterTo,
  leave,
  leaveFrom,
  leaveTo,
  children,
}) {
  const [show, setShow] = useState(false);
  useMountEffect(() => {
    setTimeout(() => {
      setShow(true);
    }, delay);
  });
  return (
    <Transition
      as="div"
      className={className}
      style={style}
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
