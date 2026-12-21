export let roundTokenUsage = (record) =>
  record
    ? Object.keys(record).reduce((accumulator, item) => {
        "number" == typeof record[item]
          ? (accumulator[item] = Math.round(1e4 * record[item]) / 1e4)
          : (accumulator[item] = record[item]);
        return accumulator;
      }, {})
    : record;
