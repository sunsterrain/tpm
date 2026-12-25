/** Random URL-safe id (same alphabet and default length as the nanoid package). */
export const generateNanoId = (length = 21) => {
  let text = "";
  const randomValues = crypto.getRandomValues(new Uint8Array(length));
  while (length--)
    text += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict"[
      63 & randomValues[length]
    ];
  return text;
};
