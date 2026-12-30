#!/bin/sh
# Lumis Motor bauen: npm i three@0.184.0 esbuild && sh bauen.sh
#   aus/lumi3d.js   -> Vector: App (app/src/lumi/assets/web) und PC-HUD (pc_web)
#   aus/lumi_app.js -> Lern-App (app/src/lernen/assets/web) und Foto-Swipe (Zweig foto, app/src/main/assets), überall dieselbe Datei
B="./node_modules/.bin/esbuild --bundle --minify --format=iife --target=chrome95 --legal-comments=inline"
$B src/lumi3d.js --outfile=aus/lumi3d.js
$B src/app.js --outfile=aus/lumi_app.js
