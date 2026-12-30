#!/bin/sh
# Lumis Motor bauen: npm i three@0.184.0 esbuild && sh bauen.sh  ->  lumi3d.js in App und PC-HUD legen
./node_modules/.bin/esbuild src/lumi3d.js --bundle --minify --format=iife --target=chrome95 --legal-comments=inline --outfile=aus/lumi3d.js
