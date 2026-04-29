import { NextResponse } from "next/server";
import { getSeriesById } from "@/lib/data";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const series = getSeriesById(id);

  if (!series) {
    return NextResponse.json({ error: "Series not found" }, { status: 404 });
  }

  return NextResponse.json(series);
}
