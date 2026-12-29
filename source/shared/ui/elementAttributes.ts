import type { AllHTMLAttributes, Ref } from "react";

/** What any element accepts, for components whose `as` prop picks the element. */
export type ElementAttributes = AllHTMLAttributes<any> & { ref?: Ref<any> };
