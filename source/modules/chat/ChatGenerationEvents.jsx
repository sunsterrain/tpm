import { EventEmitter } from "../state/EventEmitterAdapter.jsx";
let eventEmitter = new EventEmitter(),
  set = new Set(),
  flag = false;
const hasActiveGenerations = () => set.size > 0;
const isStaleVersion = () => flag;
const ChatGenerationEvents__ = (props) => {
  eventEmitter.on("generating", props);
  return () => eventEmitter.off("generating", props);
};
const onStaleVersionBanner = (value) => {
  eventEmitter.on("staleVersionBanner", value);
  return () => eventEmitter.off("staleVersionBanner", value);
};
const setChatGenerating = ({ chatID, isGenerating }) => {
  if (isGenerating !== set.has(chatID)) {
    isGenerating ? set.add(chatID) : set.delete(chatID);
    eventEmitter.emit("generating");
  }
};
const emitStaleVersionBanner = () => {
  if (!flag) {
    flag = true;
    eventEmitter.emit("staleVersionBanner");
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
