"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  BookOpenCheck,
  Check,
  CheckCircle2,
  Copy,
  Dice5,
  Eye,
  EyeOff,
  Link2,
  LogOut,
  Play,
  Sparkles,
  Users,
  X,
  XCircle,
} from "lucide-react";
import { MISSIONS } from "@/data/missions";
import { TENSIPEDIA_BY_ID, TENSIPEDIA_CARDS } from "@/data/tensipedia";
import { getSupabaseBrowserClient } from "@/lib/supabase";
import type {
  LastRewardBroadcast,
  MissionCategory,
  Player,
  RoomState,
  TensiPediaCard,
} from "@/types/game";

const PAWN_DOT_CLASS: Record<Player["pawn_color"], string> = {
  merah: "bg-red-500",
  biru: "bg-blue-500",
  hijau: "bg-emerald-500",
  kuning: "bg-amber-400",
  ungu: "bg-violet-500",
  oranye: "bg-orange-500",
};

const CATEGORY_LABEL: Record<MissionCategory, string> = {
  mandiri: "Misi Mandiri",
  kerjasama: "Misi Kerja Sama",
  tantangan: "Misi Tantangan",
};

const CATEGORY_COLOR: Record<MissionCategory, string> = {
  mandiri: "text-coral",
  kerjasama: "text-amber-warn",
  tantangan: "text-sun-ink",
};

export function RoomClient({ roomCode }: { roomCode: string }) {
  const router = useRouter();
  const normalizedCode = roomCode.trim().toUpperCase();

  const [room, setRoom] = useState<RoomState | null>(null);
  const [notFound, setNotFound] = useState(false);
  const [connected, setConnected] = useState(false);
  const [player, setPlayer] = useState<Player | null>(null);
  const [joinName, setJoinName] = useState("");
  const [actionError, setActionError] = useState<string | null>(null);
  const [busyAction, setBusyAction] = useState<string | null>(null);

  const [activeTab, setActiveTab] = useState<"play" | "collection">("play");
  const [showValidation, setShowValidation] = useState(false);
  const [copiedType, setCopiedType] = useState<"code" | "link" | null>(null);

  const [rewardModal, setRewardModal] = useState<LastRewardBroadcast | null>(
    null
  );
  const [selectedCard, setSelectedCard] = useState<TensiPediaCard | null>(null);

  const lastSeenRewardIdRef = useRef<string | null>(null);
  const initializedRef = useRef(false);

  // Restore player identity from sessionStorage
  useEffect(() => {
    try {
      const saved = sessionStorage.getItem(`gotension_player_${normalizedCode}`);
      if (saved) {
        setPlayer(JSON.parse(saved) as Player);
      }
    } catch {
      // Ignore storage errors
    }
  }, [normalizedCode]);

  // Real-time sync: Supabase Realtime in production (zero Vercel SSE timeout), SSE fallback locally
  useEffect(() => {
    let closed = false;

    const handleRoomUpdate = (incoming: RoomState) => {
      if (closed) return;
      setRoom(incoming);
      setNotFound(false);
      setConnected(true);

      // Show room-wide Tensi-Pedia broadcast pop-up automatically when a new reward arrives
      if (incoming.last_reward) {
        if (!initializedRef.current) {
          lastSeenRewardIdRef.current = incoming.last_reward.event_id;
        } else if (
          incoming.last_reward.event_id !== lastSeenRewardIdRef.current
        ) {
          lastSeenRewardIdRef.current = incoming.last_reward.event_id;
          setRewardModal(incoming.last_reward);
          setShowValidation(false);
        }
      }
      initializedRef.current = true;
    };

    const supabase = getSupabaseBrowserClient();

    if (supabase) {
      const fetchCurrentRoom = async () => {
        try {
          const res = await fetch(
            `/api/rooms/${encodeURIComponent(normalizedCode)}`,
            { cache: "no-store" }
          );
          if (closed) return;
          if (res.status === 404) {
            setNotFound(true);
            setConnected(false);
            return;
          }
          if (res.ok) {
            const data = (await res.json()) as { room?: RoomState };
            if (data.room) handleRoomUpdate(data.room);
          }
        } catch {
          if (!closed) setConnected(false);
        }
      };

      void fetchCurrentRoom();

      const channel = supabase
        .channel(`room:${normalizedCode}`)
        .on(
          "postgres_changes",
          {
            event: "*",
            schema: "public",
            table: "rooms",
            filter: `room_code=eq.${normalizedCode}`,
          },
          (payload) => {
            if (closed) return;
            if (payload.eventType === "DELETE") {
              setNotFound(true);
              setConnected(false);
              return;
            }
            if (payload.new && typeof payload.new === "object") {
              handleRoomUpdate(payload.new as RoomState);
            }
          }
        )
        .subscribe((status) => {
          if (closed) return;
          if (status === "SUBSCRIBED") {
            setConnected(true);
          } else if (status === "CHANNEL_ERROR" || status === "TIMED_OUT") {
            setConnected(false);
          }
        });

      const onVisibility = () => {
        if (document.visibilityState === "visible") {
          void fetchCurrentRoom();
        }
      };
      document.addEventListener("visibilitychange", onVisibility);

      return () => {
        closed = true;
        document.removeEventListener("visibilitychange", onVisibility);
        void supabase.removeChannel(channel);
      };
    }

    // Local development fallback via SSE when Supabase env vars are not set
    const source = new EventSource(
      `/api/rooms/${encodeURIComponent(normalizedCode)}/stream`
    );

    source.addEventListener("room", (event) => {
      try {
        const parsed = JSON.parse((event as MessageEvent).data) as RoomState;
        handleRoomUpdate(parsed);
      } catch {
        // Ignore malformed event
      }
    });

    source.addEventListener("not_found", () => {
      if (!closed) {
        setNotFound(true);
        setConnected(false);
      }
    });

    source.onerror = () => {
      if (!closed) {
        setConnected(false);
      }
    };

    return () => {
      closed = true;
      source.close();
    };
  }, [normalizedCode]);

  // Reset validation reveal when mission changes
  useEffect(() => {
    setShowValidation(false);
  }, [room?.active_mission?.mission.id]);

  async function postRoomAction(
    action: "join" | "start" | "draw" | "resolve" | "leave",
    extra?: Record<string, unknown>
  ) {
    setActionError(null);
    setBusyAction(action);
    try {
      const res = await fetch(
        `/api/rooms/${encodeURIComponent(normalizedCode)}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action, ...extra }),
        }
      );
      const data = (await res.json()) as {
        room?: RoomState | null;
        player?: Player;
        error?: string;
      };
      if (!res.ok) {
        setActionError(data.error ?? "Gagal memproses aksi.");
        setBusyAction(null);
        return null;
      }
      if (data.room) {
        setRoom(data.room);
      }
      setBusyAction(null);
      return data;
    } catch {
      setActionError("Koneksi terputus. Coba ulangi lagi.");
      setBusyAction(null);
      return null;
    }
  }

  async function handleInlineJoin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!joinName.trim()) {
      setActionError("Masukkan nama panggilanmu dulu.");
      return;
    }
    const result = await postRoomAction("join", { nickname: joinName.trim() });
    if (result?.player) {
      setPlayer(result.player);
      sessionStorage.setItem(
        `gotension_player_${normalizedCode}`,
        JSON.stringify(result.player)
      );
    }
  }

  async function handleCopy(type: "code" | "link") {
    try {
      const text =
        type === "code"
          ? normalizedCode
          : `${window.location.origin}/main?join=${normalizedCode}`;
      await navigator.clipboard.writeText(text);
      setCopiedType(type);
      setTimeout(() => setCopiedType(null), 1800);
    } catch {
      // Fallback ignored
    }
  }

  async function handleLeave() {
    if (player) {
      await postRoomAction("leave", { player_id: player.player_id });
      sessionStorage.removeItem(`gotension_player_${normalizedCode}`);
    }
    router.push("/main");
  }

  if (notFound) {
    return (
      <div className="mx-auto max-w-lg px-4 py-12 text-center">
        <h1 className="font-display text-2xl font-extrabold text-ink">
          Room {normalizedCode} tidak ditemukan
        </h1>
        <p className="mt-2 text-base text-muted">
          Kode room mungkin salah ketik atau sesi permainan sudah berakhir.
        </p>
        <Link
          href="/main"
          className="mt-6 inline-flex min-h-[48px] items-center justify-center rounded-2xl bg-coral px-6 py-3 text-base font-bold text-white transition-colors duration-150 hover:bg-coral-hover"
        >
          Kembali ke Lobi Room
        </Link>
      </div>
    );
  }

  if (!room) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-12 text-center text-base text-muted">
        Menghubungkan ke Room {normalizedCode}...
      </div>
    );
  }

  const isPlayerInRoom = Boolean(
    player && room.players.some((p) => p.player_id === player.player_id)
  );
  const currentPlayer = isPlayerInRoom
    ? room.players.find((p) => p.player_id === player?.player_id) ?? null
    : null;

  // If visitor opened room URL directly, let them join first
  if (!isPlayerInRoom) {
    return (
      <div className="mx-auto max-w-md px-4 py-10">
        <h1 className="font-display text-2xl font-extrabold text-ink">
          Gabung ke Room <span className="tabular-nums">{room.room_code}</span>
        </h1>
        <p className="mt-2 text-base text-muted">
          Saat ini ada {room.players.length} dari 6 pemain di dalam room ini.
          Masukkan nama panggilanmu untuk ikut bermain.
        </p>

        <form
          onSubmit={handleInlineJoin}
          className="mt-6 rounded-3xl border border-line bg-surface p-6"
        >
          <label
            htmlFor="inline-nickname"
            className="block text-sm font-bold text-ink"
          >
            Nama panggilan
          </label>
          <input
            id="inline-nickname"
            type="text"
            maxLength={24}
            placeholder="Contoh: Bima"
            value={joinName}
            onChange={(e) => setJoinName(e.target.value)}
            className="mt-2 w-full min-h-[50px] rounded-2xl border border-line bg-canvas px-4 text-base text-ink focus:border-ink focus:outline-none"
          />

          {actionError && (
            <p className="mt-3 text-sm font-medium text-coral">{actionError}</p>
          )}

          <button
            type="submit"
            disabled={busyAction === "join"}
            className="mt-5 flex w-full min-h-[52px] items-center justify-center rounded-2xl bg-coral px-5 py-3 text-base font-bold text-white transition-colors duration-150 hover:bg-coral-hover disabled:opacity-60"
          >
            {busyAction === "join" ? "Bergabung..." : "Masuk ke Room"}
          </button>
        </form>
      </div>
    );
  }

  const remainingMissions = MISSIONS.length - room.used_mission_ids.length;
  const unlockedCards = room.unlocked_tensipedia_ids
    .map((id) => TENSIPEDIA_BY_ID[id])
    .filter((c): c is TensiPediaCard => Boolean(c));

  return (
    <div className="mx-auto max-w-3xl px-4 pt-5 pb-8 sm:px-6">
      {/* Room Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-line bg-surface px-4 py-3.5 sm:px-5">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="font-display text-xl font-extrabold text-ink tabular-nums sm:text-2xl">
              Room {room.room_code}
            </h1>
            <span
              className={`text-sm font-semibold ${
                connected ? "text-emerald-dash" : "text-amber-warn"
              }`}
            >
              {connected ? "Tersambung" : "Menyambung ulang..."}
            </span>
          </div>
          <p className="mt-0.5 text-sm text-muted">
            Kamu masuk sebagai{" "}
            <span className="font-semibold text-ink">
              {currentPlayer?.nickname}
            </span>
            {currentPlayer?.is_host ? " (Host)" : ""}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => handleCopy("code")}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-line bg-canvas px-3 text-sm font-semibold text-ink transition-colors duration-150 hover:bg-subtle"
          >
            {copiedType === "code" ? (
              <Check className="h-4 w-4 text-emerald-dash" />
            ) : (
              <Copy className="h-4 w-4 text-muted" />
            )}
            <span>{copiedType === "code" ? "Disalin" : "Salin Kode"}</span>
          </button>
          <button
            type="button"
            onClick={() => handleCopy("link")}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-line bg-canvas px-3 text-sm font-semibold text-ink transition-colors duration-150 hover:bg-subtle"
          >
            {copiedType === "link" ? (
              <Check className="h-4 w-4 text-emerald-dash" />
            ) : (
              <Link2 className="h-4 w-4 text-muted" />
            )}
            <span className="hidden sm:inline">
              {copiedType === "link" ? "Tautan Disalin" : "Salin Tautan"}
            </span>
          </button>
          <button
            type="button"
            onClick={handleLeave}
            title="Keluar dari room"
            className="inline-flex min-h-[40px] items-center justify-center rounded-xl border border-line bg-canvas px-2.5 text-muted transition-colors duration-150 hover:border-coral/40 hover:text-coral"
          >
            <LogOut className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Tab Switcher: Gameplay vs Tensi-Pedia Collection */}
      <div
        role="tablist"
        aria-label="Tampilan room"
        className="mt-4 grid grid-cols-2 rounded-2xl bg-subtle p-1.5"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "play"}
          onClick={() => setActiveTab("play")}
          className={`flex min-h-[44px] items-center justify-center gap-2 rounded-xl text-sm font-bold transition-colors duration-150 ${
            activeTab === "play"
              ? "bg-surface text-ink shadow-xs"
              : "text-muted hover:text-ink"
          }`}
        >
          <Dice5 className="h-4 w-4" />
          <span>Papan & Misi</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "collection"}
          onClick={() => setActiveTab("collection")}
          className={`flex min-h-[44px] items-center justify-center gap-2 rounded-xl text-sm font-bold transition-colors duration-150 ${
            activeTab === "collection"
              ? "bg-surface text-ink shadow-xs"
              : "text-muted hover:text-ink"
          }`}
        >
          <BookOpenCheck className="h-4 w-4" />
          <span className="tabular-nums">
            Tensi-Pedia ({unlockedCards.length}/{TENSIPEDIA_CARDS.length})
          </span>
        </button>
      </div>

      {actionError && (
        <div
          role="alert"
          className="mt-4 rounded-2xl border border-coral/30 bg-coral/8 px-4 py-3 text-sm font-medium text-coral"
        >
          {actionError}
        </div>
      )}

      {activeTab === "play" ? (
        <div className="mt-5 space-y-5">
          {/* Panel Status Pemain */}
          <section className="rounded-3xl border border-line bg-surface p-5">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-base font-bold text-ink">
                Pemain di Room ({room.players.length}/6)
              </h2>
              <span className="text-sm text-muted tabular-nums">
                {room.mission_count} misi selesai
              </span>
            </div>

            <ul className="mt-3.5 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
              {room.players.map((p) => (
                <li
                  key={p.player_id}
                  className="flex items-center gap-2.5 rounded-xl bg-canvas px-3 py-2.5"
                >
                  <span
                    aria-hidden="true"
                    className={`h-3 w-3 shrink-0 rounded-full ${PAWN_DOT_CLASS[p.pawn_color]}`}
                  />
                  <span className="truncate text-sm font-semibold text-ink">
                    {p.nickname}
                  </span>
                  {p.is_host && (
                    <span className="ml-auto text-xs font-semibold text-muted">
                      Host
                    </span>
                  )}
                </li>
              ))}
            </ul>

            {room.status === "waiting" && (
              <div className="mt-4 flex flex-col gap-3 border-t border-line pt-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm text-muted">
                  {room.players.length < 2
                    ? "Bagikan Kode Room ke temanmu (2-6 pemain), atau langsung mulai jika ingin mencoba dulu."
                    : "Semua pemain sudah siap. Host dapat memulai sesi permainan."}
                </p>
                {currentPlayer?.is_host && (
                  <button
                    type="button"
                    disabled={busyAction === "start"}
                    onClick={() => postRoomAction("start")}
                    className="inline-flex min-h-[46px] shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl bg-sun px-5 py-2.5 text-sm font-bold text-[#140A08] transition-colors duration-150 hover:bg-[#FDE047]"
                  >
                    <Play className="h-4 w-4" />
                    <span>Mulai Permainan</span>
                  </button>
                )}
              </div>
            )}
          </section>

          {/* Area Misi Aktif atau Tombol Kocok Misi */}
          {room.active_mission ? (
            <section className="rounded-3xl border-2 border-ink bg-surface p-5 sm:p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-line pb-4">
                <div>
                  <p
                    className={`text-sm font-bold ${
                      CATEGORY_COLOR[room.active_mission.mission.category]
                    }`}
                  >
                    {CATEGORY_LABEL[room.active_mission.mission.category]} •{" "}
                    <span className="tabular-nums">
                      {room.active_mission.mission.id}
                    </span>
                  </p>
                  <h2 className="mt-1 font-display text-xl font-extrabold text-ink sm:text-2xl">
                    {room.active_mission.mission.title}
                  </h2>
                </div>
                <p className="text-sm font-semibold text-muted">
                  Giliran:{" "}
                  <span className="text-ink">
                    {room.active_mission.player_nickname}
                  </span>
                </p>
              </div>

              <p className="mt-4 text-base leading-relaxed text-ink">
                {room.active_mission.mission.prompt}
              </p>

              {/* Toggle Kunci Jawaban / Panduan Validasi */}
              <div className="mt-5">
                <button
                  type="button"
                  onClick={() => setShowValidation((prev) => !prev)}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-subtle px-4 py-2 text-sm font-bold text-ink transition-colors duration-150 hover:bg-line/70"
                >
                  {showValidation ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                  <span>
                    {showValidation
                      ? "Sembunyikan Panduan Validasi"
                      : "Lihat Kunci Jawaban / Panduan Validasi"}
                  </span>
                </button>

                {showValidation && (
                  <div className="mt-3 rounded-2xl bg-subtle p-4 text-sm leading-relaxed text-ink">
                    {room.active_mission.mission.validation_note}
                  </div>
                )}
              </div>

              {/* Konsekuensi Papan */}
              <div className="mt-5 grid gap-3 border-t border-line pt-4 sm:grid-cols-2">
                <div className="rounded-2xl bg-emerald-dash/8 p-3.5">
                  <p className="text-sm font-bold text-emerald-dash">
                    Jika Berhasil
                  </p>
                  <p className="mt-1 text-sm font-medium text-ink">
                    {room.active_mission.mission.reward_action}
                  </p>
                </div>
                <div className="rounded-2xl bg-coral/8 p-3.5">
                  <p className="text-sm font-bold text-coral">Jika Gagal</p>
                  <p className="mt-1 text-sm font-medium text-ink">
                    {room.active_mission.mission.penalty_action}
                  </p>
                </div>
              </div>

              {/* Tombol Konfirmasi Berhasil / Gagal */}
              <div className="mt-6 grid grid-cols-2 gap-3">
                <button
                  type="button"
                  disabled={busyAction === "resolve"}
                  onClick={() =>
                    postRoomAction("resolve", { outcome: "berhasil" })
                  }
                  className="flex min-h-[54px] items-center justify-center gap-2 rounded-2xl bg-emerald-dash px-4 py-3 text-base font-bold text-white transition-colors duration-150 hover:bg-emerald-dash/90 disabled:opacity-60"
                >
                  <CheckCircle2 className="h-5 w-5" />
                  <span>Misi Berhasil</span>
                </button>
                <button
                  type="button"
                  disabled={busyAction === "resolve"}
                  onClick={() =>
                    postRoomAction("resolve", { outcome: "gagal" })
                  }
                  className="flex min-h-[54px] items-center justify-center gap-2 rounded-2xl bg-coral px-4 py-3 text-base font-bold text-white transition-colors duration-150 hover:bg-coral-hover disabled:opacity-60"
                >
                  <XCircle className="h-5 w-5" />
                  <span>Misi Gagal</span>
                </button>
              </div>
              <p className="mt-3 text-center text-sm text-muted">
                Setelah dikonfirmasi, kartu Tensi-Pedia akan langsung muncul di
                layar semua pemain.
              </p>
            </section>
          ) : (
            <section className="rounded-3xl border border-line bg-surface p-6 text-center">
              <h2 className="font-display text-xl font-extrabold text-ink">
                Pion berhenti di Petak Misi?
              </h2>
              <p className="mx-auto mt-2 max-w-md text-base text-muted">
                Tekan tombol di bawah untuk mengocok kartu misi acak tanpa
                duplikasi beruntun.
              </p>

              <button
                type="button"
                disabled={busyAction === "draw"}
                onClick={() =>
                  postRoomAction("draw", { player_id: currentPlayer?.player_id })
                }
                className="mt-6 inline-flex w-full max-w-sm min-h-[60px] items-center justify-center gap-3 rounded-2xl bg-coral px-6 py-4 text-lg font-extrabold text-white transition-colors duration-150 hover:bg-coral-hover disabled:opacity-60"
              >
                <Dice5 className="h-6 w-6" />
                <span>
                  {busyAction === "draw"
                    ? "Mengocok misi..."
                    : "Kocok / Ambil Misi"}
                </span>
              </button>

              <p className="mt-4 text-sm text-muted tabular-nums">
                Stok misi tersisa sebelum kocok ulang: {remainingMissions} dari{" "}
                {MISSIONS.length} kartu
                {room.pool_reset_count > 0
                  ? ` (Putaran ke-${room.pool_reset_count + 1})`
                  : ""}
              </p>
            </section>
          )}

          {/* Ringkasan Reward Terakhir jika ada */}
          {room.last_reward && !room.active_mission && (
            <section className="rounded-2xl bg-subtle p-5">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display text-base font-bold text-ink">
                  Tensi-Pedia terakhir terbuka
                </h3>
                <button
                  type="button"
                  onClick={() => setRewardModal(room.last_reward)}
                  className="text-sm font-bold text-coral hover:underline"
                >
                  Baca lagi
                </button>
              </div>
              <p className="mt-1 text-base font-semibold text-ink">
                {room.last_reward.tensipedia.headline}
              </p>
              <p className="mt-1 text-sm text-muted">
                Dibuka setelah misi oleh {room.last_reward.player_nickname} (
                {room.last_reward.outcome === "berhasil" ? "Berhasil" : "Gagal"}
                : {room.last_reward.consequence_text}).
              </p>
            </section>
          )}
        </div>
      ) : (
        /* Tab Koleksi Tensi-Pedia */
        <section className="mt-5">
          {unlockedCards.length === 0 ? (
            <div className="rounded-3xl border border-line bg-surface p-8 text-center">
              <Sparkles className="mx-auto h-8 w-8 text-muted" />
              <h2 className="mt-3 font-display text-lg font-bold text-ink">
                Belum ada kartu Tensi-Pedia yang terbuka
              </h2>
              <p className="mx-auto mt-1.5 max-w-sm text-sm text-muted">
                Selesaikan misi pertama di tab Papan & Misi untuk mulai
                mengumpulkan kartu pengetahuan hipertensi bersama temanmu.
              </p>
            </div>
          ) : (
            <div className="grid gap-3.5 sm:grid-cols-2">
              {unlockedCards.map((card) => (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => setSelectedCard(card)}
                  className="flex flex-col items-start rounded-2xl border border-line bg-surface p-5 text-left transition-colors duration-150 hover:border-ink/40"
                >
                  <span className="text-sm font-bold text-emerald-dash tabular-nums">
                    {card.id} • {card.topic}
                  </span>
                  <h3 className="mt-1.5 font-display text-base font-bold text-ink">
                    {card.headline}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-sm text-muted">
                    {card.fact_body}
                  </p>
                </button>
              ))}
            </div>
          )}
        </section>
      )}

      {/* Modal Siaran Massal Reward Tensi-Pedia */}
      {rewardModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="reward-modal-title"
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/75 p-4 sm:items-center"
        >
          <div className="w-full max-w-lg rounded-3xl bg-surface p-6 shadow-xl">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p
                  className={`text-sm font-bold ${
                    rewardModal.outcome === "berhasil"
                      ? "text-emerald-dash"
                      : "text-coral"
                  }`}
                >
                  {rewardModal.outcome === "berhasil"
                    ? `Misi Berhasil (${rewardModal.player_nickname})`
                    : `Misi Gagal (${rewardModal.player_nickname})`}{" "}
                  • {rewardModal.consequence_text}
                </p>
                <p className="mt-1 text-sm font-semibold text-muted">
                  Kartu Tensi-Pedia Terbuka untuk Semua Pemain (
                  {rewardModal.tensipedia.topic})
                </p>
              </div>
              <button
                type="button"
                aria-label="Tutup"
                onClick={() => setRewardModal(null)}
                className="rounded-xl p-2 text-muted hover:bg-subtle hover:text-ink"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <h2
              id="reward-modal-title"
              className="mt-3 font-display text-xl font-extrabold text-ink sm:text-2xl"
            >
              {rewardModal.tensipedia.headline}
            </h2>

            <p className="mt-3 text-base leading-relaxed text-ink">
              {rewardModal.tensipedia.fact_body}
            </p>

            <div className="mt-4 rounded-2xl bg-subtle p-4">
              <p className="text-sm font-bold text-emerald-dash">
                Aksi nyata hari ini
              </p>
              <p className="mt-1 text-sm font-medium leading-relaxed text-ink">
                {rewardModal.tensipedia.micro_action}
              </p>
            </div>

            <p className="mt-3 text-xs text-muted">
              Sumber: {rewardModal.tensipedia.reference}
            </p>

            <button
              type="button"
              onClick={() => setRewardModal(null)}
              className="mt-5 flex w-full min-h-[50px] cursor-pointer items-center justify-center rounded-2xl bg-coral px-5 py-3 text-base font-bold text-white transition-colors duration-150 hover:bg-coral-hover"
            >
              Simpan ke Koleksi & Lanjut Main
            </button>
          </div>
        </div>
      )}

      {/* Modal Detail Kartu dari Tab Koleksi */}
      {selectedCard && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="collection-card-title"
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/75 p-4 sm:items-center"
        >
          <div className="w-full max-w-lg rounded-3xl bg-surface p-6 shadow-xl">
            <div className="flex items-start justify-between gap-3">
              <p className="text-sm font-bold text-emerald-dash tabular-nums">
                {selectedCard.id} • {selectedCard.topic}
              </p>
              <button
                type="button"
                aria-label="Tutup"
                onClick={() => setSelectedCard(null)}
                className="rounded-xl p-2 text-muted hover:bg-subtle hover:text-ink"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <h2
              id="collection-card-title"
              className="mt-2 font-display text-xl font-extrabold text-ink"
            >
              {selectedCard.headline}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-ink">
              {selectedCard.fact_body}
            </p>
            <div className="mt-4 rounded-2xl bg-subtle p-4">
              <p className="text-sm font-bold text-emerald-dash">
                Aksi nyata hari ini
              </p>
              <p className="mt-1 text-sm font-medium text-ink">
                {selectedCard.micro_action}
              </p>
            </div>
            <p className="mt-3 text-xs text-muted">
              Sumber: {selectedCard.reference}
            </p>
            <button
              type="button"
              onClick={() => setSelectedCard(null)}
              className="mt-5 flex w-full min-h-[48px] cursor-pointer items-center justify-center rounded-2xl bg-coral px-5 py-3 text-base font-bold text-white transition-colors duration-150 hover:bg-coral-hover"
            >
              Tutup
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
