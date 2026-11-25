#!/usr/bin/env bash
set -euo pipefail

# Activate Emscripten 4.0.21 before running this script.
repo=$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")/../.." && pwd)
source_dir="$repo/portfolio-source/assets/cs-420/CS 420 - Blackjack game"
demo_dir="$repo/portfolio-source/demos/blackjack"
engine_sources=(Card Deck Game GenericPlayer Hand House Player)
sources=()
for source in "${engine_sources[@]}"; do
  sources+=("$source_dir/$source.cpp")
done

em++ -std=c++14 -O2 --no-entry -I "$source_dir" \
  -sMODULARIZE -sEXPORT_NAME=createDemoEngine -sSINGLE_FILE -sENVIRONMENT=web \
  -sASYNCIFY -sASYNCIFY_STACK_SIZE=16384 -sEXPORTED_RUNTIME_METHODS=ccall \
  "$repo/tools/blackjack/browser.cpp" "${sources[@]}" \
  -o "$demo_dir/engine.js"
