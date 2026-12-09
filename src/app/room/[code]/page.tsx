import { Suspense } from "react";
import { RoomClient } from "@/components/RoomClient";

interface RoomPageProps {
  params: Promise<{ code: string }>;
}

async function RoomContent({ params }: RoomPageProps) {
  const { code } = await params;
  return <RoomClient roomCode={code} />;
}

export default function RoomPage({ params }: RoomPageProps) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-2xl px-4 py-12 text-center text-base text-muted">
          Memuat ruang permainan...
        </div>
      }
    >
      <RoomContent params={params} />
    </Suspense>
  );
}
