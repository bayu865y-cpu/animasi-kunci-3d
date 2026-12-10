// stage.ts — Kunci Pas yang Tidak Pernah Hilang (10 Des 2026)
// 3D Engine v1 · 1 DUNIA (bengkel motor kampung, KampungWorld, fasad
// "BENGKEL" oranye + warung "GORENGAN" kuning) + 4 ZONA + perubahan
// waktu (pagi day -> sore golden -> malam workshop/MOOD 0,85 ->
// besok pagi day).
// Zona: Z1 bengkel (papan perkakas + meja kerja + ban menumpuk +
// skuter reparasi + lampu gantung kuning, gelap hangat di malam
// hari), Z2 jalan depan bengkel (aspal + noda oli + garis putus),
// Z3 warung gorengan Bu Sari (gerobak + wajan + asap + papan
// "GORENGAN"), Z4 halaman rumah Budi (pagar bambu + pohon + jemuran).
//
// Peta dunia (KampungWorld): fasad warung x -29..-19 (z 1,2..1,7,
// papan "GORENGAN" di z 1,73 y 2,45), trotoar z 0..12, jalan z
// 12..21,2, bengkel x 15..29 (muka selatan terbuka, papan "BENGKEL"
// di z 5,52 y 3,0, papan perkakas z 1,62, meja kerja z 2,6..3,2).
//
// Kunci pas 10 hero (prop berdetail, Poin 36): rahang terbuka +
// gagang panjang + angka "10" terukir di gagang. Di gantungan
// papan perkakas (18,2, 1,18, 1,70) selama hook–penjelasan; di
// temu (malam) ia BERPINDAH dari tangan Budi (19,0, 0,95, 3,3) ke
// gantungan selama kata "Budi" -> "mengembalikannya" (lerp 66
// frame, tiba 6 frame sebelum kata — pola payungDodi Payung).
// Slot 12 kosong (bukti Rudi kehilangan kunci 12): pelat garis
// putus + "12" di (19,6, 1,35, 1,70).
//
// Pemeran: montir = Pak Montir (utama, BARU — topi oranye, overall
// hijau lumut, kumis, bigArms); youngman = Budi (anak magang);
// woman = Bu Sari (penyelidik, warung seberang); kid = Dodi;
// rudi = Rudi si ojol; koordinator = Pak Haji (pelanggan, figuran).
// Poin 33: CU/MCU HANYA idle/proud/lookSide; pose `talk` DILARANG
// di CU/MCU; `talk: true` (viseme mulut) terpisah dan tetap boleh.
// Aksi 'walk' hanya di WS/MS (bukan CU/MCU).
import {TOTAL, shotAt, W, cl, sm01} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {seq, type PersonP} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';

export {TOTAL, shotAt};
export type Stage = {
  people: PersonP[];
  carts: CartP[];
  extra: string[];
  cars: CarP[];
  meters: MeterP[];
  things: Things;
  clock: number;
  nStoryCars: number;
  /** kunci pas 10 hero: posisi (asal di bawah, y = bawah kunci) */
  kunci: {p: [number, number, number]};
};

type V3 = [number, number, number];

// Pergerakan berjalan: lerp garis lurus selama [a, b] (lf lokal).
function walkP(x0: number, z0: number, x1: number, z1: number, a: number, b: number, lf: number): V3 {
  const u = cl((lf - a) / (b - a), 0, 1);
  return [x0 + (x1 - x0) * u, 0, z0 + (z1 - z0) * u];
}

// Gantungan kunci 10 di papan perkakas (asal bawah kunci).
const HOOK: V3 = [18.2, 1.18, 1.7];
// Tangan Budi saat memegang kunci (di samping badannya).
const TANGAN_BUDI: V3 = [19.0, 0.95, 3.3];

export function stage(f: number): Stage {
  const s = shotAt(f);
  const shot = s.name;
  const lf = s.lf;
  const P: PersonP[] = [];
  const K: CarP[] = [];
  const Mt: MeterP[] = [];
  let clock = 8; // pagi
  let kunci: Stage['kunci'] = {p: HOOK};

  if (shot === 'hook') {
    // Z1 bengkel (pagi): WS bengkel sebagai establishing (Pak Montir +
    // Budi + Rudi di depan bengkel, papan BENGKEL, papan perkakas, ban),
    // MCU Pak Montir saat "kunci", ECU kunci 10 saat "tidak pernah
    // hilang" (motif hero, Poin 20), WS bengkel sudut lain saat
    // "padahal semua kunci lain selalu hilang".
    clock = 8;
    P.push(
      {
        who: 'montir', p: [22.5, 0, 4.2],
        talk: lf >= W('hook', 'kunci'),
        ...seq(lf, [[0, 'idle', 'neutral'], [W('hook', 'kunci'), 'idle', 'happy']]),
      },
      {who: 'youngman', p: [19.0, 0, 3.4], ...seq(lf, [[0, 'idle', 'neutral']])},
      {who: 'rudi', p: [25.0, 0, 7.0], ...seq(lf, [[0, 'idle', 'neutral']])},
      {who: 'koordinator', p: [26.5, 0, 4.5], ...seq(lf, [[0, 'idle', 'neutral']])},
      {who: 'woman', p: [-24.5, 0, 3.6], ...seq(lf, [[0, 'idle', 'neutral']])},
    );
  } else if (shot === 'tokoh') {
    // Z1 bengkel (pagi): MCU Pak Montir ("Kunci itu milik Pak
    // Montir"); MS Pak Montir + Budi saat "montir berkumis"; CU kunci
    // 10 saat "kampung".
    clock = 9;
    P.push(
      {
        who: 'montir', p: [22.5, 0, 4.2],
        talk: lf >= W('tokoh', 'Kunci'),
        ...seq(lf, [[0, 'idle', 'neutral'], [W('tokoh', 'Montir,'), 'idle', 'proud']]),
      },
      {who: 'youngman', p: [19.0, 0, 3.4], ...seq(lf, [[0, 'idle', 'neutral']])},
      {who: 'rudi', p: [25.0, 0, 7.0], ...seq(lf, [[0, 'idle', 'neutral']])},
      {who: 'koordinator', p: [26.5, 0, 4.5], ...seq(lf, [[0, 'idle', 'neutral']])},
      {who: 'woman', p: [-24.5, 0, 3.6], ...seq(lf, [[0, 'idle', 'neutral']])},
    );
  } else if (shot === 'korban1') {
    // Z2 -> Z1 (siang): WS travelling mengikuti Rudi berjalan dari
    // tepi jalan ke bengkel (1,9 m / 1,2 dtk, sampai pada
    // "kehilangan"); CU Rudi saat "kehilangan"; MCU OVER-SHOULDER
    // Rudi -> Pak Montir saat "baru" (pola Payung F10: pengamat 1,5 m
    // di barat subjek, kamera az -90 fov 22 — Rudi teleport ke
    // (21,0, 4,6) tepat pada cut F9->F10, key F9 dan F10 track: 0).
    clock = 11;
    const rudiP = walkP(23.6, 8.6, 23.0, 6.8, 0, W('korban1', 'kehilangan'), lf);
    const diBengkel = lf >= W('korban1', 'baru');
    P.push(
      {
        who: 'rudi', p: diBengkel ? [21.0, 0, 4.6] : rudiP,
        ...seq(lf, [
          [0, 'walk', 'neutral'],
          [W('korban1', 'kehilangan'), 'idle', 'worried'],
          [W('korban1', 'baru'), 'idle', 'shock'],
        ]),
        sweat: lf >= W('korban1', 'kehilangan'),
      },
      {
        who: 'montir', p: [22.5, 0, 4.2],
        ...seq(lf, [[0, 'idle', 'neutral'], [W('korban1', 'baru'), 'lookSide', 'neutral']]),
      },
      // REV gates v1: Budi di (19,0, 3,4) berdiri 0,5 m di samping kamera
      // over-shoulder F10 (18,5, 4,2) — kepalanya yang sangat dekat
      // terproyeksi sebagai elips raksasa menutupi wajah subjek (OCCL
      // false positive). Budi kini di sisi barat bengkel (17,5, 4,8),
      // di BELAKANG kamera F10 — checker melewatinya (dot < 0,2).
      {who: 'youngman', p: [17.5, 0, 4.8], ...seq(lf, [[0, 'idle', 'neutral']])},
      {who: 'koordinator', p: [26.5, 0, 4.5], ...seq(lf, [[0, 'idle', 'neutral']])},
      {who: 'woman', p: [-24.5, 0, 3.6], ...seq(lf, [[0, 'idle', 'neutral']])},
    );
  } else if (shot === 'korban2') {
    // Z2 -> Z1 (siang): MS travelling mengikuti Dodi berjalan dari
    // tepi jalan ke bengkel (1,85 m / 1,2 dtk, sampai pada
    // "sepuluhnya,"); CU Dodi saat "sepuluhnya,"; ECU slot 12 KOSONG
    // di papan saat "dipakai" (papan bukti, Poin 28 — kunci 12 Rudi
    // sudah hilang dari gantungannya).
    clock = 12;
    const dodiP = walkP(24.0, 8.0, 23.8, 6.2, 0, W('korban2', 'sepuluhnya,'), lf);
    P.push(
      {
        who: 'kid', p: dodiP,
        ...seq(lf, [
          [0, 'walk', 'neutral'],
          [W('korban2', 'sepuluhnya,'), 'idle', 'worried'],
          [W('korban2', 'dipakai'), 'idle', 'shock'],
        ]),
        sweat: lf >= W('korban2', 'sepuluhnya,'),
      },
      {who: 'rudi', p: [23.0, 0, 6.8], ...seq(lf, [[0, 'idle', 'worried']]), sweat: true},
      {
        who: 'montir', p: [22.5, 0, 4.2],
        ...seq(lf, [[0, 'idle', 'neutral'], [W('korban2', 'sepuluhnya,'), 'lookSide', 'neutral']]),
      },
      {who: 'youngman', p: [19.0, 0, 3.4], ...seq(lf, [[0, 'idle', 'neutral']])},
      {who: 'koordinator', p: [26.5, 0, 4.5], ...seq(lf, [[0, 'idle', 'neutral']])},
      {who: 'woman', p: [-24.5, 0, 3.6], ...seq(lf, [[0, 'idle', 'neutral']])},
    );
  } else if (shot === 'semua') {
    // Z1 bengkel (siang): WS semua montir kehilangan kunci, hanya
    // kunci Pak Montir yang ada; MCU Budi saat "hanya" (ia melirik
    // ke kunci — ia tahu rahasianya); CU kunci 10 saat "selalu".
    clock = 13;
    P.push(
      {
        who: 'montir', p: [22.5, 0, 4.2],
        talk: lf >= W('semua', 'Semua'),
        ...seq(lf, [[0, 'idle', 'neutral'], [W('semua', 'selalu'), 'idle', 'proud']]),
      },
      {
        who: 'youngman', p: [19.0, 0, 3.4],
        ...seq(lf, [[0, 'idle', 'neutral'], [W('semua', 'hanya'), 'lookSide', 'neutral']]),
      },
      {who: 'rudi', p: [23.0, 0, 6.8], ...seq(lf, [[0, 'idle', 'worried']]), sweat: true},
      {who: 'kid', p: [23.8, 0, 6.2], ...seq(lf, [[0, 'idle', 'worried']]), sweat: true},
      {who: 'koordinator', p: [26.5, 0, 4.5], ...seq(lf, [[0, 'idle', 'neutral']])},
      {who: 'woman', p: [-24.5, 0, 3.6], ...seq(lf, [[0, 'idle', 'neutral']])},
    );
  } else if (shot === 'selidik') {
    // Z3 -> Z1 (sore golden): WS warung gorengan (Bu Sari di gerobak,
    // mengamati ke timur — Z3 dikenalkan); Bu Sari "menyebrang ke
    // bengkel" di antara cut F17->F18 (teleport pada cut, pola
    // Payung F17->F18); MCU OVER-SHOULDER Bu Sari -> Budi saat
    // "mengamati" (pola Payung F18: pengamat 2,0 m di selatan subjek,
    // kamera az -30 fov 22, subjek WS supaya kamera jauh 12,7 m dan
    // pengamat masuk di tepi kanan frame); CU Bu Sari saat "menemukan"
    // (gaze cam).
    clock = 17;
    const diBengkel = lf >= W('selidik', 'mengamati');
    P.push(
      {
        who: 'woman', p: diBengkel ? [19.0, 0, 5.4] : [-24.5, 0, 3.6],
        ...seq(lf, [
          [0, 'idle', 'neutral'],
          [W('selidik', 'mengamati'), 'idle', 'suspicious'],
          [W('selidik', 'menemukan'), 'idle', 'determined'],
        ]),
        gaze: lf >= W('selidik', 'menemukan') ? 'cam' : undefined,
      },
      {
        who: 'youngman', p: [19.0, 0, 3.4],
        ...seq(lf, [[0, 'idle', 'neutral'], [W('selidik', 'mengamati'), 'lookSide', 'neutral']]),
      },
      {who: 'montir', p: [22.5, 0, 4.2], ...seq(lf, [[0, 'idle', 'neutral']])},
      {who: 'rudi', p: [23.0, 0, 6.8], ...seq(lf, [[0, 'idle', 'neutral']])},
      {who: 'kid', p: [23.8, 0, 6.2], ...seq(lf, [[0, 'idle', 'neutral']])},
      // REV gates v1: Pak Haji (26,5, 4,5) berdiri 0,15 m dari bidang
      // samping kamera CU Bu Sari F19 — kepalanya terproyeksi sebagai
      // elips raksasa menutupi frame (FGBLOCK 100% false positive; ia
      // 7,4 m dari kamera, 90° di luar frame). Pak Haji TIDAK ada di
      // beat selidik (ia sudah pulang) — ia kembali di penjelasan/end.
    );
  } else if (shot === 'temu') {
    // Z1 bengkel (MALAM, workshop/MOOD 0,85): EWS spektakel Budi
    // kecil di bawah atap bengkel besar + lampu kuning (Poin 23);
    // CU LOW-ANGLE Budi saat "magang" (el -2 — sudut ekstrem video
    // ini, Poin 24); ECU kunci 10 saat "mengembalikannya" (kunci
    // sudah kembali di gantungan — lerp tangan -> gantungan selesai
    // 6 frame sebelumnya); MCU Budi saat "setiap".
    // Kunci: lerp TANGAN_BUDI -> HOOK selama [W('temu','Budi'),
    // W('temu','mengembalikannya') - 6] (66 frame, 0,73 m/dtk).
    // Bu Sari mengintip dari tepi kanan bengkel (21,0, 5,0) — masuk
    // di tepi kanan EWS F20. Pak Montir/Rudi/Dodi/Pak Haji tidak ada
    // (sudah pulang — malam hari).
    clock = 21;
    const a = W('temu', 'Budi'), b = W('temu', 'mengembalikannya') - 6;
    const u = sm01(cl((lf - a) / (b - a), 0, 1));
    kunci = {p: [
      TANGAN_BUDI[0] + (HOOK[0] - TANGAN_BUDI[0]) * u,
      TANGAN_BUDI[1] + (HOOK[1] - TANGAN_BUDI[1]) * u,
      TANGAN_BUDI[2] + (HOOK[2] - TANGAN_BUDI[2]) * u,
    ]};
    P.push(
      {
        who: 'youngman', p: [19.0, 0, 3.4],
        talk: lf >= W('temu', 'Ternyata'),
        ...seq(lf, [
          [0, 'idle', 'neutral'],
          [W('temu', 'magang'), 'idle', 'worried'],
          [W('temu', 'mengembalikannya'), 'idle', 'happy'],
        ]),
      },
      {
        who: 'woman', p: [21.0, 0, 5.0],
        ...seq(lf, [[0, 'idle', 'suspicious'], [W('temu', 'Ternyata'), 'idle', 'determined']]),
      },
    );
  } else if (shot === 'penjelasan') {
    // Z1 bengkel (besok pagi): MCU Pak Montir menjelaskan "Yang
    // membuat kunci itu selalu ada"; CU Budi saat "tangan" (bangga —
    // tangannya yang rajin); MCU Pak Montir dari sisi lain saat
    // "rajin" (az -15 — rotasi sudut).
    clock = 8;
    P.push(
      {
        who: 'montir', p: [22.5, 0, 4.2], talk: true,
        ...seq(lf, [[0, 'idle', 'neutral'], [W('penjelasan', 'tangan'), 'idle', 'proud']]),
      },
      {
        who: 'youngman', p: [19.0, 0, 3.4],
        ...seq(lf, [[0, 'idle', 'neutral'], [W('penjelasan', 'tangan'), 'idle', 'proud'], [W('penjelasan', 'rajin'), 'idle', 'happy']]),
      },
      {who: 'woman', p: [21.0, 0, 5.0], ...seq(lf, [[0, 'idle', 'happy']])},
      // REV gates v2: Dodi (26,3, 5,0) masih 0,0–0,4 m dari bidang
      // samping kamera F24 (dz≈0) — proyeksinya tetap raksasa dan
      // FGBLOCK naik x26→x29. Dodi pindah ke strip utara meja kerja
      // (25,0, 2,0): dz F24 ≈ 3,2 m (di BELAKANG subjek, checker
      // melewatinya), di luar solid counter/ban/dinding.
      // Rudi tetap di (25,8, 2,5) — dz 2,39 > subjD−0,3, aman.
      {who: 'rudi', p: [25.8, 0, 2.5], ...seq(lf, [[0, 'idle', 'happy']])},
      {who: 'kid', p: [25.0, 0, 2.0], ...seq(lf, [[0, 'idle', 'happy']])},
      // REV gates v3: Pak Haji (26,5, 4,5) 0,28 m dari bidang samping
      // kamera F24 — proyeksinya raksasa, FGBLOCK x18 di f1366-1400
      // (artefak yang sama). Pak Haji TIDAK ada di beat penjelasan
      // (ia sudah pulang); ia kembali di busur end.
    );
  } else if (shot === 'end') {
    // Z4 -> Z1 (besok pagi): MS Budi di halaman rumahnya, mencari
    // kunci (lookSide, confused) saat "Besoknya Budi yang kehilangan
    // kunci"; ECU kunci 10 di gantungan saat "Pak" (Pak Montir yang
    // mengembalikannya — kunci sudah di tempatnya); FS grup 6 orang
    // saat "dan" (Budi teleport halaman -> bengkel tepat pada cut
    // F28->F29, key F28 dan F29 track: 0); CU Budi tersenyum ke
    // kamera saat "sambil" (penutup, pola Payung).
    // Grup SATU BUSUR DANGKAL (z 4,6..5,0, tanpa yang berdiri di
    // depan subjek CU): Pak Haji + Bu Sari + Montir + Budi + Dodi +
    // Rudi (pola Payung end — FGBLOCK 74-100% bila ada yang di depan
    // subjek CU).
    clock = 8;
    const diBengkel = lf >= W('end', 'dan');
    P.push(
      {
        who: 'youngman', p: diBengkel ? [24.0, 0, 4.6] : [-11.0, 0, 6.5],
        gaze: diBengkel ? 'cam' : undefined,
        ...seq(lf, [
          [0, 'idle', 'neutral'],
          [W('end', 'kehilangan'), 'lookSide', 'confused'],
          [W('end', 'dan'), 'idle', 'happy'],
        ]),
      },
      {who: 'montir', p: [22.5, 0, 4.6], gaze: 'cam', ...seq(lf, [[0, 'idle', 'happy']])},
      {who: 'woman', p: [21.0, 0, 4.8], gaze: 'cam', ...seq(lf, [[0, 'idle', 'happy']])},
      {who: 'kid', p: [25.0, 0, 4.8], gaze: 'cam', ...seq(lf, [[0, 'idle', 'happy']])},
      {who: 'rudi', p: [25.8, 0, 5.0], gaze: 'cam', ...seq(lf, [[0, 'idle', 'happy']])},
      {who: 'koordinator', p: [19.5, 0, 5.0], gaze: 'cam', ...seq(lf, [[0, 'idle', 'happy']])},
    );
  }

  autoGaze(P, Mt);
  return {
    people: P,
    carts: [],
    extra: [],
    cars: K,
    meters: Mt,
    things: {},
    clock,
    nStoryCars: K.length,
    kunci,
  };
}
