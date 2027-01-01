// Satu angka per perpindahan, ngejar tujuannya kayak ditarik pegas. Dipencet lagi di tengah jalan: tinggal ganti tujuan, lajunya nerusin.
// Nggak ada gambar di sini, jadi bisa dites pakai node.
export const KAKU = 7; // makin gede makin cepat. 7: berhenti sebelum 1,5 detik
export const pegas = (x = 0) => ({ x, v: 0, to: x });
export function tarik(p, dt, w = KAKU) {
  // jawaban pasti dari pegas yang pas redamannya, jadi hasilnya sama di 30, 60, atau 120 gambar per detik
  const a = p.x - p.to,
    b = p.v + w * a,
    e = Math.exp(-w * dt);
  p.x = p.to + (a + b * dt) * e;
  p.v = (p.v - w * b * dt) * e;
  if (p.x < 0 || p.x > 1) ((p.x = Math.min(1, Math.max(0, p.x))), (p.v = 0)); // nggak pernah kelewatan
  if (Math.abs(p.x - p.to) < 4e-4 && Math.abs(p.v) < 0.02) ((p.x = p.to), (p.v = 0));
  return p.x;
}
