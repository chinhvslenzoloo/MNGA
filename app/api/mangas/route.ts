import { NextResponse } from "next/server";
import { mockSeries } from "@/lib/data";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const type = searchParams.get("type");
  const search = searchParams.get("search");

  let filtered = [...mockSeries];

  if (type && type !== "all") {
    filtered = filtered.filter(s => s.type === type);
  }

  if (search) {
    filtered = filtered.filter(s => s.title.toLowerCase().includes(search.toLowerCase()));
  }

  return NextResponse.json(filtered);
}
