// Look — Kunci Pas yang Tidak Pernah Hilang
// Dunia: bengkel motor kampung (KampungWorld, fasad "BENGKEL" oranye +
// warung "GORENGAN" kuning).
// Perubahan waktu (Poin 25 — perubahan warna total):
//   pagi (hook–korban2): TOD day + MOOD 0,30 (pagi terang)
//   -> siang (semua): TOD day + MOOD 0,30 (tetap terang, jam 13)
//   -> sore golden (selidik): TOD golden + MOOD 0,50 (sore hangat)
//   -> malam (temu): TOD workshop + MOOD 0,85 (gelap, lampu bengkel
//      kuning menyala — Budi mengembalikan kunci diam-diam)
//   -> besok pagi cerah (penjelasan–end): TOD day + MOOD 0,30.
// Batas engine: tidak ada TOD malam penuh — malam pakai workshop +
// MOOD 0,85 (pola Koran). Langit biru SKY_V5 tetap tampil di wide
// (batas engine) — dipecah pohon Z4 + atap bengkel + kabel listrik.
import type {Tod} from '../../engine/look/look';
import {LAMPS as KIT_LAMPS} from '../../engine/kits/spbu/spbuData';

export const TOD: [number, Tod][] = [
  [0, 'day'],
  [29.95, 'golden'],
  [35.83, 'workshop'],
  [43.31, 'day'],
];

export const INTERIOR = {
  shots: [] as string[],
  centre: [0, 0] as [number, number],
  pool: [0, 0, 0] as [number, number, number],
  lamp: [0, 2.3, 0] as [number, number, number],
  lampPt: [0, 2.25, 0] as [number, number, number],
  cool: [0, 2.2, 0] as [number, number, number],
  warm: [0, 2.7, 0] as [number, number, number],
};

export const MOOD = (f: number) => {
  const t = f / 30;
  if (t < 29.95) return 0.3; // pagi–siang terang
  if (t < 35.83) return 0.5; // sore golden
  if (t < 43.31) return 0.85; // malam — Budi mengembalikan kunci
  return 0.3; // besok pagi cerah
};

// 3 bohlam fasad warung (kit) + lampu bengkel di bawah atap (timur).
export const LAMPS: [number, number, number][] = [
  ...KIT_LAMPS.slice(3),
  [22, 3.3, 3.0],
];

export const SHAFTS: [number, number][] = [];
