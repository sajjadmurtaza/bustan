import { notFound } from "next/navigation";
import { CelebrationPlayground } from "@/components/dev/celebration-playground";

export default function CelebrationPreviewPage() {
  if (process.env.NODE_ENV !== "development") notFound();
  return <CelebrationPlayground />;
}
