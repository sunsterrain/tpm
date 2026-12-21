export let isEmptyImportData = (record) =>
  !Object.keys(record).some((item) =>
    Array.isArray(record[item]) ? !!record[item].length : !!record[item],
  );
