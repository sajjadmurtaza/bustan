"use client";

import type { DigitalDemo } from "@/lib/types";
import { LookNoticePlay } from "@/components/demos/look-notice";
import { MatchPairsPlay } from "@/components/demos/match-pairs";
import { ObserveCloudsPlay } from "@/components/demos/observe-clouds";
import { PlantGarden } from "@/components/demos/plant-garden";
import { SortSizesPlay } from "@/components/demos/sort-sizes";
import { StackBridgePlay } from "@/components/demos/stack-bridge";
import { StretchPathPlay } from "@/components/demos/stretch-path";

export function DigitalDemoPlay({
  demo,
  activityId,
  onReady,
}: {
  demo: DigitalDemo;
  activityId?: string;
  onReady: () => void;
}) {
  if (demo.kind === "plant-bean") return <PlantGarden onDone={onReady} />;
  if (demo.kind === "sort-sizes") {
    return <SortSizesPlay activityId={activityId} onDone={onReady} />;
  }
  if (demo.kind === "stack-bridge") {
    return <StackBridgePlay activityId={activityId} onDone={onReady} />;
  }
  if (demo.kind === "match-pairs") {
    return (
      <MatchPairsPlay
        pairs={demo.pairs}
        activityId={activityId}
        mode={activityId === "think-shadow-shapes" ? "shadows" : "twins"}
        onDone={onReady}
      />
    );
  }
  if (demo.kind === "stretch-path") return <StretchPathPlay onDone={onReady} />;
  if (activityId === "nature-cloud-watch") return <ObserveCloudsPlay onDone={onReady} />;
  return <LookNoticePlay onDone={onReady} />;
}
