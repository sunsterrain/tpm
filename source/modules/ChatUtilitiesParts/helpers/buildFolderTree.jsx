export const buildFolderTree = (items, { folderOpenState } = {}) => {
  const options = {};
  items.forEach((item) => {
    options[item.id] = {
      ...item,
      children: [],
    };
  });
  const children = [];
  items.forEach((item) => {
    if (item.parentID && options[item.parentID]) {
      options[item.parentID].children.push(options[item.id]);
    } else {
      children.push(options[item.id]);
    }
  });
  const flattenFolders = (children, depth = 0) => {
    let flattened = [];
    for (const item of children.sort(
      (left, right) => (left.order || 0) - (right.order || 0),
    )) {
      const folderWithDepth = {
        ...item,
        depth,
      };
      flattened.push(folderWithDepth);
      if (
        folderOpenState
          ? folderOpenState[item.id] && item.children.length > 0
          : item.children.length > 0
      ) {
        flattened = flattened.concat(flattenFolders(item.children, depth + 1));
      }
    }
    return flattened;
  };
  return flattenFolders(children);
};
