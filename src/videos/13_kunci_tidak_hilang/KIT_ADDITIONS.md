# KIT_ADDITIONS — Kunci Pas yang Tidak Pernah Hilang (stok #9, 10 Des 2026)

Story `13_kunci_tidak_hilang`. Naskah final 132 kata, 9 beat, 55,47 dtk,
1.665 frame @30 fps, pace 2,38 kata/dtk. Gaya A long-take + snap cut,
30 framing, 7/7 ukuran (ECU 4, CU 8, MCU 8, MS 3, FS 1, WS 5, EWS 1),
push 43%, 0 whip (gaya A). Suara rencana: C (ditunda).

## Penyimpangan dari konsep (WAJIB dicatat — preseden Termometer/Payung)

1. **Naskah draf konsep 129 kata → naskah final 132 kata.** Hitung ulang
   draf konsep: 115 kata (bukan 129). Supaya masuk rentang tugas
   125–140 kata dan semua kata tercakup pasangan CAPS 2 kata (131 kata
   ganjil menyisakan 1 kata tanpa caption), draf diperpanjang 17 kata
   tanpa mengubah cerita: "berkumis" + "ini" (tokoh), "saja" + "sore"
   (korban1), "di rumah sendiri" (korban2), "di bengkel" + "sendiri"
   (semua), "setiap sore" (selidik), "diam-diam" (temu), "sendiri"
   (penjelasan), "lebar sambil mengangguk" (end). Lihat `script.txt` +
   `timeline.ts` (dihitung skrip Python, bukan manual).
2. **Pak Haji = rig `koordinator`, BUKAN `shopper`.** Rig bank `shopper`
   adalah perempuan (rambut bob, dress biru, cloche merah) — tidak bisa
   dipakai sebagai "Pak Haji" (pria berpeci). Keputusan: figuran
   pelanggan pria memakai rig `koordinator` (suit navy, kumis) sebagai
   "Pak Haji". Nama peran di naskah tidak berubah.
3. **Kostum Budi dan Bu Sari mengikuti rig bank (engine tidak disentuh).**
   Konsep menulis Budi "kaos abu, topi terbalik" dan Bu Sari "dress hijau,
   kerudung" — rig bank `youngman` adalah rompi kuning + boater, dan
   `woman` adalah dress merah + cloche teal. Kostum tetap beda dari video
   sebelumnya (kuning/boater Budi, merah/cloche Bu Sari vs teal
   youngwoman Payung) — identitas visual tetap terjaga.
4. **ECU F22 tidak menunjukkan tangan Budi menggenggam kunci secara
   harfiah.** Engine tidak punya pose genggam untuk prop kecil. Yang
   ditunjukkan: kunci BERPINDAH dari tangan Budi ke gantungan selama
   temu (lerp 66 frame, tiba 6 frame sebelum kata "mengembalikannya"),
   lalu ECU kunci di gantungan. Urutan F20 (Budi di papan, kunci di
   tangan) → F22 (kunci di gantungan) yang bercerita.

## Dunia & zona (KampungWorld, TIDAK ubah engine)

- Fasad warung = "GORENGAN" (papan kit, fg kuning #facc15), bengkel =
  "BENGKEL" bg oranye #ea580c (papan kit di z 5,52 y 3,0).
- Z1 bengkel: papan perkakas kit (z 1,62) + 3 kunci 3D + slot 12 kosong
  + meja kerja biru kit + ban menumpuk kit + skuter reparasi merah
  (kit Scooter) + noda oli + lantai aspal berminyak + lampu gantung
  kuning (19,0, 2,6, 3,0).
- Z2 jalan depan bengkel: aspal kit + 2 noda oli + garis putus kit.
- Z3 warung gorengan Bu Sari: gerobak kayu + kanopi oranye + wajan +
  tumpukan gorengan + papan "GORENGAN Rp1.000" + asap naik (loop dari
  f) + meja kecil + nampan gorengan.
- Z4 halaman rumah Budi: pagar bambu (x -14..-8, z 4,0) + pohon +
  jemuran (2 kain merah/teal di z 5,0).
- Malam temu: engine TIDAK punya TOD malam penuh — malam pakai
  `workshop` + MOOD 0,85 (pola Koran), lampu bengkel + pointLight kit
  menyala. Langit biru SKY_V5 tetap tampil di wide (batas engine).

## Kunci pas 10 hero (Poin 36 — ECU >= 40%)

- CHUNKY: rahang lebar 0,10 m (cakram + 2 prong menyebar, bukaan
  ~0,075 m) + gagang 0,035 m + cincin bawah + angka "10" di pelat
  gagang (0,05 m). Panjang total 0,31 m. Baja #9aa0a6 metalness 0,6.
- Rect ECU khusus [0,07, 0,125, 0,05] (kotak 0,14 x 0,25 m) → kamera
  d ~0,53 m → rahang ~46% lebar frame, angka "10" ~23% lebar frame.
- Rect normal CU [0,09, 0,18, 0,06] (kotak 0,18 x 0,36 m) — kunci
  utuh + konteks papan.
- Kunci 8 (s 0,85) di (17,55, 1,20) dan kunci 14 (s 1,15) di (20,35,
  1,18) sebagai deco papan — TIDAK pernah jadi subjek ECU.
- Slot 12 kosong: pelat garis putus + "12" (0,16 x 0,12 m) di
  (19,6, 1,35, 1,70) + gantungan kosong. Rect ECU [0,09, 0,08, 0,05].
- State `kunci.p` di stage: gantungan (18,2, 1,18, 1,70) selama
  hook–penjelasan + end; di temu lerp tangan Budi (19,0, 0,95, 3,3)
  -> gantungan selama [W('temu','Budi'), W('temu','mengembalikannya')
  - 6] (66 frame, 0,73 m/dtk, sm01).

## Teleport & track: 0 (temuan Termometer)

- Rudi teleport (23,0, 6,8) -> (21,0, 4,6) tepat pada cut F9->F10
  (kata "baru", korban1) — key F9 DAN F10 memakai `track: 0`.
- Bu Sari teleport warung (-24,5, 3,6) -> bengkel (19,0, 5,4) tepat
  pada cut F17->F18 (kata "mengamati", selidik) — key F17 DAN F18
  memakai `track: 0` (pola Payung F17->F18).
- Budi teleport halaman (-11,0, 6,5) -> bengkel (24,0, 4,6) tepat
  pada cut F28->F29 (kata "dan", end) — key F28 DAN F29 memakai
  `track: 0`.
- Kunci selesai bergerak ke gantungan 6 frame sebelum key F22 —
  key F22 memakai `track: 0` (tanpa smoothing).
- Key lain memakai `track: 2`; semua key memakai `smooth: 0`.

## Jalan (walkP — kecepatan dijaga ~1,2-1,9 m/dtk)

- Rudi: (23,6, 8,6) -> (23,0, 6,8), 1,9 m / 1,2 dtk, sampai pada
  "kehilangan" (korban1). Act walk->idle tepat saat jalan selesai.
- Dodi: (24,0, 8,0) -> (23,8, 6,2), 1,85 m / 1,2 dtk, sampai pada
  "sepuluhnya," (korban2). Act walk->idle tepat saat jalan selesai.

## Over-shoulder (pola Payung, diverifikasi still)

- F10 (korban1): subjek Pak Montir, pengamat Rudi 1,5 m di baratnya,
  kamera az -90 fov 22 (TELE). EDGE warning EXPECTED.
- F18 (selidik): subjek Budi (ORANG, bukan prop), pengamat Bu Sari
  2,0 m di selatan Budi, kamera az -30 fov 22. Ukuran WS (bukan MCU)
  supaya kamera jauh ~12,7 m dan pengamat masuk di tepi kanan frame
  — MCU fov 22 hanya ~4 m, pengamat akan di luar frame. EDGE warning
  EXPECTED.

## Hasil gates / test render / still (diisi setelah verifikasi)

- (diisi setelah tsc + gates + test render + baca still)
