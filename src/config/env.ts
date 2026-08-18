import { z } from "zod";

const EnvSchema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
});

/**
 * MVP needs no secrets. This exists so future env stays validated at the edge.
 */
export const env = EnvSchema.parse({
  NODE_ENV: process.env.NODE_ENV,
});
