#include <iostream>
#include <string>
#include <ctime>
#include "Game.h"

int main() {
    std::srand(static_cast<unsigned int>(time(0))); // Seed random number generator for shuffle

    std::cout << "Welcome to Blackjack!" << std::endl;

    char again = 'y';
    std::string name;

    std::cout << "Enter player name: ";
    std::cin >> name;

    Game game(name);

    while (again == 'y' || again == 'Y') {
        game.play();
        std::cout << "\nDo you want to play again? (Y/N): ";
        std::cin >> again;
    }

    return 0;
}