import { hashSecret } from "@/lib/ids";
import { settingsRepository } from "@/repositories/settings-repository";
import type { AccessibilitySettings, SettingsState } from "@/lib/types";

export const settingsService = {
  get(): SettingsState {
    return settingsRepository.get();
  },
  update(patch: Partial<SettingsState>) {
    const current = settingsRepository.get();
    settingsRepository.save({ ...current, ...patch });
  },
  updateAccessibility(patch: Partial<AccessibilitySettings>) {
    const current = settingsRepository.get();
    settingsRepository.save({
      ...current,
      accessibility: { ...current.accessibility, ...patch },
    });
  },
  setPin(pin: string | null) {
    if (pin && !/^\d{4}$/.test(pin)) {
      throw new Error("PIN must be 4 digits.");
    }
    settingsService.update({ parentPin: pin ? hashSecret(pin) : null });
  },
};
