import { useVoiceLanguage } from "./speechPreferences.js";
import { VoiceLanguageSelect } from "./RecordingElements.jsx";
import { speechLocales } from "./speechLocales.js";
import { useState, useEffect } from "react";
import { Paragraph } from "../../shared/ui/Paragraph.jsx";

export const VoiceLanguageSelectView = () => {
  const [voiceLanguage, setVoiceLanguage] = useVoiceLanguage("en-US");
  return (
    <VoiceLanguageSelect
      data-element-id="voice-language-select"
      value={voiceLanguage}
      onChange={(event) => setVoiceLanguage(event.target.value)}
    >
      {speechLocales.map((speechLocale) => (
        <option
          value={speechLocale.value}
          className="text-ellipsis"
          key={speechLocale.value}
        >
          {speechLocale.label}
        </option>
      ))}
    </VoiceLanguageSelect>
  );
};

export const RecordingCountdown = () => {
  const [secondsLeft, setSecondsLeft] = useState(120);
  useEffect(() => {
    if (secondsLeft === 0) return;
    const intervalID = setInterval(() => {
      setSecondsLeft((previousCount) => previousCount - 1);
    }, 1000);
    return () => {
      clearInterval(intervalID);
    };
  }, [secondsLeft]);
  return (
    <Paragraph
      style={{
        fontVariantNumeric: "tabular-nums",
      }}
      layout="center"
    >
      {parseInt(secondsLeft / 60)
        .toString()
        .padStart(2, "0")}
      :{(secondsLeft % 60).toString().padStart(2, "0")}
    </Paragraph>
  );
};
