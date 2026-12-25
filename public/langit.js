// Mare Crisium 17 LU 62 BT, dua keadaan. Dihitung dari posisi Bumi, Bulan, dan Matahari (alat/langit.mjs). x timur, y atas, z selatan.
// axis: arah kutub utara Bumi, lon0: arah titik khatulistiwa di bujur 0, deg: lebar Bumi di langit, frame: J2000 ke x, y, z
export const TIMES = {
  // ada Matahari: 17 Agustus 2045 jam 08.30 UTC
  siang: {
    sun: [0.88044, 0.45312, 0.1397],
    earth: [-0.81482, 0.57618, 0.06384],
    axis: [0.06096, 0.62793, -0.77588],
    lon0: [0.17075, 0.7593, 0.62794],
    deg: 1.954,
    frame: [
      [-0.9911, 0.11599, 0.06537],
      [0.13122, 0.76761, 0.62734],
      [0.02258, 0.63034, -0.77599],
    ],
  },
  // Matahari tenggelam: 15 Juni 2026 jam 04.07 UTC. Di Bumi lagi bulan mati, jadi dari sini Buminya purnama
  malam: {
    sun: [0.88474, -0.43794, -0.15951],
    earth: [-0.87554, 0.41916, 0.2403],
    axis: [0.30696, 0.063, -0.94963],
    lon0: [0.02238, 0.99705, 0.07338],
    deg: 2.048,
    frame: [
      [0.55927, 0.77065, 0.3055],
      [0.79619, -0.60197, 0.06096],
      [0.23088, 0.20914, -0.95024],
    ],
  },
};
