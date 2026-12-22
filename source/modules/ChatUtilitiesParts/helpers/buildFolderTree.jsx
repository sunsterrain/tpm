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
  const callback = (children, depth = 0) => {
    let items4 = [];
    for (const item of children.sort(
      (left, right) => (left.order || 0) - (right.order || 0),
    )) {
      const options3 = {
        ...item,
        depth,
      };
      items4.push(options3);
      if (
        folderOpenState
          ? folderOpenState[item.id] && item.children.length > 0
          : item.children.length > 0
      ) {
        items4 = items4.concat(callback(item.children, depth + 1));
      }
    }
    return items4;
  };
  return callback(children);
};
