// Kamera layar judul: astronotnya kelihatan dari belakang, ngadep Bumi.
// Dihitung mundur: maunya Bumi dan astronotnya ada di mana di layar, jadi kameranya harus di mana. Tanpa gambar.
import { clamp } from './rules.js';

const D = Math.PI / 180,
  TALL = 1.9, // tinggi astronot
  SPAN = 0.48; // lebarnya dibanding tingginya

// text, card: kotak [kiri, atas, kanan, bawah] di layar. earth: { az, el }. spot: { x, y, z } kakinya. floor: (x, z) -> tinggi tanah
// balikin kameranya, sama kotak astronotnya di layar. shift: titik tengah lensa digeser ke bawah segini piksel
export function frameTitle({ W, H, fov, text, card, earth, spot, floor }) {
  let foot, tall, x, ex;
  if (W < H) {
    // HP berdiri: di kanan tulisan, di atas kartu
    foot = card[1] - 9;
    tall = Math.min(H * 0.335, foot - 40, (W - text[2] - 12) / SPAN);
    x = W - 7 - (tall * SPAN) / 2 + tall * 0.04; // badannya condong ke Bumi, jadi kakinya agak ke kanan
    ex = W * 0.38;
  } else if (H <= 480) {
    // HP miring: di antara tulisan dan kartu
    foot = H * 0.95;
    tall = Math.min(H * 0.52, (card[0] - text[2] - 12) / SPAN);
    x = (text[2] + card[0]) / 2;
    ex = W * 0.27;
  } else {
    foot = H * 0.91;
    tall = Math.min(H * 0.44, (W - card[2] - 24) / SPAN);
    x = Math.min(W - 12 - (tall * SPAN) / 2, card[2] + W * 0.06 + (tall * SPAN) / 2);
    ex = W * 0.45;
  }
  const wide = H / 2 / Math.tan((fov / 2) * D),
    out = {
      x: 0,
      y: 0,
      z: 0,
      yaw: 0,
      pitch: 0,
      roll: 0,
      fov,
      shift: 0,
      box: [x - (tall * SPAN) / 2, foot - tall, x + (tall * SPAN) / 2, foot],
    };
  // F: panjang lensa dalam piksel, ey: Bumi di ketinggian mana. Balikin tinggi kamera dari tanah
  const aim = (F, ey) => {
    const mid = ey + 0.55 * (foot - ey),
      X = (ex - W / 2) / F,
      Y = (mid - ey) / F,
      p = Math.asin(clamp((Math.sin(earth.el * D) * Math.hypot(1, X, Y)) / Math.hypot(1, Y), -1, 1)) - Math.atan(Y),
      yaw = earth.az * D - Math.atan2(X, Math.cos(p) - Y * Math.sin(p)),
      right = (x - W / 2) / F,
      down = (mid - foot) / F,
      t = (TALL * (Math.cos(p) - Math.sin(p) * (down + tall / F)) * F) / tall,
      ahead = t * (Math.cos(p) - down * Math.sin(p));
    out.x = spot.x - ahead * Math.sin(yaw) - t * right * Math.cos(yaw);
    out.z = spot.z + ahead * Math.cos(yaw) - t * right * Math.sin(yaw);
    out.y = spot.y - t * (down * Math.cos(p) + Math.sin(p));
    out.yaw = yaw / D;
    out.pitch = p / D;
    out.fov = (2 * Math.atan(H / 2 / F)) / D;
    out.shift = mid - H / 2;
    return out.y - floor(out.x, out.z);
  };
  const top = Math.max(32, H * 0.068),
    LOW = 0.34,
    HIGH = 1.45;
  // setengah-setengah sampai ketemu
  const find = (a, b, ok) => {
    for (let i = 0; i < 18; i++) {
      const m = (a + b) / 2;
      if (ok(m)) a = m;
      else b = m;
    }
    ok(a);
  };
  if (aim(wide, top) < LOW) find(wide * 0.3, wide, (F) => aim(F, top) >= LOW);
  else if (aim(wide, top) > HIGH) find(top, Math.max(top, text[1] - 34), (ey) => aim(wide, ey) > HIGH);
  return out;
}
