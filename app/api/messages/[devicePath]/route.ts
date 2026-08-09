import { NextRequest, NextResponse } from "next/server";
import { getMessage } from "@/lib/get-message";

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ devicePath: string }> }
) {
  const { devicePath } = await params;

  try {
    const data = await getMessage(devicePath);
    return NextResponse.json(data);
  } catch (err) {
    return NextResponse.json(
      { message: "Failed to fetch messages", data: [] },
      { status: 500 }
    );
  }
}