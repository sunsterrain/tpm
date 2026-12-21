import { toast } from "react-hot-toast";
import { isRuleMissingUserTags, messageX2knav } from "../../Agents.jsx";
export async function agentEditorHandler2({
  _,
  callback2,
  callback3,
  dynamicContextEndpoints,
  i18n,
  limits,
  onAdd,
  onCancel,
  setState,
  setState10,
  setState2,
  setState3,
  setState4,
  setState5,
  setValue2,
  state,
  state2,
  state4,
}) {
  if (!state || !state4)
    return void toast.error(
      _({
        id: "Q9vh8b",
      }),
    );
  if (limits.some(isRuleMissingUserTags))
    return void toast.error(
      _({
        id: "nNcJGb",
      }),
    );
  if (state2 && !state2.startsWith("http://") && !state2.startsWith("https://"))
    return void toast.error(
      _({
        id: "NI0r0N",
      }),
    );
  if (
    (dynamicContextEndpoints || []).some(
      (item) => !item.name || (item?.source !== "static" && !item.url),
    )
  )
    return void toast.error(
      _({
        id: "NdMF3Q",
      }),
    );
  try {
    let { payload, memoryBlobURLs } = await callback2();
    await onAdd(payload, {
      throwOnError: true,
    });
    callback3(memoryBlobURLs);
    setState("");
    setState2("");
    setState3("");
    setState4("");
    setState5([]);
    setValue2("");
    setState10(false);
    onCancel();
  } catch (error) {
    console.error("Error adding character:", error);
    let userMessage = error.userMessage || i18n._(messageX2knav);
    toast.error(userMessage);
  }
}
