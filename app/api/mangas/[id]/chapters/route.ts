import { NextResponse } from "next/server";
import { getChaptersBySeriesId } from "@/lib/data";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const chapters = getChaptersBySeriesId(id);
  
  // Directly returns the chapter list as requested (Fast Query)
  return NextResponse.json(chapters);
}
