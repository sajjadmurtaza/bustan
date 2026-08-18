import { hashSecret } from "@/lib/ids";
import { settingsService } from "@/domains/settings/settings-service";

export type GateChallenge =
  { type: "pin" } | { type: "math"; a: number; b: number; question: string };

export const parentGate = {
  challenge(): GateChallenge {
    const pin = settingsService.get().parentPin;
    if (pin) return { type: "pin" };
    const a = 10 + Math.floor(Math.random() * 8);
    const b = 2 + Math.floor(Math.random() * 8);
    return { type: "math", a, b, question: `What is ${a} + ${b}?` };
  },
  verify(input: string, challenge: GateChallenge): boolean {
    const trimmed = input.trim();
    if (challenge.type === "pin") {
      const pin = settingsService.get().parentPin;
      if (!pin) return false;
      return hashSecret(trimmed) === pin;
    }
    return Number(trimmed) === challenge.a + challenge.b;
  },
  storePin(pin: string) {
    settingsService.setPin(pin);
  },
};
