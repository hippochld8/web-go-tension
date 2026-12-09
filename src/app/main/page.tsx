"use client";

import { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowRight, Dice5, KeyRound, Users } from "lucide-react";
import type { Player, RoomState } from "@/types/game";

function MainLobbyForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialJoinCode = searchParams.get("join")?.toUpperCase() ?? "";

  const [mode, setMode] = useState<"create" | "join">(
    initialJoinCode ? "join" : "create"
  );
  const [nickname, setNickname] = useState("");
  const [roomCode, setRoomCode] = useState(initialJoinCode);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (initialJoinCode) {
      setMode("join");
      setRoomCode(initialJoinCode);
    }
  }, [initialJoinCode]);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    const cleanName = nickname.trim();
    if (!cleanName) {
      setError("Masukkan nama panggilanmu dulu.");
      return;
    }

    if (mode === "join" && roomCode.trim().length < 4) {
      setError("Masukkan Kode Room dari Host (4 sampai 6 karakter).");
      return;
    }

    setLoading(true);
    try {
      const endpoint =
        mode === "create"
          ? "/api/rooms"
          : `/api/rooms/${encodeURIComponent(roomCode.trim().toUpperCase())}`;

      const payload =
        mode === "create"
          ? { nickname: cleanName }
          : { action: "join", nickname: cleanName };

      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = (await response.json()) as {
        room?: RoomState;
        player?: Player;
        error?: string;
      };

      if (!response.ok || !data.room || !data.player) {
        setError(data.error ?? "Gagal memproses permintaan room.");
        setLoading(false);
        return;
      }

      sessionStorage.setItem(
        `gotension_player_${data.room.room_code}`,
        JSON.stringify(data.player)
      );

      router.push(`/room/${data.room.room_code}`);
    } catch {
      setError("Koneksi bermasalah. Coba lagi beberapa saat.");
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-xl px-4 pt-6 pb-8 sm:px-6 md:pt-10">
      <h1 className="font-display text-2xl font-extrabold text-ink sm:text-3xl">
        Main Board Game Go!Tension
      </h1>
      <p className="mt-2 text-base text-muted">
        Tanpa registrasi akun. Cukup masukkan nama panggilan untuk membuat room
        baru atau gabung ke room temanmu.
      </p>

      {/* Segmented control: Buat Room vs Gabung Room */}
      <div
        role="tablist"
        aria-label="Pilih mode room"
        className="mt-6 grid grid-cols-2 rounded-2xl bg-subtle p-1.5"
      >
        <button
          type="button"
          role="tab"
          aria-selected={mode === "create"}
          onClick={() => {
            setMode("create");
            setError(null);
          }}
          className={`min-h-[44px] rounded-xl text-sm font-bold transition-colors duration-150 ${
            mode === "create"
              ? "bg-surface text-ink shadow-xs"
              : "text-muted hover:text-ink"
          }`}
        >
          Buat Room Baru
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mode === "join"}
          onClick={() => {
            setMode("join");
            setError(null);
          }}
          className={`min-h-[44px] rounded-xl text-sm font-bold transition-colors duration-150 ${
            mode === "join"
              ? "bg-surface text-ink shadow-xs"
              : "text-muted hover:text-ink"
          }`}
        >
          Gabung Room
        </button>
      </div>

      <form
        onSubmit={handleSubmit}
        className="mt-5 rounded-3xl border border-line bg-surface p-6"
      >
        {mode === "join" && (
          <div className="mb-5">
            <label
              htmlFor="room-code"
              className="block text-sm font-bold text-ink"
            >
              Kode Room
            </label>
            <div className="relative mt-2">
              <KeyRound className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-muted" />
              <input
                id="room-code"
                type="text"
                inputMode="text"
                autoComplete="off"
                maxLength={6}
                placeholder="Contoh: A7K2M"
                value={roomCode}
                onChange={(e) => setRoomCode(e.target.value.toUpperCase())}
                className="w-full min-h-[52px] rounded-2xl border border-line bg-canvas pl-11 pr-4 text-lg font-bold tracking-widest text-ink tabular-nums uppercase placeholder:font-normal placeholder:tracking-normal placeholder:normal-case placeholder:text-muted/60 focus:border-ink focus:outline-none"
              />
            </div>
          </div>
        )}

        <div>
          <label
            htmlFor="nickname"
            className="block text-sm font-bold text-ink"
          >
            Nama panggilan
          </label>
          <div className="relative mt-2">
            <Users className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-muted" />
            <input
              id="nickname"
              type="text"
              autoComplete="nickname"
              maxLength={24}
              placeholder="Contoh: Nadya, Raka, atau Tim 1"
              value={nickname}
              onChange={(e) => setNickname(e.target.value)}
              className="w-full min-h-[52px] rounded-2xl border border-line bg-canvas pl-11 pr-4 text-base font-medium text-ink placeholder:text-muted/60 focus:border-ink focus:outline-none"
            />
          </div>
          <p className="mt-1.5 text-sm text-muted">
            Nama hanya dipakai selama sesi bermain dan otomatis terhapus setelah
            room berakhir.
          </p>
        </div>

        {error && (
          <div
            role="alert"
            className="mt-4 rounded-2xl border border-coral/30 bg-coral/8 px-4 py-3 text-sm font-medium text-coral"
          >
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="mt-6 flex w-full min-h-[54px] items-center justify-center gap-2.5 rounded-2xl bg-coral px-5 py-3.5 text-base font-bold text-white transition-colors duration-150 hover:bg-coral-hover disabled:opacity-60"
        >
          <Dice5 className="h-5 w-5" />
          <span>
            {loading
              ? "Menyiapkan room..."
              : mode === "create"
              ? "Buat Room & Dapatkan Kode"
              : "Gabung ke Room"}
          </span>
          {!loading && <ArrowRight className="h-4 w-4" />}
        </button>
      </form>

      <div className="mt-6 rounded-2xl bg-subtle p-5 text-sm leading-relaxed text-muted">
        <p className="font-bold text-ink">Tips bermain di kelas</p>
        <p className="mt-1">
          Satu room menampung 2 sampai 6 pemain per papan fisik Go!Tension.
          Begitu Host menekan Buat Room, bagikan Kode Room atau tautan room ke
          teman satu kelompokmu agar kartu Tensi-Pedia muncul serentak di semua
          HP.
        </p>
      </div>
    </div>
  );
}

export default function MainPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-xl px-4 py-10 text-base text-muted">
          Memuat lobi permainan...
        </div>
      }
    >
      <MainLobbyForm />
    </Suspense>
  );
}
