export type MissionCategory = "mandiri" | "kerjasama" | "tantangan";

export interface Mission {
  id: string;
  title: string;
  category: MissionCategory;
  prompt: string;
  validation_note: string;
  reward_action: string;
  penalty_action: string;
  tensipedia_id: string;
}

export interface TensiPediaCard {
  id: string;
  topic: string;
  headline: string;
  fact_body: string;
  micro_action: string;
  reference: string;
}

export interface Player {
  player_id: string;
  nickname: string;
  is_host: boolean;
  pawn_color: "merah" | "biru" | "hijau" | "kuning" | "ungu" | "oranye";
  joined_at: string;
}

export interface ActiveMissionState {
  mission: Mission;
  player_id: string;
  player_nickname: string;
  drawn_at: string;
}

export interface LastRewardBroadcast {
  event_id: string;
  mission_id: string;
  mission_title: string;
  player_nickname: string;
  outcome: "berhasil" | "gagal";
  consequence_text: string;
  tensipedia: TensiPediaCard;
  resolved_at: string;
}

export type RoomStatus = "waiting" | "playing" | "finished";

export interface RoomState {
  room_code: string;
  status: RoomStatus;
  players: Player[];
  used_mission_ids: string[];
  unlocked_tensipedia_ids: string[];
  active_mission: ActiveMissionState | null;
  last_reward: LastRewardBroadcast | null;
  mission_count: number;
  pool_reset_count: number;
  created_at: string;
  updated_at: string;
}

export interface SnackItem {
  id: string;
  name: string;
  portion: string;
  sodium_mg: number;
  category: "mie_instan" | "camilan_kemasan" | "jajanan_kantin" | "cepat_saji" | "minuman";
  level: "tinggi" | "sedang" | "rendah";
  note: string;
  swap_suggestion: string;
}

export interface HealthyAlternative {
  id: string;
  name: string;
  sodium_mg: number;
  key_nutrient: string;
  benefit: string;
}
