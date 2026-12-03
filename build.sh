#!/bin/sh
# Joins src/*.js (in numeric order) into js/game.js. Run after editing anything in src/.
cd "$(dirname "$0")" && cat src/*.js > js/game.js && node --check js/game.js && echo "built js/game.js"
