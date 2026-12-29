import { SelectField } from "../../shared/ui/SelectField.tsx";
import { useVoiceLanguage } from "./speechPreferences.ts";

import { speechLocales } from "./speechLocales.ts";
import { useState, useEffect } from "react";

export const VoiceLanguageSelectView = () => {
  const [voiceLanguage, setVoiceLanguage] = useVoiceLanguage("en-US");
  return (
    <SelectField
      variant="ringGrayPlain"
      scale="selectCompact"
      className="rounded-md border-0 focus:ring-2"
      data-element-id="voice-language-select"
      value={voiceLanguage}
      onChange={(event) => setVoiceLanguage(event.target.value)}
    >
      {speechLocales.map((speechLocale) => (
        <option value={speechLocale.value} className="text-ellipsis" key={speechLocale.value}>
          {speechLocale.label}
        </option>
      ))}
    </SelectField>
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
    <p
      style={{
        fontVariantNumeric: "tabular-nums",
      }}
      className="text-center"
    >
      {parseInt((secondsLeft / 60) as any)
        .toString()
        .padStart(2, "0")}
      :{(secondsLeft % 60).toString().padStart(2, "0")}
    </p>
  );
};
