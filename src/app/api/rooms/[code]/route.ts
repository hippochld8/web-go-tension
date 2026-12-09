import { NextResponse } from "next/server";
import {
  drawMission,
  getRoom,
  joinRoom,
  leaveRoom,
  resolveMission,
  startRoom,
} from "@/lib/room-store";

interface RouteContext {
  params: Promise<{ code: string }>;
}

export async function GET(_request: Request, context: RouteContext) {
  const { code } = await context.params;
  const room = getRoom(code);
  if (!room) {
    return NextResponse.json(
      { error: "Room tidak ditemukan atau sudah berakhir." },
      { status: 404 }
    );
  }
  return NextResponse.json({ room });
}

export async function POST(request: Request, context: RouteContext) {
  const { code } = await context.params;
  try {
    const body = (await request.json()) as {
      action?: "join" | "start" | "draw" | "resolve" | "leave";
      nickname?: string;
      player_id?: string;
      outcome?: "berhasil" | "gagal";
    };

    switch (body.action) {
      case "join": {
        const result = joinRoom(code, body.nickname ?? "");
        return NextResponse.json(result);
      }
      case "start": {
        const room = startRoom(code);
        return NextResponse.json({ room });
      }
      case "draw": {
        if (!body.player_id) {
          return NextResponse.json(
            { error: "Identitas pemain diperlukan." },
            { status: 400 }
          );
        }
        const room = drawMission(code, body.player_id);
        return NextResponse.json({ room });
      }
      case "resolve": {
        if (body.outcome !== "berhasil" && body.outcome !== "gagal") {
          return NextResponse.json(
            { error: "Status penyelesaian misi tidak valid." },
            { status: 400 }
          );
        }
        const room = resolveMission(code, body.outcome);
        return NextResponse.json({ room });
      }
      case "leave": {
        const room = leaveRoom(code, body.player_id ?? "");
        return NextResponse.json({ room });
      }
      default:
        return NextResponse.json(
          { error: "Aksi tidak dikenali." },
          { status: 400 }
        );
    }
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Terjadi kesalahan pada room.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
