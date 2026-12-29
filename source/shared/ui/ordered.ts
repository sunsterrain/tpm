import type { AllHTMLAttributes, Ref } from "react";

// Class names in the order the props were written, so a call site reads like the class attribute it replaced.
// `axes` maps a prop name to its class tokens: a string for a flag, an object for a choice. Props that are
// not in `axes` are returned untouched in `rest`.
// What any element accepts, for components whose `as` prop picks the element.
export type ElementAttributes = AllHTMLAttributes<any> & { ref?: Ref<any> };

type LookTables = Readonly<Record<string, string | Readonly<Record<string, string>>>>;

type Choice<Name> = Name extends number
  ? Name | `${Name}`
  : Name extends `${infer Size extends number}`
    ? Name | Size
    : Name;

// The props a set of look tables adds to a component: on or off for a single class, one of the listed names for a choice.
export type LookProps<Looks> = {
  [Prop in keyof Looks]?:
    | (Looks[Prop] extends string ? boolean : Choice<keyof Looks[Prop]>)
    | false
    | null;
} & { extraClassName?: string };

// The props of an element or component, with the look props of `Looks` in place of attributes of the same name.
export type WithLooks<Looks, ElementProps> = LookProps<Looks> & Omit<ElementProps, keyof Looks>;

export function ordered(props: Record<string, any>, axes: LookTables) {
  const names: string[] = [];
  const rest: Record<string, any> = {};
  for (const [key, name] of Object.entries<any>(props)) {
    if (key === "className" || key === "extraClassName") names.push(name);
    else if (!Object.hasOwn(axes, key)) rest[key] = name;
    else if (typeof axes[key] === "string") {
      if (name) names.push(axes[key]);
    } else names.push(axes[key][name]);
  }
  return { className: names.filter(Boolean).join(" "), rest };
}
