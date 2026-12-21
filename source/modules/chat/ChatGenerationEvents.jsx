import { EventEmitterAdapterApi as EventEmitterAdapterApiImport } from "../state/EventEmitterAdapter.jsx";
let ChatGenerationEventsApi;
let t = new EventEmitterAdapterApiImport.f(),
  r = new Set(),
  i = false;
ChatGenerationEventsApi = {
  A: () => r.size > 0,
  T: () => i,
  _: e => (t.on("generating", e), () => t.off("generating", e)),
  w: e => (t.on("staleVersionBanner", e), () => t.off("staleVersionBanner", e)),
  V: ({
    chatID,
    isGenerating
  }) => {
    isGenerating !== r.has(chatID) && (isGenerating ? r.add(chatID) : r.delete(chatID), t.emit("generating"));
  },
  i: () => {
    i || (i = true, t.emit("staleVersionBanner"));
  }
};
export { ChatGenerationEventsApi };
