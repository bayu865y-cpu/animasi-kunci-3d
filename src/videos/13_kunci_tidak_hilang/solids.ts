// Solids — Kunci Pas yang Tidak Pernah Hilang
// KEEP kit: 'bldg warung' (fasad GORENGAN), 'bldg bengkel' (BENGKEL),
// 'counter' (meja kerja biru), 'tyres' (ban menumpuk).
// MINE: hanya solid yang TIDAK diduduki orang (check_logic: PS =
// footprint 2D, tanpa cek y).
// JANGAN didaftarkan: gerobak gorengan — ia JUGA subjek prop F17
// ('prop:gerobak'); pusat rect-nya ada DI DALAM solidnya sendiri
// sehingga checker OCCL menuduh gerobak tersembunyi di balik
// gerobak (self-occlusion false positive, REV gates v1). Tidak ada
// orang yang berdiri di dalam gerobak (Bu Sari di (-24,5, 3,6),
// di luar kotak gerobak), jadi solid ini tidak dibutuhkan.
// JANGAN didaftarkan pula: pagar bambu Z4 (tiang tipis, Budi 2 m
// darinya), jemuran (tiang tipis), skuter reparasi (prop — pola
// Payung: prop bergerak/tidak diduduki tidak didaftarkan; staging
// menjaga orang tidak menembusnya), kunci hero + slot 12 (menempel
// papan, di atas kepala), atap bengkel (di atas kepala -> PS false
// positive semua orang di bawahnya).
import {spbuSolids} from '../../engine/kits/spbu/spbuData';

const KEEP = ['bldg warung', 'bldg bengkel', 'counter', 'tyres'];

const MINE: [number, number, number, number, number, number, string][] = [
  // (gerobak gorengan TIDAK didaftarkan — lihat catatan di atas)
  // meja kecil + nampan gorengan di samping gerobak (x -21,6..-20,8, y 0..0,8, z 3,0..3,6)
  [-21.6, -20.8, 0, 0.8, 3.0, 3.6, 'meja gorengan'],
];

export const SOLIDS = [...spbuSolids().filter((b) => KEEP.includes(b[6])), ...MINE];
export const LOGIC_SOLIDS = SOLIDS.filter((b) => b[2] < 1.0);
// GATE_WAIVERS — diisi setelah gates berjalan (hanya false positive yang
// dibuktikan still; cacat nyata TIDAK di-waive, diperbaiki stagingnya).
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
