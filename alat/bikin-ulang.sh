#!/bin/sh
# Bikin ulang public/three.js (cuma bagian yang dipakai) dan public/awan.jpg (merah = awan, hijau = laut).
# Butuh Node, gcc, dan Python + Pillow.
set -e
cd "$(dirname "$0")/.."
npm install --no-save three@0.187.0 three-globe@2.45.7 esbuild@0.28.2
npx esbuild alat/three-dipakai.js --bundle --format=esm --minify --legal-comments=inline --outfile=public/three.js
gcc -O3 alat/awan.c -o /tmp/awan -lm && /tmp/awan /tmp/awan.pgm
python3 -c "
from PIL import Image
awan = Image.open('/tmp/awan.pgm')
laut = Image.open('node_modules/three-globe/example/img/earth-water.png').convert('L').resize(awan.size, Image.LANCZOS)
Image.merge('RGB', (awan, laut, Image.new('L', awan.size))).save('public/awan.jpg', quality=82, subsampling=0)"
