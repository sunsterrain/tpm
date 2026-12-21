import { f as EventEmitterAdapter_f } from "../state/EventEmitterAdapter.jsx";
let t = new EventEmitterAdapter_f(),
  r = new Set(),
  i = false;
const ChatGenerationEvents_A = () => r.size > 0;
const ChatGenerationEvents_T = () => i;
const ChatGenerationEvents__ = e => (t.on("generating", e), () => t.off("generating", e));
const ChatGenerationEvents_w = e => (t.on("staleVersionBanner", e), () => t.off("staleVersionBanner", e));
const ChatGenerationEvents_V = ({
  chatID,
  isGenerating
}) => {
  isGenerating !== r.has(chatID) && (isGenerating ? r.add(chatID) : r.delete(chatID), t.emit("generating"));
};
const ChatGenerationEvents_i = () => {
  i || (i = true, t.emit("staleVersionBanner"));
};
export { ChatGenerationEvents_T, ChatGenerationEvents_w, ChatGenerationEvents_V, ChatGenerationEvents_i, ChatGenerationEvents_A, ChatGenerationEvents__ };
