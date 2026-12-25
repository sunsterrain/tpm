import { messageFWsBTs } from "../../Models.jsx";
export async function testCustomModel({
  callback7: probeCapabilities,
  callback9: importModelInfo,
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
    const importedModelInfo = await importModelInfo();
    var probeCapabilitiesResult = await probeCapabilities(importedModelInfo);
    setState13(!!probeCapabilitiesResult.systemMessageSupported);
    setState14(!!probeCapabilitiesResult.streamOutputSupported);
    setState9(!!probeCapabilitiesResult.pluginSupported);
    setState(!!probeCapabilitiesResult.visionSupported);
    setState11(!!probeCapabilitiesResult.pdfSupported);
    setState12(!!probeCapabilitiesResult.externalImageURLSupported);
    setState15(!!probeCapabilitiesResult.thinkingSupported);
    setState16(!!probeCapabilitiesResult.promptCachingSupported);
    setState17(probeCapabilitiesResult.providerTools || []);
    setState20(probeCapabilitiesResult.supportedParameters || []);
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
