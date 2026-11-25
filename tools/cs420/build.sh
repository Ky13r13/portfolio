#!/usr/bin/env bash
set -euo pipefail

# Activate Emscripten 4.0.21 before running this script.
repo=$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")/../.." && pwd)
tools="$repo/tools/cs420"
course="$repo/portfolio-source/assets/cs-420"
demos="$repo/portfolio-source/demos"
pet="$course/CS 420 - Pet Simulator"
grades="$course/CS 420 - Grading Calculator"
flags=(-std=c++17 -O2 --no-entry -sMODULARIZE -sEXPORT_NAME=createDemoEngine -sSINGLE_FILE -sENVIRONMENT=web -sEXPORTED_RUNTIME_METHODS=ccall)

em++ "${flags[@]}" -I "$pet" -I "$tools" \
  "$tools/pet-browser.cpp" "$pet/pet.cpp" -o "$demos/pet-simulator/engine.js"
em++ "${flags[@]}" -fexceptions -I "$grades" \
  "$tools/grades-browser.cpp" -o "$demos/grading-calculator/engine.js"
