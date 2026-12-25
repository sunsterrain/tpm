import { Button } from "../../components/ui/Button.jsx";
import { v4 as uuidv4 } from "uuid";
import { joinClassNames } from "../../ui/joinClassNames.jsx";
import "../../ChatUtilities.jsx";
export function resetCustomModelForm(
  {
    callback2: setModelTitle,
    getParameterGroup,
    enabled22: enabled,
    flag2: isAddingModels,
    isDisabled,
    locked,
    setEnabled,
    setEnabled2,
    setModels,
    setRecord,
    setRecord2,
    setSelectedOrModels,
    setSrc,
    setState12: setState,
    setState18,
    setState19,
    setState2,
    setState20,
    setState3,
    setState4,
    setState5,
    setState6,
    setState7,
    setState8,
    setText,
    setText2,
    setValue2: setValue,
    setValue3,
    setValue4,
    setValue5,
    setValue6,
    id,
  },
  item,
) {
  return (
    <Button
      data-element-id="custom-model-input-method-tab"
      data-element-key={item.id}
      type="button"
      onClick={() => {
        setState19(item.id);
        setText2("authentication");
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
        setState(true);
        setText("");
        setValue5("");
        setRecord({
          prompt: "",
          completion: "",
          cache_creation: "",
          cache_read: "",
        });
        setEnabled2(enabled);
        setEnabled(false);
        setState18(null);
        setState7("no-auth");
        setState8([
          {
            id: uuidv4(),
            key: "Authorization",
            value: "",
          },
        ]);
        setValue6("");
        setModels([]);
        setSelectedOrModels([]);
        setRecord2({
          status: "idle",
          result: null,
        });
      }}
      disabled={locked || isDisabled || isAddingModels}
      rounded="md"
      weight="medium"
      transition="colors"
      scale="sm"
      padding="compact"
      wrap="nowrap"
      className={joinClassNames(
        id === item.id
          ? "bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-50 shadow-sm"
          : "text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-gray-50",
      )}
      key={item.id}
    >
      {item.title}
    </Button>
  );
}
