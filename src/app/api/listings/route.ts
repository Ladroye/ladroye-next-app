import { NextRequest, NextResponse } from "next/server";
import { listNettyProducts } from "@/lib/netty";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const page = Math.max(1, Number(req.nextUrl.searchParams.get("page") ?? "1") || 1);
  const limit = Math.min(50, Math.max(1, Number(req.nextUrl.searchParams.get("limit") ?? "12") || 12));

  const { total, data } = await listNettyProducts(page, limit);

  return NextResponse.json(
    { page, limit, total, data },
    { headers: { "Cache-Control": "no-store" } }
  );
}
