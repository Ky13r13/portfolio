#include <cstdlib>
#include <ctime>
#include <iostream>
#include <sstream>
#include <streambuf>

#include <emscripten.h>

#include "Game.h"

EM_ASYNC_JS(int, wait_for_choice, (const char* output), {
    return await Module['chooseHit'](UTF8ToString(output));
});

EM_JS(void, publish_output, (const char* output), {
    Module['appendOutput'](UTF8ToString(output));
});

namespace {
class BrowserInput : public std::streambuf {
public:
    explicit BrowserInput(std::ostringstream& output) : output_(output) {}

protected:
    int_type underflow() override {
        const std::string chunk = output_.str();
        output_.str("");
        choice_ = static_cast<char>(wait_for_choice(chunk.c_str()));
        setg(&choice_, &choice_, &choice_ + 1);
        return traits_type::to_int_type(choice_);
    }

private:
    std::ostringstream& output_;
    char choice_;
};
}

extern "C" EMSCRIPTEN_KEEPALIVE void blackjack_play() {
    static bool seeded = false;
    if (!seeded) {
        std::srand(static_cast<unsigned>(std::time(nullptr)));
        seeded = true;
    }

    std::ostringstream output;
    BrowserInput input(output);
    auto* originalInput = std::cin.rdbuf(&input);
    auto* originalOutput = std::cout.rdbuf(output.rdbuf());

    Game round("Player");
    round.play();

    std::cout.rdbuf(originalOutput);
    std::cin.rdbuf(originalInput);
    publish_output(output.str().c_str());
}
