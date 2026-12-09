import { MISSIONS } from "@/data/missions";
import { TENSIPEDIA_BY_ID } from "@/data/tensipedia";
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

function getStore(): StoreGlobal {
  if (!globalForStore.__goTensionStore) {
    globalForStore.__goTensionStore = {
      rooms: new Map<string, RoomState>(),
      listeners: new Map<string, Set<RoomListener>>(),
    };
  }
  return globalForStore.__goTensionStore;
}

function cleanupExpiredRooms() {
  const store = getStore();
  const now = Date.now();
  for (const [code, room] of store.rooms.entries()) {
    const updatedAt = Date.parse(room.updated_at);
    if (!Number.isNaN(updatedAt) && now - updatedAt > ROOM_TTL_MS) {
      store.rooms.delete(code);
      store.listeners.delete(code);
    }
  }
}

function generateRoomCode(): string {
  const store = getStore();
  for (let attempt = 0; attempt < 25; attempt++) {
    let code = "";
    for (let i = 0; i < 5; i++) {
      code += CODE_ALPHABET[Math.floor(Math.random() * CODE_ALPHABET.length)];
    }
    if (!store.rooms.has(code)) {
      return code;
    }
  }
  return `GT${Math.floor(100 + Math.random() * 900)}`;
}

function generateId(prefix: string): string {
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
}

function normalizeCode(code: string): string {
  return code.trim().toUpperCase();
}

function emitRoomUpdate(room: RoomState) {
  const store = getStore();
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
  const store = getStore();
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

export function getRoom(code: string): RoomState | null {
  cleanupExpiredRooms();
  const store = getStore();
  return store.rooms.get(normalizeCode(code)) ?? null;
}

export function createRoom(nickname: string): { room: RoomState; player: Player } {
  cleanupExpiredRooms();
  const cleanName = nickname.trim().slice(0, 24);
  if (!cleanName) {
    throw new Error("Nama panggilan tidak boleh kosong.");
  }

  const now = new Date().toISOString();
  const roomCode = generateRoomCode();
  const player: Player = {
    player_id: generateId("plr"),
    nickname: cleanName,
    is_host: true,
    pawn_color: PAWN_COLORS[0],
    joined_at: now,
  };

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

  const store = getStore();
  store.rooms.set(roomCode, room);
  emitRoomUpdate(room);

  return { room, player };
}

export function joinRoom(
  code: string,
  nickname: string
): { room: RoomState; player: Player } {
  cleanupExpiredRooms();
  const normalized = normalizeCode(code);
  const store = getStore();
  const room = store.rooms.get(normalized);

  if (!room) {
    throw new Error("Kode room tidak ditemukan. Periksa kembali kode dari host.");
  }

  if (room.players.length >= MAX_PLAYERS) {
    throw new Error("Room sudah penuh (maksimal 6 pemain per papan).");
  }

  const cleanName = nickname.trim().slice(0, 24);
  if (!cleanName) {
    throw new Error("Nama panggilan tidak boleh kosong.");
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
  emitRoomUpdate(updatedRoom);

  return { room: updatedRoom, player };
}

export function startRoom(code: string): RoomState {
  const normalized = normalizeCode(code);
  const store = getStore();
  const room = store.rooms.get(normalized);
  if (!room) {
    throw new Error("Room tidak ditemukan.");
  }

  const updatedRoom: RoomState = {
    ...room,
    status: "playing",
    updated_at: new Date().toISOString(),
  };

  store.rooms.set(normalized, updatedRoom);
  emitRoomUpdate(updatedRoom);
  return updatedRoom;
}

export function drawMission(code: string, playerId: string): RoomState {
  const normalized = normalizeCode(code);
  const store = getStore();
  const room = store.rooms.get(normalized);
  if (!room) {
    throw new Error("Room tidak ditemukan.");
  }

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
  emitRoomUpdate(updatedRoom);
  return updatedRoom;
}

export function resolveMission(
  code: string,
  outcome: "berhasil" | "gagal"
): RoomState {
  const normalized = normalizeCode(code);
  const store = getStore();
  const room = store.rooms.get(normalized);
  if (!room) {
    throw new Error("Room tidak ditemukan.");
  }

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
  emitRoomUpdate(updatedRoom);
  return updatedRoom;
}

export function leaveRoom(code: string, playerId: string): RoomState | null {
  const normalized = normalizeCode(code);
  const store = getStore();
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
  emitRoomUpdate(updatedRoom);
  return updatedRoom;
}
