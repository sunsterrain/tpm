import { messageFWsBTs } from "../../Models.jsx";
export async function customModelEditorHandler4({
  callback7,
  callback9,
  divRef,
  i18n,
  setLocked,
  setRecord2,
  setState10,
  setState11,
  setState12,
  setState13,
  setState14,
  setState15,
  setState16,
  setState17,
  setState20,
  setState9,
  setText,
  setText2,
}) {
  setLocked(true);
  setText("");
  setText2("capabilities");
  requestAnimationFrame(() => {
    divRef.current?.scrollIntoView({
      block: "center",
      behavior: "smooth",
    });
  });
  setRecord2({
    status: "testing",
    result: null,
  });
  try {
    var callback7Result;
    let value = await callback9();
    callback7Result = await callback7(value);
    setState13(!!callback7Result.systemMessageSupported);
    setState14(!!callback7Result.streamOutputSupported);
    setState9(!!callback7Result.pluginSupported);
    setState10(!!callback7Result.visionSupported);
    setState11(!!callback7Result.pdfSupported);
    setState12(!!callback7Result.externalImageURLSupported);
    setState15(!!callback7Result.thinkingSupported);
    setState16(!!callback7Result.promptCachingSupported);
    setState17(callback7Result.providerTools || []);
    setState20(callback7Result.supportedParameters || []);
  } catch (error2) {
    console.error(error2);
    setRecord2({
      status: "failed",
      result: null,
    });
    setText(error2.message || i18n._(messageFWsBTs));
  } finally {
    setLocked(false);
  }
}
