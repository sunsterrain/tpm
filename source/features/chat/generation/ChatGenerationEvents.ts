import EventEmitter from "eventemitter3";

const eventEmitter = new EventEmitter();
const listeners = new Set<any>();
let staleVersion = false;
export const hasActiveGenerations = () => listeners.size > 0;
export const isStaleVersion = () => staleVersion;
export const subscribeToGenerating = (listener: () => void) => {
  eventEmitter.on("generating", listener);
  return () => eventEmitter.off("generating", listener);
};

export const onStaleVersionBanner = (listener: () => void) => {
  eventEmitter.on("staleVersionBanner", listener);
  return () => eventEmitter.off("staleVersionBanner", listener);
};

export const setChatGenerating = ({
  chatID,
  isGenerating,
}: {
  chatID: string;
  isGenerating: boolean;
}) => {
  if (isGenerating !== listeners.has(chatID)) {
    if (isGenerating) {
      listeners.add(chatID);
    } else {
      listeners.delete(chatID);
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
