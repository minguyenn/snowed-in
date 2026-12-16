# Build effect.js

npm i three@0.170.0 @mediapipe/tasks-vision@0.10.14 esbuild
npx esbuild effect-src.js --bundle --format=esm --minify --target=chrome110 --outfile=../meet-extension/effect.js
