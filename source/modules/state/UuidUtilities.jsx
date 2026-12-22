let UuidUtilitiesSection2;
let UuidUtilitiesSection1;
let UuidUtilitiesApi;
let uint8Array = new Uint8Array(16),
  value =
    /^(?:[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/i;
function isUuid(text) {
  return typeof text == "string" && value.test(text);
}
UuidUtilitiesSection2 = {
  f: isUuid,
};
let items = [];
for (let index = 0; index < 256; ++index)
  items.push((index + 256).toString(16).slice(1));
function callback(value2, value3 = 0) {
  return (
    items[value2[value3 + 0]] +
    items[value2[value3 + 1]] +
    items[value2[value3 + 2]] +
    items[value2[value3 + 3]] +
    "-" +
    items[value2[value3 + 4]] +
    items[value2[value3 + 5]] +
    "-" +
    items[value2[value3 + 6]] +
    items[value2[value3 + 7]] +
    "-" +
    items[value2[value3 + 8]] +
    items[value2[value3 + 9]] +
    "-" +
    items[value2[value3 + 10]] +
    items[value2[value3 + 11]] +
    items[value2[value3 + 12]] +
    items[value2[value3 + 13]] +
    items[value2[value3 + 14]] +
    items[value2[value3 + 15]]
  ).toLowerCase();
}
UuidUtilitiesSection1 = {
  f: callback,
};
function uuidv4(value2, value3, value4) {
  return value3 || value2 || !crypto.randomUUID
    ? (function (value5, list, value6) {
        let random =
          (value5 = value5 || {}).random ??
          value5.rng?.() ??
          crypto.getRandomValues(uint8Array);
        if (random.length < 16)
          throw Error("Random bytes length must be >= 16");
        random[6] = (15 & random[6]) | 64;
        random[8] = (63 & random[8]) | 128;
        if (list) {
          if ((value6 = value6 || 0) < 0 || value6 + 16 > list.length)
            throw RangeError(
              `UUID byte range ${value6}:${value6 + 15} is out of buffer bounds`,
            );
          for (let index = 0; index < 16; ++index)
            list[value6 + index] = random[index];
          return list;
        }
        return callback(random);
      })(value2, value3, value4)
    : crypto.randomUUID();
}
UuidUtilitiesApi = {
  f: uuidv4,
};
export { UuidUtilitiesApi, UuidUtilitiesSection1, UuidUtilitiesSection2 };
export { uuidv4 };
