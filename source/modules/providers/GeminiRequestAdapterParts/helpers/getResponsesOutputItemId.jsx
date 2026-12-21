export let getResponsesOutputItemId = (value) => {
  let items2 = Array.isArray(value?.content) ? value.content : null;
  return (
    value?.output_item_id ||
    value?.id ||
    items2?.find((value3) => value3.output_item_id)?.output_item_id ||
    items2?.find((value3) => value3.id)?.id
  );
};
