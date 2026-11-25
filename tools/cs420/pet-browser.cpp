#include <iostream>
#include <memory>
#include <sstream>

#include <emscripten.h>

#include "pet.h"

EM_JS(void, show_pet_output, (const char* text), {
    Module['showOutput'](UTF8ToString(text));
});

namespace {
std::unique_ptr<Pet> pet;

template<typename Action>
void capture_turn(Action action) {
    std::ostringstream output;
    auto* original = std::cout.rdbuf(output.rdbuf());
    action();
    std::cout.rdbuf(original);
    show_pet_output(output.str().c_str());
}
}

extern "C" {
EMSCRIPTEN_KEEPALIVE void pet_start(const char* name) {
    capture_turn([name] { pet = std::make_unique<Pet>(name, 0, 0); });
}

EMSCRIPTEN_KEEPALIVE void pet_listen() { capture_turn([] { pet->Talk(); }); }
EMSCRIPTEN_KEEPALIVE void pet_feed() { capture_turn([] { pet->FeedPet(); }); }
EMSCRIPTEN_KEEPALIVE void pet_play() { capture_turn([] { pet->Play(); }); }
EMSCRIPTEN_KEEPALIVE int pet_hunger() { return pet->getHunger(); }
EMSCRIPTEN_KEEPALIVE int pet_boredom() { return pet->getBoredom(); }
EMSCRIPTEN_KEEPALIVE void pet_quit() { pet.reset(); }
}
