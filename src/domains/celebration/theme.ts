import type { CategoryId } from "@/lib/types";
import { isKindnessActivity, isWorshipActivity } from "./config";
import type { CelebrationMessageKey, CelebrationTone, CelebrationType } from "./types";

export function normalizeCelebrationCategory(
  category?: "think" | "build" | "nature" | "move" | "create" | "deen" | "grow",
): CategoryId {
  if (category === "grow") return "nature";
  return category ?? "nature";
}

export function celebrationTone(
  category: CategoryId,
  activityId?: string,
): CelebrationTone {
  if (isWorshipActivity(activityId)) return "calm";
  if (isKindnessActivity(activityId)) return "kind";
  if (category === "nature") return "garden";
  if (category === "deen") return "kind";
  return category;
}

export function celebrationTypesForTone(
  tone: CelebrationTone,
): readonly CelebrationType[] {
  if (tone === "garden") return ["flowers", "petals", "leaves", "sprout"];
  if (tone === "think") return ["sparkles"];
  if (tone === "build") return ["sparkles"];
  if (tone === "create") return ["sparkles", "flowers", "petals"];
  if (tone === "move") return ["leaves", "sparkles"];
  if (tone === "kind") return ["flowers", "petals"];
  return ["lantern", "sparkles"];
}

export function celebrationMessageKey(
  tone: CelebrationTone,
  activityId?: string,
): CelebrationMessageKey {
  if (activityId === "nature-grow-bean") return "lookItGrew";
  if (activityId === "build-cardboard-bridge") return "yourBridgeHeld";
  if (activityId === "think-match-pairs" || activityId?.includes("match")) {
    return "youFoundAMatch";
  }
  if (activityId === "nature-cloud-watch") return "youFoundACloud";
  if (tone === "kind") return "thatWasKind";
  if (tone === "move") return "youMadeIt";
  if (tone === "think") return "youPutThemInOrder";
  if (tone === "calm") return "youDidIt";
  if (tone === "garden") return "lookItGrew";
  return "youDidIt";
}
