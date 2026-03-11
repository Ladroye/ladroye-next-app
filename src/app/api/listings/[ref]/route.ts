import { NextRequest, NextResponse } from "next/server";
import { getNettyProductByRef } from "@/lib/netty";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(_req: NextRequest, context: { params: Promise<{ ref: string }> }) {
  const { ref } = await context.params;
  const cleanRef = (ref ?? "").trim();

  if (!cleanRef) {
    return NextResponse.json({ error: "ref manquante" }, { status: 400 });
  }

  const item = await getNettyProductByRef(cleanRef);

  if (!item) {
    return NextResponse.json({ error: "not_found" }, { status: 404 });
  }

  return NextResponse.json(item, { headers: { "Cache-Control": "no-store" } });
}
