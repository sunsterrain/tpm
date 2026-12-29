import { useMountEffect } from "../hooks/useMountEffect.ts";
import { useState } from "react";
import { Transition } from "@headlessui/react";
import type { ReactNode } from "react";

interface DelayedTransitionProps {
  className?: string;
  delay?: number;
  style?: { transitionDelay: string };
  enter: string;
  enterFrom: string;
  enterTo: string;
  leave: string;
  leaveFrom: string;
  leaveTo: string;
  children: ReactNode;
}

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
}: DelayedTransitionProps) {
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
