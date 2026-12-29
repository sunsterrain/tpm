import { useMemo } from "react";

/**
 * Gives back the same object for as long as none of its fields change, so a group of values
 * can be handed to a memoised component as one prop. Always pass the same fields.
 */
export function useStableObject<Values extends object>(values: Values): Values {
  return useMemo(() => values, Object.values(values));
}
