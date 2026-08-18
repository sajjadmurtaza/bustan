import { NextResponse } from "next/server";

/**
 * Cloud TTS stays server-side. Without BUSTAN_TTS_KEY the client falls back.
 * Do not put provider credentials in NEXT_PUBLIC_* variables.
 */
export async function POST() {
  const key = process.env.BUSTAN_TTS_KEY;
  if (!key) return new NextResponse(null, { status: 204 });
  return NextResponse.json(
    { error: "Configured TTS provider is not wired in this build." },
    { status: 501 },
  );
}
