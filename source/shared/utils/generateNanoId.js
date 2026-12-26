/** Random URL-safe id (same alphabet and default length as the nanoid package). */
export const generateNanoId = (length = 21) => {
  let id = "";
  const randomValues = crypto.getRandomValues(new Uint8Array(length));
  while (length--)
    id += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict"[
      63 & randomValues[length]
    ];
  return id;
};
