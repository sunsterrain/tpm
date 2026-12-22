export const isEmptyImportData = (allData) =>
  !Object.keys(allData).some((dataKey) =>
    Array.isArray(allData[dataKey])
      ? !!allData[dataKey].length
      : !!allData[dataKey],
  );
