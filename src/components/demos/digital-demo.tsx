"use client";

import type { ReactNode } from "react";
import type { DigitalDemo, DigitalDemoKind } from "@/lib/types";
import { LifeChoicePlay } from "@/components/demos/life-choice";
import { LookNoticePlay } from "@/components/demos/look-notice";
import { MatchPairsPlay } from "@/components/demos/match-pairs";
import { ObserveCloudsPlay } from "@/components/demos/observe-clouds";
import { PlantGarden } from "@/components/demos/plant-garden";
import { SortSizesPlay } from "@/components/demos/sort-sizes";
import { StackBridgePlay } from "@/components/demos/stack-bridge";
import { StretchPathPlay } from "@/components/demos/stretch-path";

type PlayProps = {
  demo: DigitalDemo;
  activityId?: string;
  onReady: () => void;
};

const PLAY: Record<DigitalDemoKind, (props: PlayProps) => ReactNode> = {
  "plant-bean": ({ onReady }) => <PlantGarden onDone={onReady} />,
  "sort-sizes": ({ activityId, onReady }) => (
    <SortSizesPlay activityId={activityId} onDone={onReady} />
  ),
  "stack-bridge": ({ activityId, onReady }) => (
    <StackBridgePlay activityId={activityId} onDone={onReady} />
  ),
  "match-pairs": ({ demo, activityId, onReady }) => (
    <MatchPairsPlay
      pairs={demo.pairs}
      activityId={activityId}
      mode={activityId === "think-shadow-shapes" ? "shadows" : "twins"}
      onDone={onReady}
    />
  ),
  "stretch-path": ({ onReady }) => <StretchPathPlay onDone={onReady} />,
  "steps-only": ({ onReady }) => <LookNoticePlay onDone={onReady} />,
  "life-choice": ({ activityId, onReady }) =>
    activityId ? <LifeChoicePlay activityId={activityId} onDone={onReady} /> : null,
};

export function DigitalDemoPlay({
  demo,
  activityId,
  onReady,
}: {
  demo: DigitalDemo;
  activityId?: string;
  onReady: () => void;
}) {
  if (activityId === "nature-cloud-watch") {
    return <ObserveCloudsPlay onDone={onReady} />;
  }
  const Play = PLAY[demo.kind] ?? PLAY["steps-only"];
  return Play({ demo, activityId, onReady });
}
