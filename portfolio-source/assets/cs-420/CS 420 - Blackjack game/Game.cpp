#include "Game.h"
#include <iostream>

Game::Game(const std::string& name) {
    player.setName(name);
    deck.populate();
    deck.shuffle();
}

Game::~Game() {}

void Game::play() {
    // Deal 2 initial cards
    for (int i = 0; i < 2; ++i) {
        deck.deal(player);
        deck.deal(house);
    }

    house.flipFirstCard();

    std::cout << player << std::endl;
    std::cout << house << std::endl;

    deck.additionalCards(player);
    house.flipFirstCard();
    std::cout << house << std::endl;

    if (!player.isBusted()) {
        deck.additionalCards(house);
    }

    if (house.isBusted()) {
        if (!player.isBusted()) {
            player.win();
        }
    } else {
        if (!player.isBusted()) {
            if (player.getTotal() > house.getTotal()) {
                player.win();
            } else if (player.getTotal() < house.getTotal()) {
                player.lose();
            } else {
                player.push();
            }
        }
    }

    player.clearHand();
    house.clearHand();
}