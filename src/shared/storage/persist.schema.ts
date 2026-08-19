import { z } from "zod";

export const CURRENT_SCHEMA_VERSION = 5;

export const AccessibilitySchema = z.object({
  reducedMotion: z.boolean(),
  sound: z.boolean(),
  voice: z.boolean(),
  ambientSound: z.boolean(),
  highContrast: z.boolean(),
  textScale: z.enum(["normal", "large"]),
});

export const ChildSchema = z.object({
  id: z.string().min(1),
  nickname: z.string().min(1),
  age: z.number().int().min(3).max(12),
  avatar: z.object({
    skin: z.string(),
    hair: z.string(),
    hijab: z.boolean(),
  }),
  interests: z.array(z.string()),
  goals: z.array(z.string()),
  locationPreference: z.enum(["indoor", "outdoor", "either"]),
  typicalMinutes: z.number().int().positive(),
  availableMaterials: z.array(z.string()),
  parentAvailable: z.boolean(),
});

export const PersistedEnvelopeSchema = z
  .object({
    schemaVersion: z.number().int().positive().optional(),
    auth: z.unknown().optional(),
    family: z.unknown().optional(),
    progress: z.unknown().optional(),
    settings: z.unknown().optional(),
  })
  .passthrough();
