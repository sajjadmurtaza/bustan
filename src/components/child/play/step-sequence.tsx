"use client";

import type { BeanMark, PlantTool } from "@/domains/child-play/plant-bean";
import {
  SeedPicture,
  SoilPicture,
  WaterPicture,
} from "@/components/child/illustrations/need-pictures";

function Picture({ id }: { id: PlantTool }) {
  if (id === "soil") return <SoilPicture className="h-8 w-8" />;
  if (id === "bean") return <SeedPicture className="h-8 w-8" />;
  return <WaterPicture className="h-8 w-8" />;
}

export function StepSequence({
  marks,
  showCount,
  current,
  total,
}: {
  marks: { id: PlantTool; mark: BeanMark }[];
  showCount: boolean;
  current: number;
  total: number;
}) {
  return (
    <div className="mt-3 flex items-center gap-2" data-testid="step-sequence">
      {marks.map((item) => (
        <span
          key={item.id}
          data-mark={item.mark}
          className={`flex h-11 w-11 items-center justify-center rounded-2xl ${
            item.mark === "now"
              ? "ring-4 ring-[#ffd84d] bg-[#fff9ed]"
              : item.mark === "done"
                ? "bg-[#eaf6ee]"
                : "bg-[#f4efe2] opacity-55"
          }`}
        >
          <Picture id={item.id} />
        </span>
      ))}
      {showCount ? (
        <span
          data-testid="play-progress"
          className="ps-1 text-[length:var(--child-min)] font-extrabold text-navy/45"
        >
          {current} / {total}
        </span>
      ) : null}
    </div>
  );
}
