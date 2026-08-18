"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { useNarration } from "@/i18n/use-narration";
import { speechService } from "@/domains/speech/speech-service";
import { usePathname } from "@/i18n/navigation";

type ChildChromeValue = {
  line: string;
  setLine: (text: string) => void;
  replay: () => void;
  speaking: boolean;
};

const ChildChromeContext = createContext<ChildChromeValue | null>(null);

export function useChildChrome() {
  return useContext(ChildChromeContext);
}

export function ChildChromeProvider({ children }: { children: ReactNode }) {
  const { speak } = useNarration();
  const path = usePathname();
  const [line, setLine] = useState("");
  const [speaking, setSpeaking] = useState(false);
  const [speakPath, setSpeakPath] = useState(path);
  if (speakPath !== path) {
    setSpeakPath(path);
    setSpeaking(false);
    setLine("");
  }

  useEffect(() => {
    speechService.stop();
  }, [path]);

  const setLineStable = useCallback((text: string) => {
    setLine(text);
  }, []);

  const replay = useCallback(() => {
    if (!line) return;
    setSpeaking(true);
    speak(line, { replay: true });
    window.setTimeout(() => setSpeaking(false), 400);
  }, [line, speak]);

  const value = useMemo(
    () => ({ line, setLine: setLineStable, replay, speaking }),
    [line, replay, setLineStable, speaking],
  );

  return (
    <ChildChromeContext.Provider value={value}>{children}</ChildChromeContext.Provider>
  );
}
