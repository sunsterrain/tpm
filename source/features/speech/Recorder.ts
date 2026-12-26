await new Promise<any>((resolve, reject) => {
  const script = document.createElement("script");
  script.src = "/lib/audio-recorder/js/WebAudioRecorder.min.js";
  script.onload = resolve;
  script.onerror = reject;
  document.head.appendChild(script);
});

export {};
