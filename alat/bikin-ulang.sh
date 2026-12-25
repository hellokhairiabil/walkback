#!/bin/sh
# Bikin ulang isi public/ yang bukan ditulis tangan: three.js (cuma bagian yang dipakai), awan.jpg (merah = awan, hijau = laut),
# bintang.bin, dan bima-sakti.webp. Butuh Node, gcc, dan Python + Pillow + numpy + opencv-python.
set -e
cd "$(dirname "$0")/.."
npm install --no-save three@0.187.0 three-globe@2.45.7 esbuild@0.28.2 astronomy-engine@2.1.19 d3-celestial@0.7.35
npx esbuild alat/three-dipakai.js --bundle --format=esm --minify --legal-comments=inline --outfile=public/three.js
gcc -O3 alat/awan.c -o /tmp/awan -lm && /tmp/awan /tmp/awan.pgm
python3 -c "
from PIL import Image
awan = Image.open('/tmp/awan.pgm')
laut = Image.open('node_modules/three-globe/example/img/earth-water.png').convert('L').resize(awan.size, Image.LANCZOS)
Image.merge('RGB', (awan, laut, Image.new('L', awan.size))).save('public/awan.jpg', quality=82, subsampling=0)"
node alat/langit.mjs
pip download --no-deps --no-binary :all: -d /tmp/mw mw-plot==0.13.1 && tar xzf /tmp/mw/mw_plot-0.13.1.tar.gz -C /tmp/mw
python3 alat/bima-sakti.py /tmp/mw/mw_plot-0.13.1/src/mw_plot/MW_edgeon_edr3_unannotate.jpg
