import { MISSIONS } from "@/data/missions";
import { TENSIPEDIA_BY_ID } from "@/data/tensipedia";
import { getSupabaseServerClient } from "@/lib/supabase";
import type { Player, RoomState } from "@/types/game";

const PAWN_COLORS: Player["pawn_color"][] = [
  "merah",
  "biru",
  "hijau",
  "kuning",
  "ungu",
  "oranye",
];

const MAX_PLAYERS = 6;
const ROOM_TTL_MS = 6 * 60 * 60 * 1000; // 6 hours automatic cleanup
const CODE_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

type RoomListener = (room: RoomState) => void;

interface StoreGlobal {
  rooms: Map<string, RoomState>;
  listeners: Map<string, Set<RoomListener>>;
}

const globalForStore = globalThis as unknown as {
  __goTensionStore?: StoreGlobal;
};

function getMemoryStore(): StoreGlobal {
  if (!globalForStore.__goTensionStore) {
    globalForStore.__goTensionStore = {
      rooms: new Map<string, RoomState>(),
      listeners: new Map<string, Set<RoomListener>>(),
    };
  }
  return globalForStore.__goTensionStore;
}

function cleanupExpiredMemoryRooms() {
  const store = getMemoryStore();
  const now = Date.now();
  for (const [code, room] of store.rooms.entries()) {
    const updatedAt = Date.parse(room.updated_at);
    if (!Number.isNaN(updatedAt) && now - updatedAt > ROOM_TTL_MS) {
      store.rooms.delete(code);
      store.listeners.delete(code);
    }
  }
}

function randomRoomCode(): string {
  let code = "";
  for (let i = 0; i < 5; i++) {
    code += CODE_ALPHABET[Math.floor(Math.random() * CODE_ALPHABET.length)];
  }
  return code;
}

function generateId(prefix: string): string {
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
}

function normalizeCode(code: string): string {
  return code.trim().toUpperCase();
}

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function emitMemoryUpdate(room: RoomState) {
  const store = getMemoryStore();
  const subs = store.listeners.get(room.room_code);
  if (!subs) return;
  for (const listener of subs) {
    try {
      listener(room);
    } catch {
      // Ignore individual subscriber errors
    }
  }
}

export function subscribeRoom(code: string, listener: RoomListener): () => void {
  const normalized = normalizeCode(code);
  const store = getMemoryStore();
  let subs = store.listeners.get(normalized);
  if (!subs) {
    subs = new Set<RoomListener>();
    store.listeners.set(normalized, subs);
  }
  subs.add(listener);

  return () => {
    const current = store.listeners.get(normalized);
    if (!current) return;
    current.delete(listener);
    if (current.size === 0) {
      store.listeners.delete(normalized);
    }
  };
}

function toRoomState(row: Record<string, unknown>): RoomState {
  return {
    room_code: String(row.room_code),
    status: row.status as RoomState["status"],
    players: (row.players as Player[]) ?? [],
    used_mission_ids: (row.used_mission_ids as string[]) ?? [],
    unlocked_tensipedia_ids: (row.unlocked_tensipedia_ids as string[]) ?? [],
    active_mission: (row.active_mission as RoomState["active_mission"]) ?? null,
    last_reward: (row.last_reward as RoomState["last_reward"]) ?? null,
    mission_count: Number(row.mission_count ?? 0),
    pool_reset_count: Number(row.pool_reset_count ?? 0),
    created_at: String(row.created_at),
    updated_at: String(row.updated_at),
  };
}

export async function getRoom(code: string): Promise<RoomState | null> {
  const normalized = normalizeCode(code);
  const supabase = getSupabaseServerClient();

  if (supabase) {
    const { data, error } = await supabase
      .from("rooms")
      .select("*")
      .eq("room_code", normalized)
      .maybeSingle();

    if (error) {
      throw new Error(`Gagal memuat room: ${error.message}`);
    }
    return data ? toRoomState(data as Record<string, unknown>) : null;
  }

  cleanupExpiredMemoryRooms();
  const store = getMemoryStore();
  return store.rooms.get(normalized) ?? null;
}

export async function createRoom(
  nickname: string
): Promise<{ room: RoomState; player: Player }> {
  const cleanName = nickname.trim().slice(0, 24);
  if (!cleanName) {
    throw new Error("Nama panggilan tidak boleh kosong.");
  }

  const supabase = getSupabaseServerClient();
  const now = new Date().toISOString();

  const player: Player = {
    player_id: generateId("plr"),
    nickname: cleanName,
    is_host: true,
    pawn_color: PAWN_COLORS[0],
    joined_at: now,
  };

  if (supabase) {
    // Lazily purge rooms older than 6 hours (best-effort, non-blocking)
    const cutoff = new Date(Date.now() - ROOM_TTL_MS).toISOString();
    void supabase.from("rooms").delete().lt("updated_at", cutoff);

    for (let attempt = 0; attempt < 10; attempt++) {
      const roomCode = randomRoomCode();
      const newRoom: RoomState = {
        room_code: roomCode,
        status: "waiting",
        players: [player],
        used_mission_ids: [],
        unlocked_tensipedia_ids: [],
        active_mission: null,
        last_reward: null,
        mission_count: 0,
        pool_reset_count: 0,
        created_at: now,
        updated_at: now,
      };

      const { data, error } = await supabase
        .from("rooms")
        .insert(newRoom)
        .select("*")
        .single();

      if (!error && data) {
        return {
          room: toRoomState(data as Record<string, unknown>),
          player,
        };
      }

      // 23505 = unique_violation (room_code collision), retry with another code
      if (error?.code !== "23505") {
        throw new Error(`Gagal membuat room: ${error?.message ?? "Database error"}`);
      }
    }

    throw new Error("Gagal membuat kode room unik. Coba lagi.");
  }

  cleanupExpiredMemoryRooms();
  const store = getMemoryStore();
  let roomCode = randomRoomCode();
  for (let i = 0; i < 20 && store.rooms.has(roomCode); i++) {
    roomCode = randomRoomCode();
  }

  const room: RoomState = {
    room_code: roomCode,
    status: "waiting",
    players: [player],
    used_mission_ids: [],
    unlocked_tensipedia_ids: [],
    active_mission: null,
    last_reward: null,
    mission_count: 0,
    pool_reset_count: 0,
    created_at: now,
    updated_at: now,
  };

  store.rooms.set(roomCode, room);
  emitMemoryUpdate(room);
  return { room, player };
}

export async function joinRoom(
  code: string,
  nickname: string
): Promise<{ room: RoomState; player: Player }> {
  const normalized = normalizeCode(code);
  const cleanName = nickname.trim().slice(0, 24);
  if (!cleanName) {
    throw new Error("Nama panggilan tidak boleh kosong.");
  }

  const supabase = getSupabaseServerClient();

  if (supabase) {
    // Optimistic concurrency retry so 4-5 students joining simultaneously never overwrite each other
    for (let attempt = 0; attempt < 8; attempt++) {
      const { data: currentRow, error: readErr } = await supabase
        .from("rooms")
        .select("*")
        .eq("room_code", normalized)
        .maybeSingle();

      if (readErr) {
        throw new Error(`Gagal mengecek room: ${readErr.message}`);
      }
      if (!currentRow) {
        throw new Error(
          "Kode room tidak ditemukan. Periksa kembali kode dari host."
        );
      }

      const room = toRoomState(currentRow as Record<string, unknown>);
      if (room.players.length >= MAX_PLAYERS) {
        throw new Error("Room sudah penuh (maksimal 6 pemain per papan).");
      }

      const usedColors = new Set(room.players.map((p) => p.pawn_color));
      const nextColor =
        PAWN_COLORS.find((color) => !usedColors.has(color)) ?? PAWN_COLORS[0];

      const existingSameName = room.players.filter(
        (p) => p.nickname.toLowerCase() === cleanName.toLowerCase()
      ).length;
      const finalName =
        existingSameName > 0
          ? `${cleanName} (${existingSameName + 1})`
          : cleanName;

      const now = new Date().toISOString();
      const player: Player = {
        player_id: generateId("plr"),
        nickname: finalName,
        is_host: false,
        pawn_color: nextColor,
        joined_at: now,
      };

      const nextPlayers = [...room.players, player];

      const { data: updatedRow, error: updateErr } = await supabase
        .from("rooms")
        .update({
          players: nextPlayers,
          updated_at: now,
        })
        .eq("room_code", normalized)
        .eq("updated_at", room.updated_at)
        .select("*")
        .maybeSingle();

      if (updateErr) {
        throw new Error(`Gagal bergabung ke room: ${updateErr.message}`);
      }

      if (updatedRow) {
        return {
          room: toRoomState(updatedRow as Record<string, unknown>),
          player,
        };
      }

      // Another player joined at the exact same moment; short jitter and retry
      await delay(30 + Math.floor(Math.random() * 65));
    }

    throw new Error("Room sedang sibuk. Coba ketuk Gabung sekali lagi.");
  }

  cleanupExpiredMemoryRooms();
  const store = getMemoryStore();
  const room = store.rooms.get(normalized);

  if (!room) {
    throw new Error("Kode room tidak ditemukan. Periksa kembali kode dari host.");
  }
  if (room.players.length >= MAX_PLAYERS) {
    throw new Error("Room sudah penuh (maksimal 6 pemain per papan).");
  }

  const usedColors = new Set(room.players.map((p) => p.pawn_color));
  const nextColor =
    PAWN_COLORS.find((color) => !usedColors.has(color)) ?? PAWN_COLORS[0];

  const existingSameName = room.players.filter(
    (p) => p.nickname.toLowerCase() === cleanName.toLowerCase()
  ).length;
  const finalName =
    existingSameName > 0 ? `${cleanName} (${existingSameName + 1})` : cleanName;

  const now = new Date().toISOString();
  const player: Player = {
    player_id: generateId("plr"),
    nickname: finalName,
    is_host: false,
    pawn_color: nextColor,
    joined_at: now,
  };

  const updatedRoom: RoomState = {
    ...room,
    players: [...room.players, player],
    updated_at: now,
  };

  store.rooms.set(normalized, updatedRoom);
  emitMemoryUpdate(updatedRoom);
  return { room: updatedRoom, player };
}

export async function startRoom(code: string): Promise<RoomState> {
  const normalized = normalizeCode(code);
  const supabase = getSupabaseServerClient();

  if (supabase) {
    const now = new Date().toISOString();
    const { data, error } = await supabase
      .from("rooms")
      .update({ status: "playing", updated_at: now })
      .eq("room_code", normalized)
      .select("*")
      .maybeSingle();

    if (error) throw new Error(`Gagal memulai room: ${error.message}`);
    if (!data) throw new Error("Room tidak ditemukan.");
    return toRoomState(data as Record<string, unknown>);
  }

  const store = getMemoryStore();
  const room = store.rooms.get(normalized);
  if (!room) throw new Error("Room tidak ditemukan.");

  const updatedRoom: RoomState = {
    ...room,
    status: "playing",
    updated_at: new Date().toISOString(),
  };

  store.rooms.set(normalized, updatedRoom);
  emitMemoryUpdate(updatedRoom);
  return updatedRoom;
}

export async function drawMission(
  code: string,
  playerId: string
): Promise<RoomState> {
  const normalized = normalizeCode(code);
  const supabase = getSupabaseServerClient();

  if (supabase) {
    for (let attempt = 0; attempt < 5; attempt++) {
      const { data: currentRow, error: readErr } = await supabase
        .from("rooms")
        .select("*")
        .eq("room_code", normalized)
        .maybeSingle();

      if (readErr) throw new Error(`Gagal memuat room: ${readErr.message}`);
      if (!currentRow) throw new Error("Room tidak ditemukan.");

      const room = toRoomState(currentRow as Record<string, unknown>);
      if (room.active_mission) {
        throw new Error(
          `Misi dari ${room.active_mission.player_nickname} masih berlangsung. Selesaikan dulu sebelum mengocok misi baru.`
        );
      }

      const player = room.players.find((p) => p.player_id === playerId);
      const playerNickname = player?.nickname ?? "Pemain";

      let usedIds = [...room.used_mission_ids];
      let poolResetCount = room.pool_reset_count;

      let available = MISSIONS.filter((m) => !usedIds.includes(m.id));
      if (available.length === 0) {
        usedIds = [];
        poolResetCount += 1;
        available = [...MISSIONS];
      }

      const selected = available[Math.floor(Math.random() * available.length)];
      const now = new Date().toISOString();

      const { data: updatedRow, error: updateErr } = await supabase
        .from("rooms")
        .update({
          status: "playing",
          used_mission_ids: [...usedIds, selected.id],
          pool_reset_count: poolResetCount,
          active_mission: {
            mission: selected,
            player_id: playerId,
            player_nickname: playerNickname,
            drawn_at: now,
          },
          updated_at: now,
        })
        .eq("room_code", normalized)
        .eq("updated_at", room.updated_at)
        .select("*")
        .maybeSingle();

      if (updateErr) throw new Error(`Gagal mengocok misi: ${updateErr.message}`);
      if (updatedRow) {
        return toRoomState(updatedRow as Record<string, unknown>);
      }

      await delay(30 + Math.floor(Math.random() * 50));
    }

    throw new Error("Ada pemain lain yang baru saja mengocok misi.");
  }

  const store = getMemoryStore();
  const room = store.rooms.get(normalized);
  if (!room) throw new Error("Room tidak ditemukan.");

  if (room.active_mission) {
    throw new Error(
      `Misi dari ${room.active_mission.player_nickname} masih berlangsung. Selesaikan dulu sebelum mengocok misi baru.`
    );
  }

  const player = room.players.find((p) => p.player_id === playerId);
  const playerNickname = player?.nickname ?? "Pemain";

  let usedIds = [...room.used_mission_ids];
  let poolResetCount = room.pool_reset_count;

  let available = MISSIONS.filter((m) => !usedIds.includes(m.id));
  if (available.length === 0) {
    usedIds = [];
    poolResetCount += 1;
    available = [...MISSIONS];
  }

  const selected = available[Math.floor(Math.random() * available.length)];
  const now = new Date().toISOString();

  const updatedRoom: RoomState = {
    ...room,
    status: "playing",
    used_mission_ids: [...usedIds, selected.id],
    pool_reset_count: poolResetCount,
    active_mission: {
      mission: selected,
      player_id: playerId,
      player_nickname: playerNickname,
      drawn_at: now,
    },
    updated_at: now,
  };

  store.rooms.set(normalized, updatedRoom);
  emitMemoryUpdate(updatedRoom);
  return updatedRoom;
}

export async function resolveMission(
  code: string,
  outcome: "berhasil" | "gagal"
): Promise<RoomState> {
  const normalized = normalizeCode(code);
  const supabase = getSupabaseServerClient();

  if (supabase) {
    for (let attempt = 0; attempt < 5; attempt++) {
      const { data: currentRow, error: readErr } = await supabase
        .from("rooms")
        .select("*")
        .eq("room_code", normalized)
        .maybeSingle();

      if (readErr) throw new Error(`Gagal memuat room: ${readErr.message}`);
      if (!currentRow) throw new Error("Room tidak ditemukan.");

      const room = toRoomState(currentRow as Record<string, unknown>);
      if (!room.active_mission) {
        throw new Error("Tidak ada misi aktif yang perlu dikonfirmasi.");
      }

      const active = room.active_mission;
      const tensipedia = TENSIPEDIA_BY_ID[active.mission.tensipedia_id];
      const now = new Date().toISOString();

      const unlocked = room.unlocked_tensipedia_ids.includes(tensipedia.id)
        ? room.unlocked_tensipedia_ids
        : [tensipedia.id, ...room.unlocked_tensipedia_ids];

      const { data: updatedRow, error: updateErr } = await supabase
        .from("rooms")
        .update({
          active_mission: null,
          unlocked_tensipedia_ids: unlocked,
          mission_count: room.mission_count + 1,
          last_reward: {
            event_id: generateId("rwd"),
            mission_id: active.mission.id,
            mission_title: active.mission.title,
            player_nickname: active.player_nickname,
            outcome,
            consequence_text:
              outcome === "berhasil"
                ? active.mission.reward_action
                : active.mission.penalty_action,
            tensipedia,
            resolved_at: now,
          },
          updated_at: now,
        })
        .eq("room_code", normalized)
        .eq("updated_at", room.updated_at)
        .select("*")
        .maybeSingle();

      if (updateErr) {
        throw new Error(`Gagal konfirmasi misi: ${updateErr.message}`);
      }
      if (updatedRow) {
        return toRoomState(updatedRow as Record<string, unknown>);
      }

      await delay(30 + Math.floor(Math.random() * 50));
    }

    throw new Error("Misi sudah dikonfirmasi pemain lain.");
  }

  const store = getMemoryStore();
  const room = store.rooms.get(normalized);
  if (!room) throw new Error("Room tidak ditemukan.");

  if (!room.active_mission) {
    throw new Error("Tidak ada misi aktif yang perlu dikonfirmasi.");
  }

  const active = room.active_mission;
  const tensipedia = TENSIPEDIA_BY_ID[active.mission.tensipedia_id];
  const now = new Date().toISOString();

  const unlocked = room.unlocked_tensipedia_ids.includes(tensipedia.id)
    ? room.unlocked_tensipedia_ids
    : [tensipedia.id, ...room.unlocked_tensipedia_ids];

  const updatedRoom: RoomState = {
    ...room,
    active_mission: null,
    unlocked_tensipedia_ids: unlocked,
    mission_count: room.mission_count + 1,
    last_reward: {
      event_id: generateId("rwd"),
      mission_id: active.mission.id,
      mission_title: active.mission.title,
      player_nickname: active.player_nickname,
      outcome,
      consequence_text:
        outcome === "berhasil"
          ? active.mission.reward_action
          : active.mission.penalty_action,
      tensipedia,
      resolved_at: now,
    },
    updated_at: now,
  };

  store.rooms.set(normalized, updatedRoom);
  emitMemoryUpdate(updatedRoom);
  return updatedRoom;
}

export async function leaveRoom(
  code: string,
  playerId: string
): Promise<RoomState | null> {
  const normalized = normalizeCode(code);
  const supabase = getSupabaseServerClient();

  if (supabase) {
    const { data: currentRow } = await supabase
      .from("rooms")
      .select("*")
      .eq("room_code", normalized)
      .maybeSingle();

    if (!currentRow) return null;
    const room = toRoomState(currentRow as Record<string, unknown>);
    const remaining = room.players.filter((p) => p.player_id !== playerId);

    if (remaining.length === 0) {
      await supabase.from("rooms").delete().eq("room_code", normalized);
      return null;
    }

    const hasHost = remaining.some((p) => p.is_host);
    const normalizedPlayers = hasHost
      ? remaining
      : remaining.map((p, idx) => (idx === 0 ? { ...p, is_host: true } : p));

    const { data: updatedRow } = await supabase
      .from("rooms")
      .update({
        players: normalizedPlayers,
        updated_at: new Date().toISOString(),
      })
      .eq("room_code", normalized)
      .select("*")
      .maybeSingle();

    return updatedRow ? toRoomState(updatedRow as Record<string, unknown>) : null;
  }

  const store = getMemoryStore();
  const room = store.rooms.get(normalized);
  if (!room) return null;

  const remaining = room.players.filter((p) => p.player_id !== playerId);
  if (remaining.length === 0) {
    store.rooms.delete(normalized);
    return null;
  }

  const hasHost = remaining.some((p) => p.is_host);
  const normalizedPlayers = hasHost
    ? remaining
    : remaining.map((p, idx) => (idx === 0 ? { ...p, is_host: true } : p));

  const updatedRoom: RoomState = {
    ...room,
    players: normalizedPlayers,
    updated_at: new Date().toISOString(),
  };

  store.rooms.set(normalized, updatedRoom);
  emitMemoryUpdate(updatedRoom);
  return updatedRoom;
}
