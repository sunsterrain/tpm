import EventEmitter from "eventemitter3";

const eventEmitter = new EventEmitter();
const set = new Set();
let staleVersion = false;
export const hasActiveGenerations = () => set.size > 0;
export const isStaleVersion = () => staleVersion;
export const subscribeToGenerating = (props) => {
  eventEmitter.on("generating", props);
  return () => eventEmitter.off("generating", props);
};

export const onStaleVersionBanner = (listener) => {
  eventEmitter.on("staleVersionBanner", listener);
  return () => eventEmitter.off("staleVersionBanner", listener);
};

export const setChatGenerating = ({ chatID, isGenerating }) => {
  if (isGenerating !== set.has(chatID)) {
    if (isGenerating) {
      set.add(chatID);
    } else {
      set.delete(chatID);
    }
    eventEmitter.emit("generating");
  }
};

export const emitStaleVersionBanner = () => {
  if (!staleVersion) {
    staleVersion = true;
    eventEmitter.emit("staleVersionBanner");
  }
};
