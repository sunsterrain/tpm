import EventEmitter from "eventemitter3";
const eventEmitter = new EventEmitter();
const set = new Set();
let staleVersion = false;
const hasActiveGenerations = () => set.size > 0;
const isStaleVersion = () => staleVersion;
const ChatGenerationEvents__ = (props) => {
  eventEmitter.on("generating", props);
  return () => eventEmitter.off("generating", props);
};
const onStaleVersionBanner = (listener) => {
  eventEmitter.on("staleVersionBanner", listener);
  return () => eventEmitter.off("staleVersionBanner", listener);
};
const setChatGenerating = ({ chatID, isGenerating }) => {
  if (isGenerating !== set.has(chatID)) {
    if (isGenerating) {
      set.add(chatID);
    } else {
      set.delete(chatID);
    }
    eventEmitter.emit("generating");
  }
};
const emitStaleVersionBanner = () => {
  if (!staleVersion) {
    staleVersion = true;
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
