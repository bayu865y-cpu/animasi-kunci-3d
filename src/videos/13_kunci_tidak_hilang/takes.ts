// Continuous camera takes for "Kunci Pas yang Tidak Pernah Hilang" (10 Des 2026)
// Aturan tonton ulang (TONTON_ULANG.md + WORKFLOW_GABUNGAN §3.2/§3.3/§3.6):
//   - 1 DUNIA (bengkel motor kampung) + 4 ZONA + perubahan waktu (pagi
//     day -> sore golden -> malam workshop/MOOD 0,85 -> besok pagi day).
//   - GAYA A long-take + snap cut: 1 beat = 3-4 framing; total 30
//     framing, rata-rata ~1,85 dtk/framing; travelling internal antar
//     key di dalam take (dolly/arc), snap cut antar zona/subjek;
//     TANPA dissolve (engine tidak punya dissolve).
//   - Rotasi skala: 7 dari 7 ukuran dipakai (ECU 4, CU 8, MCU 8, MS 3,
//     FS 1, WS 5, EWS 1).
//   - 2 framing berurutan harus beda minimal 1 dari skala/sudut/gerak;
//     boleh mirip bila subjek/detail berubah, maksimal 2 berturut-turut.
//   - Kosakata move engine: 'arc' | 'pullpush' | 'pan' | 'dolly' | 'whip';
//     push-in/crane/tilt adalah PARAMETER (push, crane, el), bukan move.
//   - Caption 1-2 kata (engine sudah benar); kuning BELUM ADA di engine 3D.
//   - Push-in (push >= 1,05): 13/30 framing (43%, maks 50%). Move eksplisit:
//     dolly x20, arc x1 = 21; 9 kunci pertama tiap take tanpa move.
//     'crane' di F29 FS end adalah PARAMETER (crane 2), bukan move.
//   - ATURAN smooth/track: SETIAP key memakai smooth: 0 (tanpa blend antar
//     key). Key yang subjek/anggota grupnya teleport di/±2 frame dari
//     waktu key wajib track: 0 — di sini F9 + F10 (Rudi teleport ke
//     (21,0, 4,6) tepat pada cut F9->F10), F17 + F18 (Bu Sari teleport
//     warung -> bengkel tepat pada cut F17->F18), F22 (kunci baru saja
//     selesai bergerak ke gantungan 6 frame sebelumnya), F28 + F29
//     (Budi teleport halaman -> bengkel tepat pada cut F28->F29).
//     Key lain memakai track: 2.
//   - EWS hanya untuk subjek TUNGGAL/rapat (pola Pesulap: EWS selidik =
//     1 orang, fov 22). Grup LEBAR di EWS fov 22 mendorong kamera
//     melewati far plane 80 m sehingga wajah ter-CROP. Establishing grup
//     = WS fov 55, dan grup dirapatkan. EWS di sini: F20 Budi sendiri,
//     fov 50 (bukan 22 — aman dari far plane).
//   - Kunci hero adalah PROP (bukan karakter): rect per posisi —
//     kunci10 (gantungan papan perkakas, hook–penjelasan + end),
//     kunci10ECU (rect KHUSUS ECU, F3/F22/F28), slot12ECU (slot kosong
//     "12", F13), gerobak (F17 WS warung, digabung dengan Bu Sari).
//     Posisi stage HARUS sama dengan rect itu pada key yang memakainya.
//     REV Poin 36: kunci dibuat CHUNKY (rahang lebar 0,10 m, gagang
//     0,035 m, panjang total 0,31 m) supaya di ECU rahang + "10" =
//     ~46% lebar frame — kunci asli yang kurus TIDAK BISA utuh +
//     >=40% lebar dalam frame 9:16. Rect ECU 0,14 x 0,25 m (rahang
//     0,10/0,217 = 46% lebar frame saat tinggi memenuhi frame).
//     Angka "10" di gagang (pelat 0,05 m) = ~23% lebar frame ECU.
//   - Over-shoulder F10 (pola Payung F10): subjek Pak Montir,
//     pengamat Rudi 1,5 m di baratnya di az -90, kamera az -90 fov 22
//     (TELE) — pengamat di tepi frame, pipi tidak meledak. EDGE warning
//     di sini EXPECTED — jangan "memperbaiki" sampai efek
//     over-shoulder-nya hilang. Verifikasi dengan still.
//   - Over-shoulder F18 (pola Payung F18, dibalik: subjek ORANG,
//     bukan prop): subjek Budi, pengamat Bu Sari 2,0 m di SELATAN Budi
//     (19,0, 5,4) di az 0, kamera az -30 fov 22 — 30° selisih. Ukuran
//     WS (bukan MCU) supaya kamera jauh ~12,7 m dan pengamat masuk di
//     tepi kanan frame (MCU fov 22 hanya 4 m — pengamat 2,4 m dari
//     kamera akan di luar frame). Verifikasi dengan still.
//   - Framing kunci (over-shoulder, ECU reveal) minimal ~1,2 dtk;
//     ECU insert WAJIB hold >= 0,3 dtk, ideal >= 0,5 dtk (pelajaran
//     Kapur: ECU hold 0,09 dtk jadi flash, prop keluar frame).
//     Hold ECU di sini: F3 1,4 dtk, F13 2,7 dtk, F22 1,2 dtk, F28 1,6 dtk.
//   - Setiap key set arc: 0 (pola Keranjang v2 — ARC_DRIFT ±5° berbahaya
//     di dekat fasad dan atap bengkel).
//   - Travelling LAMBAT hanya di dalam satu zona/subjek (F8 WS mengikuti
//     Rudi berjalan 1,9 m; F11 MS mengikuti Dodi berjalan 1,85 m);
//     pindah zona/subjek = SNAP CUT (dolly 0,15-0,5 dtk).
//
// DAFTAR FRAMING per beat (zona | skala | az/el | gerak):
//   hook       Z1        WS bengkel az 0 el 10 fov 55 hold
//                        -> MCU Pak Montir az 20 el 4 dolly 0,5
//                        -> ECU kunci10 az 0 el 5 dolly 0,15 (snap)
//                        -> WS bengkel az -35 el 6 fov 55 dolly 0,3 (snap)
//   tokoh      Z1        MCU Pak Montir az -20 el 4 hold
//                        -> MS Montir+Budi az 20 el 4 dolly 0,8
//                        -> CU kunci10 az 0 el 5 dolly 0,5
//   korban1    Z2->Z1    WS Rudi berjalan az 0 el 6 fov 55 hold (travelling)
//                        -> CU Rudi az 15 el 4 dolly 0,3 (snap)
//                        -> MCU over-shoulder Montir az -90 el 4 fov 22 dolly 0,3
//   korban2    Z2->Z1    MS Dodi berjalan az -15 el 4 hold (travelling)
//                        -> CU Dodi az 15 el 4 dolly 0,3
//                        -> ECU slot12 kosong az 0 el 5 dolly 0,5
//   semua      Z1        WS bengkel az 0 el 12 fov 55 hold
//                        -> MCU Budi az -20 el 4 dolly 0,5
//                        -> CU kunci10 az 0 el 5 dolly 0,6
//   selidik    Z3        WS warung gorengan az 45 el 6 fov 55 hold
//                        -> WS over-shoulder Budi az -30 el 4 fov 22 dolly 0,15 (snap)
//                        -> CU Bu Sari az 20 el 4 dolly 0,3 (snap)
//   temu       Z1 malam  EWS Budi az 0 el 12 fov 50 hold (spektakel Poin 23)
//                        -> CU low-angle Budi az 30 el -2 arc 1,2 (sudut ekstrem Poin 24)
//                        -> ECU kunci10 az 0 el 5 dolly 0,15 (snap)
//                        -> MCU Budi az -15 el 4 dolly 0,3
//   penjelasan Z1        MCU Pak Montir az 25 el 4 hold
//                        -> CU Budi az 20 el 4 dolly 0,4
//                        -> MCU Pak Montir az -15 el 4 dolly 0,3
//   end        Z4->Z1    MS Budi di halaman az -15 el 4 hold
//                        -> ECU kunci10 az 0 el 5 dolly 0,5 (snap)
//                        -> FS grup az -10 el 5 fov 56 crane 2 dolly 0,5
//                        -> CU Budi az 15 el 4 dolly 0,5 (penutup)
// Zona: Z1 bengkel, Z2 jalan depan bengkel, Z3 warung gorengan, Z4 halaman rumah Budi.
// Pindah zona: Z2->Z1 (korban1 F8), Z2->Z1 (korban2 F11), Z1->Z3 (selidik F17),
// Z3->Z1 (selidik F18), Z4->Z1 (end F28) = 5x.
// Waktu: pagi (hook–korban2) -> siang (semua) -> sore golden (selidik) ->
// malam workshop (temu) -> besok pagi (penjelasan–end).
//
// Wajib ada (TONTON_ULANG §5): wide/establishing ✓ (WS hook/tokoh/korban1/
// semua/selidik, FS end, EWS temu), low angle ✓ (temu F21 el -2), high
// angle/crane ✓ (crane 2 end, el 10-14 hook/semua/temu),
// over-shoulder ✓ (korban1 F10, selidik F18), ECU insert prop ✓ (F3,
// F13, F22, F28 — ecu: true).
//
// ECU pada prop memakai rect GROUP — framing ketat yang benar; opsi
// ecu: true membebaskan checker head-box. Rect ECU HARUS mencakup prop
// UTUH + konteks (pola Kopi: rect tepat sebesar prop membuat kamera
// terlalu dekat dan prop jadi dinding blur).
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';

export const PROPS: Props = {
  // Kunci pas 10 hero di gantungan papan perkakas (18,2, 1,18, 1,70) —
  // rahang lebar 0,10 m (y 1,37..1,49), gagang 0,035 m, angka "10" di
  // pelat gagang (y 1,31), panjang total 0,31 m (y 1,18..1,49).
  // Rect ini dipakai CU (F7, F16) — framing lebar + konteks papan.
  // CATATAN (temuan Payung): PROPS[1] adalah HALF-EXTENT (engine
  // memakai p ± h sebagai titik-titik framing) — BUKAN ukuran penuh.
  kunci10: [[18.2, 1.335, 1.7], [0.09, 0.18, 0.06]],
  // Rect KHUSUS ECU untuk kunci 10 (F3, F22, F28): half-extent
  // [0,07, 0,125, 0,05] → kotak 0,14 x 0,25 m → kamera d ~0,53 m →
  // rahang 0,10 m = ~46% lebar frame (Poin 36: ≥40%), angka "10"
  // ~23% lebar frame, utuh + gagang terlihat. Bukan "dinding blur"
  // (pola Kopi): rahang hanya 46%, konteks papan di sekeliling tetap
  // terlihat, kamera 0,53 m (bukan 0,2 m).
  kunci10ECU: [[18.2, 1.365, 1.7], [0.07, 0.125, 0.05]],
  // Slot 12 KOSONG di papan perkakas (19,6, 1,35, 1,70) — pelat garis
  // putus + "12" + gantungan kosong (bukti kunci 12 Rudi hilang).
  // Hanya dipakai F13 (ECU), jadi rect-nya langsung half-extent
  // ketat [0,09, 0,08, 0,05] → pelat 0,16 m = ~84% lebar frame ECU.
  slot12ECU: [[19.6, 1.35, 1.7], [0.09, 0.08, 0.05]],
  // Gerobak gorengan Bu Sari Z3 (-23,0, 0,95, 3,0) — badan + kanopi.
  // Hanya dipakai F17 (WS warung, digabung dengan Bu Sari).
  gerobak: [[-23.0, 0.95, 3.0], [0.9, 0.95, 0.45]],
};

export const TAKES: Take[] = [
  {
    name: 'hook',
    why: 'Z1 bengkel (pagi, day): WS bengkel sebagai establishing (Pak Montir + Budi + Rudi, fasad BENGKEL, papan perkakas, ban), MCU Pak Montir saat "kunci", ECU kunci 10 saat "tidak" (motif hero, Poin 20), WS bengkel sudut lain saat "padahal"',
    keys: [
      K(R.hook, ['montir', 'youngman', 'rudi'], 'WS', 0, 10, 55, {push: 1.02, arc: 0, smooth: 0}),
      K(T('hook', 'kunci'), 'montir', 'MCU', 20, 4, 40, {move: 'dolly', lead: 0.25, dur: 0.5, push: 1.05, arc: 0, smooth: 0, track: 2}),
      K(T('hook', 'tidak'), 'prop:kunci10ECU', 'ECU', 0, 5, 40, {ecu: true, move: 'dolly', lead: 0.2, dur: 0.15, push: 1.02, arc: 0, smooth: 0, track: 2}),
      K(T('hook', 'padahal'), ['montir', 'youngman', 'rudi'], 'WS', -35, 6, 55, {move: 'dolly', lead: 0.2, dur: 0.3, push: 1.02, arc: 0, smooth: 0, track: 2}),
    ],
  },
  {
    name: 'tokoh',
    why: 'Z1 bengkel (pagi): MCU Pak Montir ("Kunci itu milik Pak Montir", az -20 — rotasi sudut dari hook), MS Pak Montir + Budi saat "berkumis", CU kunci 10 saat "kampung"',
    keys: [
      K(R.tokoh, 'montir', 'MCU', -20, 4, 40, {push: 1.03, arc: 0, smooth: 0}),
      K(T('tokoh', 'berkumis'), ['montir', 'youngman'], 'MS', 20, 4, 44, {move: 'dolly', lead: 0.2, dur: 0.8, push: 1.06, arc: 0, smooth: 0, track: 2}),
      K(T('tokoh', 'kampung'), 'prop:kunci10', 'CU', 0, 5, 40, {move: 'dolly', lead: 0.2, dur: 0.5, push: 1.02, arc: 0, smooth: 0, track: 2}),
    ],
  },
  {
    name: 'korban1',
    why: 'Z2 -> Z1 (siang): WS travelling mengikuti Rudi berjalan dari tepi jalan ke bengkel (1,9 m / 1,2 dtk); CU Rudi saat "kehilangan"; MCU OVER-SHOULDER Rudi -> Pak Montir saat "baru" (pola Payung F10: pengamat az -90, kamera az -90 fov 22 — Rudi teleport ke (21,0, 4,6) tepat pada cut F9->F10, key F9 dan F10 track: 0)',
    keys: [
      K(R.korban1, 'rudi', 'WS', 0, 6, 55, {push: 1.02, arc: 0, smooth: 0}),
      K(T('korban1', 'kehilangan'), 'rudi', 'CU', 15, 4, 40, {move: 'dolly', lead: 0.25, dur: 0.3, push: 1.06, arc: 0, smooth: 0, track: 0}),
      K(T('korban1', 'baru'), 'montir', 'MCU', -90, 4, 22, {move: 'dolly', lead: 0.2, dur: 0.3, push: 1.05, arc: 0, smooth: 0, track: 0}),
    ],
  },
  {
    name: 'korban2',
    why: 'Z2 -> Z1 (siang): MS travelling mengikuti Dodi berjalan dari tepi jalan ke bengkel (1,85 m / 1,2 dtk); CU Dodi saat "sepuluhnya,"; ECU slot 12 KOSONG di papan saat "dipakai" (papan bukti, Poin 28)',
    keys: [
      K(R.korban2, 'kid', 'MS', -15, 4, 44, {push: 1.02, arc: 0, smooth: 0}),
      K(T('korban2', 'sepuluhnya,'), 'kid', 'CU', 15, 4, 40, {move: 'dolly', lead: 0.2, dur: 0.3, push: 1.05, arc: 0, smooth: 0, track: 2}),
      K(T('korban2', 'dipakai'), 'prop:slot12ECU', 'ECU', 0, 5, 40, {ecu: true, move: 'dolly', lead: 0.2, dur: 0.5, push: 1.02, arc: 0, smooth: 0, track: 2}),
    ],
  },
  {
    name: 'semua',
    why: 'Z1 bengkel (siang): WS semua montir kehilangan kunci, hanya kunci Pak Montir yang ada; MCU Budi saat "hanya" (ia melirik ke kunci); CU kunci 10 saat "selalu"',
    keys: [
      K(R.semua, ['montir', 'youngman', 'rudi', 'kid', 'koordinator'], 'WS', 0, 12, 55, {push: 1.02, arc: 0, smooth: 0}),
      K(T('semua', 'hanya'), 'youngman', 'MCU', -20, 4, 40, {move: 'dolly', lead: 0.2, dur: 0.5, push: 1.05, arc: 0, smooth: 0, track: 2}),
      K(T('semua', 'selalu'), 'prop:kunci10', 'CU', 0, 5, 40, {move: 'dolly', lead: 0.2, dur: 0.6, push: 1.02, arc: 0, smooth: 0, track: 2}),
    ],
  },
  {
    name: 'selidik',
    why: 'Z3 -> Z1 (sore golden): WS warung gorengan (Bu Sari di gerobak + papan GORENGAN, Z3 dikenalkan); WS OVER-SHOULDER Bu Sari -> Budi saat "mengamati" (pola Payung F18: pengamat 2,0 m di selatan subjek, kamera az -30 fov 22, ukuran WS supaya kamera jauh ~12,7 m dan pengamat masuk di tepi kanan frame; Bu Sari teleport warung -> bengkel tepat pada cut F17->F18, key F17 dan F18 track: 0); CU Bu Sari saat "menemukan" (gaze cam)',
    keys: [
      K(R.selidik, ['woman', 'prop:gerobak'], 'WS', 45, 6, 55, {push: 1.02, arc: 0, smooth: 0, track: 0}),
      K(T('selidik', 'mengamati'), 'youngman', 'WS', -30, 4, 22, {move: 'dolly', lead: 0.2, dur: 0.15, push: 1.06, arc: 0, smooth: 0, track: 0}),
      K(T('selidik', 'menemukan'), 'woman', 'CU', 20, 4, 40, {move: 'dolly', lead: 0.25, dur: 0.3, push: 1.05, arc: 0, smooth: 0, track: 2}),
    ],
  },
  {
    name: 'temu',
    why: 'Z1 bengkel (MALAM, workshop/MOOD 0,85): EWS spektakel Budi kecil di bawah atap bengkel besar + lampu kuning (Poin 23 — manusia <15% tinggi frame vs dunia); CU LOW-ANGLE Budi saat "magang" (el -2 — sudut ekstrem video ini, Poin 24); ECU kunci 10 saat "mengembalikannya" (kunci sudah kembali di gantungan — lerp tangan -> gantungan selesai 6 frame sebelumnya, key track: 0); MCU Budi saat "setiap"',
    keys: [
      K(R.temu, 'youngman', 'EWS', 0, 12, 50, {push: 1.02, arc: 0, smooth: 0, track: 2}),
      K(T('temu', 'magang'), 'youngman', 'CU', 30, -2, 40, {move: 'arc', lead: 0.25, dur: 1.2, push: 1.05, arc: 0, smooth: 0, track: 2}),
      K(T('temu', 'mengembalikannya'), 'prop:kunci10ECU', 'ECU', 0, 5, 40, {ecu: true, move: 'dolly', lead: 0.2, dur: 0.15, push: 1.02, arc: 0, smooth: 0, track: 0}),
      K(T('temu', 'setiap'), 'youngman', 'MCU', -15, 4, 40, {move: 'dolly', lead: 0.25, dur: 0.3, push: 1.06, arc: 0, smooth: 0, track: 2}),
    ],
  },
  {
    name: 'penjelasan',
    why: 'Z1 bengkel (besok pagi): MCU Pak Montir menjelaskan "Yang membuat kunci itu selalu ada" (az 25 — latar papan perkakas); CU Budi saat "tangan" (bangga); MCU Pak Montir dari sisi lain saat "rajin" (az -15 — rotasi sudut)',
    keys: [
      K(R.penjelasan, 'montir', 'MCU', 25, 4, 40, {push: 1.05, arc: 0, smooth: 0}),
      K(T('penjelasan', 'tangan'), 'youngman', 'CU', 20, 4, 40, {move: 'dolly', lead: 0.2, dur: 0.4, push: 1.02, arc: 0, smooth: 0, track: 2}),
      K(T('penjelasan', 'rajin'), 'montir', 'MCU', -15, 4, 40, {move: 'dolly', lead: 0.25, dur: 0.3, push: 1.06, arc: 0, smooth: 0, track: 2}),
    ],
  },
  {
    name: 'end',
    why: 'Z4 -> Z1 (besok pagi): MS Budi di halaman rumahnya mencari kunci (lookSide, confused); ECU kunci 10 di gantungan saat "Pak" (Pak Montir yang mengembalikannya — kunci sudah di tempatnya; Budi teleport halaman -> bengkel tepat pada cut F28->F29, key F28 dan F29 track: 0); FS grup 6 orang saat "dan" (fov 56, push 0,85 — kamera mundur supaya papan "BENGKEL" UTUH di atas kepala; crane 2 mengangkat kamera); CU Budi tersenyum ke kamera saat "sambil" (dolly 0,5 penutup)',
    keys: [
      K(R.end, 'youngman', 'MS', -15, 4, 44, {push: 1.02, arc: 0, smooth: 0}),
      K(T('end', 'Pak'), 'prop:kunci10ECU', 'ECU', 0, 5, 40, {ecu: true, move: 'dolly', lead: 0.2, dur: 0.5, push: 1.02, arc: 0, smooth: 0, track: 0}),
      K(T('end', 'dan'), ['koordinator', 'woman', 'montir', 'youngman', 'kid', 'rudi'], 'FS', -10, 5, 56, {crane: 2, push: 0.85, arc: 0, smooth: 0, track: 0, move: 'dolly', lead: 0.2, dur: 0.5}),
      K(T('end', 'sambil'), 'youngman', 'CU', 15, 4, 40, {move: 'dolly', lead: 0.25, dur: 0.5, push: 1.06, arc: 0, smooth: 0, track: 2}),
    ],
  },
];

export const KICKS: Kick[] = [
  {t: T('temu', 'Ternyata'), a: 0.012, z: 0.012}, // rahasia terungkap: Budi yang mengembalikan kunci tiap malam (temu)
  {t: T('end', 'dan'), a: 0.01, z: 0.01}, // grup end: Budi tersenyum, semua berkumpul (end)
];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
