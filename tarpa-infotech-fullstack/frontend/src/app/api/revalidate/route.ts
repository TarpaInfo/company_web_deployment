import { NextRequest, NextResponse } from "next/server";
import { revalidateTag } from "next/cache";

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => ({}));
  const { secret, tag } = body as { secret?: string; tag?: string };

  if (secret !== (process.env.REVALIDATE_SECRET || "tarpa-secret-token")) {
    return NextResponse.json({ message: "Invalid secret" }, { status: 401 });
  }

  revalidateTag(tag || "bootstrap", { expire: 0 });
  return NextResponse.json({ revalidated: true, tag: tag || "bootstrap" });
}