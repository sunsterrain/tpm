import { messageFWsBTs } from "../../Models.jsx";
export async function testCustomModel({
  callback7,
  callback9,
  divRef,
  i18n,
  setLocked,
  setRecord2: setRecord,
  setState10: setState,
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
  setRecord({
    status: "testing",
    result: null,
  });
  try {
    const value = await callback9();
    var callback7Result = await callback7(value);
    setState13(!!callback7Result.systemMessageSupported);
    setState14(!!callback7Result.streamOutputSupported);
    setState9(!!callback7Result.pluginSupported);
    setState(!!callback7Result.visionSupported);
    setState11(!!callback7Result.pdfSupported);
    setState12(!!callback7Result.externalImageURLSupported);
    setState15(!!callback7Result.thinkingSupported);
    setState16(!!callback7Result.promptCachingSupported);
    setState17(callback7Result.providerTools || []);
    setState20(callback7Result.supportedParameters || []);
  } catch (error) {
    console.error(error);
    setRecord({
      status: "failed",
      result: null,
    });
    setText(error.message || i18n._(messageFWsBTs));
  } finally {
    setLocked(false);
  }
}
