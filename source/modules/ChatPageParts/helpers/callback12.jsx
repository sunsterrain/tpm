import { defineProperty } from "../../ChatPage.jsx";
export var callback12 = (value, value2, value3) =>
  value2 in value
    ? defineProperty(value, value2, {
        enumerable: true,
        configurable: true,
        writable: true,
        value: value3,
      })
    : (value[value2] = value3);
