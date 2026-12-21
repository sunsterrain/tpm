export let buildFolderTree = (items, { folderOpenState } = {}) => {
  let options = {};
  items.forEach((item) => {
    options[item.id] = {
      ...item,
      children: [],
    };
  });
  let items2 = [];
  items.forEach((item) => {
    item.parentID && options[item.parentID]
      ? options[item.parentID].children.push(options[item.id])
      : items2.push(options[item.id]);
  });
  let callback = (items3, value2 = 0) => {
    let items4 = [];
    for (let item of items3.sort(
      (left, right) => (left.order || 0) - (right.order || 0),
    )) {
      let options3 = {
        ...item,
        depth: value2,
      };
      items4.push(options3);
      (folderOpenState
        ? folderOpenState[item.id] && item.children.length > 0
        : item.children.length > 0) &&
        (items4 = items4.concat(callback(item.children, value2 + 1)));
    }
    return items4;
  };
  return callback(items2);
};
