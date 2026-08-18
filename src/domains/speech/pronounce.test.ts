import { describe, expect, it } from "vitest";
import { pronounceForTts } from "./pronounce";

describe("pronounceForTts", () => {
  it("rewrites Latin Islamic terms for English TTS only", () => {
    expect(pronounceForTts("Remember Allah and the Qur'an", "en")).toBe(
      "Remember Allaah and the Kuran",
    );
    expect(pronounceForTts("Allah", "ar")).toBe("Allah");
  });
});
