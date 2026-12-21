import {
  hasOwnProperty,
  getOwnPropertySymbols,
  propertyIsEnumerable,
} from "../../ChatPage.jsx";
import { callback12 } from "./callback12.jsx";
export var spreadValues = (value, value2) => {
  for (var key in value2 || (value2 = {}))
    hasOwnProperty.call(value2, key) && callback12(value, key, value2[key]);
  if (getOwnPropertySymbols)
    for (var key of getOwnPropertySymbols(value2))
      propertyIsEnumerable.call(value2, key) &&
        callback12(value, key, value2[key]);
  return value;
};
