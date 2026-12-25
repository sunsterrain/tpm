import { v4 as uuidv4 } from "uuid";
export async function saveCustomModel(
  {
    _,
    callback2: setModelTitle,
    getParameterGroup,
    callback5: hasAWSCredentials,
    el,
    enabled22: enabled,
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
    setValue2: setValue,
    setValue3,
    setValue4,
    id,
    endpoint,
    apiType,
    modelID,
  },
  customModelTestingOptions,
) {
  if (id === "import-json") {
    await onAdd([
      {
        ...customModelTestingOptions,
        createdAt: new Date(),
      },
    ]);
    onClose?.();
  } else if (
    (customModelTestingOptions.apiType === "bedrock-claude"
      ? hasAWSCredentials(customModelTestingOptions)
      : endpoint) &&
    el &&
    modelID &&
    apiType
  ) {
    if (isMissing) {
      await onUpdate(customModelTestingOptions);
    } else {
      await onAdd([
        {
          ...customModelTestingOptions,
          id: uuidv4(),
          createdAt: new Date(),
        },
      ]);
    }
    setState("");
    setModelTitle("");
    setValue("");
    setSrc("");
    setState2("");
    setValue4("");
    setState3("openai");
    setState20(getParameterGroup("openai"));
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
    setEnabled2(enabled);
    setEnabled(false);
    setState18(null);
    onClose?.();
  } else
    setText(
      _({
        id: "wwrAsK" /* Please fill in all required fields */,
      }),
    );
}
