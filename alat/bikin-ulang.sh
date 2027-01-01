#!/bin/sh
# Bikin ulang isi public/ yang bukan ditulis tangan: three.js (cuma bagian yang dipakai), bintang.bin, dan bima-sakti.webp.
# Yang dibikin terpisah, soalnya butuh foto atau model NASA: foto Bumi (alat/bumi.py), peta Dekat Bumi (alat/orbit.py), stasiun (alat/iss/iss.py). Astronot juga terpisah soalnya lama: alat/astronot/astronot.py. Butuh Node dan Python + Pillow + numpy + opencv-python.
set -e
cd "$(dirname "$0")/.."
npm install --no-save three@0.187.0 esbuild@0.28.2 astronomy-engine@2.1.19 d3-celestial@0.7.35
npx esbuild alat/three-dipakai.js --bundle --format=esm --minify --legal-comments=inline --outfile=public/three.js
node alat/langit.mjs
pip download --no-deps --no-binary :all: -d /tmp/mw mw-plot==0.13.1 && tar xzf /tmp/mw/mw_plot-0.13.1.tar.gz -C /tmp/mw
python3 alat/bima-sakti.py /tmp/mw/mw_plot-0.13.1/src/mw_plot/MW_edgeon_edr3_unannotate.jpg
