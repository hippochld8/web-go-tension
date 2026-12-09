import { NextResponse } from "next/server";
import { createRoom } from "@/lib/room-store";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { nickname?: string };
    const nickname = body.nickname ?? "";
    const result = await createRoom(nickname);
    return NextResponse.json(result, { status: 201 });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Gagal membuat room.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
