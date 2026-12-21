import { EventEmitter } from "../state/EventEmitterAdapter.jsx";
let t = new EventEmitter(),
  r = new Set(),
  i = false;
const hasActiveGenerations = () => r.size > 0;
const isStaleVersion = () => i;
const ChatGenerationEvents__ = (e) => {
  t.on("generating", e);
  return () => t.off("generating", e);
};
const onStaleVersionBanner = (e) => {
  t.on("staleVersionBanner", e);
  return () => t.off("staleVersionBanner", e);
};
const setChatGenerating = ({ chatID, isGenerating }) => {
  if (isGenerating !== r.has(chatID)) {
    isGenerating ? r.add(chatID) : r.delete(chatID);
    t.emit("generating");
  }
};
const emitStaleVersionBanner = () => {
  if (!i) {
    i = true;
    t.emit("staleVersionBanner");
  }
};
export {
  isStaleVersion,
  onStaleVersionBanner,
  setChatGenerating,
  emitStaleVersionBanner,
  hasActiveGenerations,
  ChatGenerationEvents__,
};
