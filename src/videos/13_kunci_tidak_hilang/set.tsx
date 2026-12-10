// Set & hero props for "Kunci Pas yang Tidak Pernah Hilang" (10 Des 2026)
// 1 dunia: bengkel motor kampung (KampungWorld, fasad "BENGKEL" oranye
// + warung "GORENGAN" kuning).
// NEW props (story-local, bergaya kit — primitif + warna datar):
//   WrenchProp   — kunci pas hero CHUNKY: rahang terbuka (cakram +
//                  2 prong menyebar) + gagang baja + angka "10"
//                  terukir di pelat gagang + cincin bawah. Dipakai
//                  hero 10 (gantungan papan), deco 8 dan 14.
//   Slot12       — slot 12 KOSONG di papan: pelat garis putus + "12"
//                  + gantungan kosong (papan bukti, Poin 28).
//   Hooks        — gantungan kecil di papan perkakas.
//   GerobakGorengan — gerobak Bu Sari Z3: badan kayu + kanopi oranye
//                  + wajan + tumpukan gorengan + papan "GORENGAN
//                  Rp1.000" + asap naik (loop dari f) + 2 roda.
//   MejaGorengan — meja kecil + nampan gorengan di samping gerobak.
//   ScooterRepair — skuter merah di dalam bengkel (yang diperbaiki)
//                  + noda oli di bawahnya.
//   BengkelFloor — bidang aspal berminyak di lantai bengkel (Poin 35).
//   OilStains    — noda oli di jalan depan bengkel (Z2).
//   BengkelLamp  — lampu gantung kuning di dalam bengkel (malam temu).
//   PagarBambu + Tree + Jemuran — halaman rumah Budi Z4.
// Reused: <KampungWorld>, kit <Bengkel> pointLight hangat + lampu bar,
// kit <Warung> pointLight + 11 bohlam fasad.
// Zona: Z1 bengkel, Z2 jalan depan bengkel, Z3 warung gorengan,
// Z4 halaman rumah Budi.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {KampungWorld, Scooter} from '../../engine/kits/spbu/spbu';
import {drawWood, drawAsphalt} from '../../engine/look/draw';
import type {Stage} from './stage';

export const AUDIO: {voice: string | null; bed: string | null} = {voice: null, bed: null};
export const useSetData = () => null;

type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

// ---- pelat angka kunci ("10" / "8" / "14") — font tetap, tanpa loop shrink ----
// CATATAN (pola Termometer): signTex() dengan loop shrink font diduga
// bermasalah untuk label; labelTex memakai font tetap seperti
// posterTex/queueTex yang terbukti merender teks.
const numTexCache = new Map<string, THREE.Texture>();
const numTex = (num: string) => {
  if (!numTexCache.has(num)) {
    const c = document.createElement('canvas');
    c.width = 128; c.height = 96;
    const g = c.getContext('2d')!;
    g.fillStyle = '#8a8f96'; g.fillRect(0, 0, 128, 96);
    g.strokeStyle = '#5a5e64'; g.lineWidth = 6; g.strokeRect(4, 4, 120, 88);
    g.fillStyle = '#241726'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.font = '900 62px "Archivo Black", Impact, sans-serif';
    g.fillText(num, 64, 52);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
    numTexCache.set(num, t);
  }
  return numTexCache.get(num)!;
};

// ---- pelat slot 12 kosong (garis putus + "12") ----
let slotTexCache: THREE.Texture | null = null;
const slotTex = () => {
  if (slotTexCache) return slotTexCache;
  const c = document.createElement('canvas');
  c.width = 256; c.height = 192;
  const g = c.getContext('2d')!;
  g.fillStyle = '#e8e0c8'; g.fillRect(0, 0, 256, 192);
  g.strokeStyle = '#b2391f'; g.lineWidth = 8; g.setLineDash([18, 12]);
  g.strokeRect(14, 14, 228, 164);
  g.setLineDash([]);
  g.fillStyle = '#b2391f'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = '900 92px "Archivo Black", Impact, sans-serif';
  g.fillText('12', 128, 96);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  slotTexCache = t;
  return t;
};

// ---- papan gerobak "GORENGAN Rp1.000" ----
let gorenganTexCache: THREE.Texture | null = null;
const gorenganTex = () => {
  if (gorenganTexCache) return gorenganTexCache;
  const c = document.createElement('canvas');
  c.width = 512; c.height = 160;
  const g = c.getContext('2d')!;
  g.fillStyle = '#facc15'; g.fillRect(0, 0, 512, 160);
  g.strokeStyle = '#241726'; g.lineWidth = 8; g.strokeRect(6, 6, 500, 148);
  g.fillStyle = '#241726'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = '900 62px "Archivo Black", Impact, sans-serif';
  g.fillText('GORENGAN', 256, 58);
  g.font = '900 44px "Archivo Black", Impact, sans-serif';
  g.fillText('Rp1.000', 256, 122);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  gorenganTexCache = t;
  return t;
};

// ---- tekstur kayu + aspal berminyak (cache, pola store.tsx) ----
const woodCache = new Map<string, THREE.Texture>();
const woodTex = (base: string, seed: number) => {
  const k = base + seed;
  if (!woodCache.has(k)) { const t = drawWood(base, {planks: 5, seed}); t.repeat.set(2, 1); woodCache.set(k, t); }
  return woodCache.get(k)!;
};
let oilyTex: THREE.Texture | null = null;
const oilyFloor = () => {
  if (!oilyTex) { oilyTex = drawAsphalt('#4a4a52'); oilyTex.repeat.set(3, 2); }
  return oilyTex;
};

// ---- kunci pas hero (asal di BAWAH kunci, y 0..0,31, menghadap +z) ----
// Rahang: cakram r 0,05 (y 0,245) + 2 prong menyebar (y 0,285) —
// bukaan rahang ~0,075 di ujung. Gagang: kotak 0,035 x 0,20.
// Pelat angka di gagang (y 0,13, z +0,008). Cincin bawah (torus
// y 0,035). Baja #9aa0a6 metalness 0,6.
const WrenchProp: React.FC<{p: [number, number, number]; num: string; s?: number}> = ({p, num, s = 1}) => (
  <group position={p} scale={s} name={`kunci_${num}_1000`}>
    {/* cincin bawah */}
    <mesh position={[0, 0.035, 0]} castShadow>
      <torusGeometry args={[0.026, 0.011, 8, 20]} />
      <meshStandardMaterial color="#9aa0a6" metalness={0.6} roughness={0.35} />
    </mesh>
    {/* gagang */}
    <mesh position={[0, 0.13, 0]} castShadow>
      <boxGeometry args={[0.035, 0.2, 0.012]} />
      <meshStandardMaterial color="#9aa0a6" metalness={0.6} roughness={0.35} />
    </mesh>
    {/* pelat angka "10" di gagang */}
    <mesh position={[0, 0.13, 0.008]}>
      <planeGeometry args={[0.05, 0.037]} />
      <meshStandardMaterial map={numTex(num)} roughness={0.5} metalness={0.2} />
    </mesh>
    {/* cakram rahang */}
    <mesh position={[0, 0.245, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
      <cylinderGeometry args={[0.05, 0.05, 0.012, 20]} />
      <meshStandardMaterial color="#9aa0a6" metalness={0.6} roughness={0.35} />
    </mesh>
    {/* 2 prong rahang menyebar */}
    <mesh position={[-0.028, 0.285, 0]} rotation={[0, 0, 0.35]} castShadow>
      <boxGeometry args={[0.014, 0.055, 0.012]} />
      <meshStandardMaterial color="#9aa0a6" metalness={0.6} roughness={0.35} />
    </mesh>
    <mesh position={[0.028, 0.285, 0]} rotation={[0, 0, -0.35]} castShadow>
      <boxGeometry args={[0.014, 0.055, 0.012]} />
      <meshStandardMaterial color="#9aa0a6" metalness={0.6} roughness={0.35} />
    </mesh>
  </group>
);

// ---- slot 12 kosong di papan perkakas ----
const Slot12: React.FC = () => (
  <group name="slot_12_kosong_1000">
    <mesh position={[19.6, 1.35, 1.685]}>
      <planeGeometry args={[0.16, 0.12]} />
      <meshStandardMaterial map={slotTex()} roughness={0.7} />
    </mesh>
    {/* gantungan kosong */}
    <mesh position={[19.6, 1.47, 1.66]} rotation={[Math.PI / 2, 0, 0]}>
      <cylinderGeometry args={[0.008, 0.008, 0.09, 6]} />
      <meshStandardMaterial color="#5a5e64" metalness={0.6} roughness={0.4} />
    </mesh>
  </group>
);

// ---- gantungan kunci di papan perkakas (x 17,55 / 18,2 / 20,35) ----
const Hooks: React.FC = () => (
  <group name="gantungan_kunci_1000">
    {[17.55, 18.2, 20.35].map((x, i) => (
      <mesh key={i} position={[x, 1.47, 1.66]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.008, 0.008, 0.09, 6]} />
        <meshStandardMaterial color="#5a5e64" metalness={0.6} roughness={0.4} />
      </mesh>
    ))}
  </group>
);

// ---- gerobak gorengan Bu Sari Z3 (-23,0, 3,0) ----
const GerobakGorengan: React.FC<{f: number}> = ({f}) => (
  <group name="gerobak_gorengan_1000">
    {/* badan kayu */}
    <mesh position={[-23.0, 0.65, 3.0]} castShadow>
      <boxGeometry args={[1.6, 0.7, 0.8]} />
      <meshStandardMaterial map={woodTex('#8a5a32', 11)} roughness={0.7} />
    </mesh>
    {/* meja atas */}
    <mesh position={[-23.0, 1.02, 3.0]} castShadow>
      <boxGeometry args={[1.7, 0.06, 0.9]} />
      <meshStandardMaterial map={woodTex('#a8683a', 12)} roughness={0.7} />
    </mesh>
    {/* 4 tiang kanopi */}
    {[[-23.7, 2.65], [-22.3, 2.65], [-23.7, 3.35], [-22.3, 3.35]].map(([x, z], i) => (
      <mesh key={i} position={[x, 1.45, z]}>
        <cylinderGeometry args={[0.02, 0.02, 0.9, 6]} />
        <meshStandardMaterial color="#6b4a32" roughness={0.8} />
      </mesh>
    ))}
    {/* kanopi oranye */}
    <mesh position={[-23.0, 1.92, 3.0]} castShadow>
      <boxGeometry args={[1.8, 0.05, 1.0]} />
      <meshStandardMaterial color="#ea580c" roughness={0.6} />
    </mesh>
    {/* 2 roda */}
    {[[-23.8, 3.0], [-22.2, 3.0]].map(([x, z], i) => (
      <mesh key={i} position={[x, 0.25, z]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.25, 0.25, 0.06, 14]} />
        <meshStandardMaterial color="#26222a" roughness={0.8} />
      </mesh>
    ))}
    {/* wajan di atas meja */}
    <mesh position={[-23.4, 1.08, 3.0]} castShadow>
      <cylinderGeometry args={[0.22, 0.18, 0.08, 14]} />
      <meshStandardMaterial color="#26222a" roughness={0.5} metalness={0.3} />
    </mesh>
    {/* tumpukan gorengan */}
    {[[-22.6, 1.08, 2.85], [-22.55, 1.08, 3.1], [-22.65, 1.14, 3.0]].map(([x, y, z], i) => (
      <mesh key={i} position={[x, y, z]} castShadow>
        <sphereGeometry args={[0.05, 8, 6]} />
        <meshStandardMaterial color="#d8a040" roughness={0.7} />
      </mesh>
    ))}
    {/* papan GORENGAN Rp1.000 di depan gerobak */}
    <mesh position={[-23.0, 1.35, 3.42]}>
      <planeGeometry args={[0.9, 0.28]} />
      <meshStandardMaterial map={gorenganTex()} roughness={0.7} />
    </mesh>
    {/* asap naik dari wajan (loop dari f — tanpa sistem partikel) */}
    {Array.from({length: 3}, (_, i) => {
      const u = (f * 0.02 + i * 0.33) % 1;
      return (
        <mesh key={i} position={[-23.4 + Math.sin(f * 0.05 + i * 2) * 0.05, 1.3 + u * 0.6, 3.0]}>
          <sphereGeometry args={[0.05 + u * 0.03, 8, 6]} />
          <meshBasicMaterial color="#d8d8d8" transparent opacity={0.5 * (1 - u)} />
        </mesh>
      );
    })}
  </group>
);

// ---- meja kecil + nampan gorengan di samping gerobak ----
const MejaGorengan: React.FC = () => (
  <group name="meja_gorengan_1000">
    <mesh position={[-21.2, 0.75, 3.3]} castShadow>
      <boxGeometry args={[0.8, 0.06, 0.6]} />
      <meshStandardMaterial map={woodTex('#8a5a32', 13)} roughness={0.7} />
    </mesh>
    {[[-21.55, 3.05], [-20.85, 3.05], [-21.55, 3.55], [-20.85, 3.55]].map(([x, z], i) => (
      <mesh key={i} position={[x, 0.37, z]}>
        <boxGeometry args={[0.05, 0.74, 0.05]} />
        <meshStandardMaterial color="#6b4a32" roughness={0.8} />
      </mesh>
    ))}
    <mesh position={[-21.2, 0.8, 3.3]} castShadow>
      <boxGeometry args={[0.5, 0.04, 0.35]} />
      <meshStandardMaterial color="#c9a86a" roughness={0.6} />
    </mesh>
    {[[-21.3, 0.84, 3.2], [-21.1, 0.84, 3.35], [-21.2, 0.88, 3.28]].map(([x, y, z], i) => (
      <mesh key={i} position={[x, y, z]}>
        <sphereGeometry args={[0.045, 8, 6]} />
        <meshStandardMaterial color="#d8a040" roughness={0.7} />
      </mesh>
    ))}
  </group>
);

// ---- skuter reparasi di dalam bengkel + noda oli ----
const ScooterRepair: React.FC = () => (
  <group name="skuter_reparasi_1000">
    <Scooter c={{p: [27.0, 0, 4.2], ry: 0.6, col: '#c8432a', box: '#2f8a50', fuel: 0.7}} />
    <mesh position={[27.0, 0.012, 4.2]} rotation={[-Math.PI / 2, 0, 0]}>
      <circleGeometry args={[0.5, 20]} />
      <meshStandardMaterial color="#1b1c24" transparent opacity={0.5} roughness={0.2} />
    </mesh>
  </group>
);

// ---- lantai bengkel berminyak + noda oli jalan ----
const OilyFloors: React.FC = () => (
  <group name="lantai_berminyak_1000">
    {/* bidang aspal berminyak di lantai bengkel (di atas trotoar kit) */}
    <mesh position={[22, 0.012, 4.0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
      <planeGeometry args={[7, 3.5]} />
      <meshStandardMaterial map={oilyFloor()} transparent opacity={0.55} roughness={0.25} metalness={0.1} />
    </mesh>
    {/* noda oli di jalan depan bengkel */}
    <mesh position={[20, 0.011, 13.5]} rotation={[-Math.PI / 2, 0, 0]} scale={[1.4, 0.8, 1]}>
      <circleGeometry args={[0.5, 20]} />
      <meshStandardMaterial color="#1b1c24" transparent opacity={0.45} roughness={0.2} />
    </mesh>
    <mesh position={[26, 0.011, 15.2]} rotation={[-Math.PI / 2, 0, 0]} scale={[1.0, 0.7, 1]}>
      <circleGeometry args={[0.5, 20]} />
      <meshStandardMaterial color="#1b1c24" transparent opacity={0.45} roughness={0.2} />
    </mesh>
  </group>
);

// ---- lampu gantung kuning di dalam bengkel (malam temu) ----
const BengkelLamp: React.FC = () => (
  <group name="lampu_bengkel_1000">
    <mesh position={[19.0, 3.05, 3.0]}>
      <cylinderGeometry args={[0.012, 0.012, 0.9, 6]} />
      <meshStandardMaterial color="#2b2b2b" roughness={0.6} />
    </mesh>
    <mesh position={[19.0, 2.6, 3.0]}>
      <sphereGeometry args={[0.06, 10, 8]} />
      <meshStandardMaterial color="#facc15" emissive="#facc15" emissiveIntensity={1.6} roughness={0.3} />
    </mesh>
  </group>
);

// ---- halaman rumah Budi Z4: pagar bambu + pohon + jemuran ----
const HalamanBudi: React.FC = () => (
  <group name="halaman_budi_1000">
    {/* pagar bambu (x -14..-8, z 4,0) */}
    {Array.from({length: 13}, (_, i) => (
      <mesh key={i} position={[-14 + i * 0.5, 0.8, 4.0]} castShadow>
        <cylinderGeometry args={[0.03, 0.03, 1.6, 6]} />
        <meshStandardMaterial color="#c9a86a" roughness={0.8} />
      </mesh>
    ))}
    {[[0.6], [1.2]].map(([y], i) => (
      <mesh key={i} position={[-11, y, 4.0]}>
        <boxGeometry args={[6, 0.05, 0.05]} />
        <meshStandardMaterial color="#a8844a" roughness={0.8} />
      </mesh>
    ))}
    {/* pohon di sisi timur halaman */}
    <group position={[-8.5, 0, 4.5]} scale={1.3}>
      <mesh position={[0, 0.9, 0]} castShadow>
        <cylinderGeometry args={[0.14, 0.18, 1.8, 8]} />
        <meshStandardMaterial color="#6b4a32" roughness={0.8} />
      </mesh>
      <mesh position={[0, 2.5, 0]} castShadow>
        <sphereGeometry args={[1.0, 12, 10]} />
        <meshStandardMaterial color="#2f6b2f" roughness={0.8} />
      </mesh>
      <mesh position={[0.45, 2.1, 0.2]} castShadow>
        <sphereGeometry args={[0.7, 10, 8]} />
        <meshStandardMaterial color="#3f7d3a" roughness={0.8} />
      </mesh>
      <mesh position={[-0.4, 2.2, -0.1]} castShadow>
        <sphereGeometry args={[0.7, 10, 8]} />
        <meshStandardMaterial color="#3f7d3a" roughness={0.8} />
      </mesh>
    </group>
    {/* jemuran: 2 tiang + tali + 2 kain (di belakang Budi, z 5,0) */}
    {[[-12.5, 5.0], [-9.5, 5.0]].map(([x, z], i) => (
      <mesh key={i} position={[x, 0.9, z]} castShadow>
        <cylinderGeometry args={[0.025, 0.025, 1.8, 6]} />
        <meshStandardMaterial color="#6b4a32" roughness={0.8} />
      </mesh>
    ))}
    <mesh position={[-11, 1.7, 5.0]}>
      <boxGeometry args={[3.0, 0.02, 0.02]} />
      <meshStandardMaterial color="#2b2b2b" roughness={0.6} />
    </mesh>
    <mesh position={[-11.8, 1.35, 5.0]}>
      <planeGeometry args={[0.5, 0.7]} />
      <meshStandardMaterial color="#d0532f" roughness={0.8} side={THREE.DoubleSide} />
    </mesh>
    <mesh position={[-10.2, 1.35, 5.0]}>
      <planeGeometry args={[0.5, 0.7]} />
      <meshStandardMaterial color="#3f9a8c" roughness={0.8} side={THREE.DoubleSide} />
    </mesh>
  </group>
);

export const SetBefore: React.FC<P> = ({f, st, cam}) => (
  <>
    <KampungWorld warung="GORENGAN" bengkel="BENGKEL" bengkelBg="#ea580c" />
    {/* Z1 bengkel */}
    <WrenchProp p={st.kunci.p} num="10" />
    <WrenchProp p={[17.55, 1.2, 1.7]} num="8" s={0.85} />
    <WrenchProp p={[20.35, 1.18, 1.7]} num="14" s={1.15} />
    <Slot12 />
    <Hooks />
    <ScooterRepair />
    <OilyFloors />
    <BengkelLamp />
    {/* Z3 warung gorengan Bu Sari */}
    <GerobakGorengan f={f} />
    <MejaGorengan />
    {/* Z4 halaman rumah Budi */}
    <HalamanBudi />
  </>
);

export const SetAfter: React.FC<P> = () => null;
