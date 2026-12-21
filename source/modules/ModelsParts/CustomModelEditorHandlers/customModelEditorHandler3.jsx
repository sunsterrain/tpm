import { uuidv4 } from "../../state/UuidUtilities.jsx";
export async function customModelEditorHandler3(
  {
    _,
    callback2,
    callback3,
    callback5,
    el,
    enabled22,
    isMissing,
    onAdd,
    onClose,
    onUpdate,
    setEnabled,
    setEnabled2,
    setRecord,
    setSrc,
    setState,
    setState12,
    setState18,
    setState2,
    setState20,
    setState3,
    setState4,
    setState5,
    setState6,
    setText,
    setValue2,
    setValue3,
    setValue4,
    state19,
    state2,
    state3,
    value4,
  },
  value,
) {
  if ("import-json" === state19) {
    await onAdd([
      {
        ...value,
        createdAt: new Date(),
      },
    ]);
    onClose?.();
  } else if (
    ("bedrock-claude" === value.apiType ? callback5(value) : state2) &&
    el &&
    value4 &&
    state3
  ) {
    isMissing
      ? await onUpdate(value)
      : await onAdd([
          {
            ...value,
            id: uuidv4(),
            createdAt: new Date(),
          },
        ]);
    setState("");
    callback2("");
    setValue2("");
    setSrc("");
    setState2("");
    setValue4("");
    setState3("openai");
    setState20(callback3("openai"));
    setValue3(128e3);
    setState4(false);
    setState5([]);
    setState6([]);
    setState12(true);
    setRecord({
      prompt: "",
      completion: "",
      cache_creation: "",
      cache_read: "",
    });
    setEnabled2(enabled22);
    setEnabled(false);
    setState18(null);
    onClose?.();
  } else
    setText(
      _({
        id: "wwrAsK",
      }),
    );
}
