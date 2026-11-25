

#include <iostream>
#include <string>
#include "Pet.h"

//Menu: Handles the game loop and user interaction.
 
 
void Menu(Pet& activePet) {
    // Anonymous enum for menu choices
    enum { LISTEN = 1, FEED, PLAY, QUIT };

    int userChoice = 0;

    while (userChoice != QUIT) {
        std::cout << "\nMain Menu for " << activePet.getName() << ":" << std::endl;
        std::cout << "1. Listen to your pet" << std::endl;
        std::cout << "2. Feed your pet" << std::endl;
        std::cout << "3. Play with your pet" << std::endl;
        std::cout << "4. Quit" << std::endl;
        std::cout << "Selection: ";
        
        if (!(std::cin >> userChoice)) {
            std::cout << "Invalid input. Please enter a number." << std::endl;
            std::cin.clear();
            std::cin.ignore(1000, '\n');
            continue;
        }

        switch (userChoice) {
            case LISTEN: {
                activePet.Talk();
                break;
            }
            case FEED: {
                activePet.FeedPet();
                break;
            }
            case PLAY: {
                activePet.Play();
                break;
            }
            case QUIT: {
                std::cout << "Goodbye! Take care of " << activePet.getName() << "!" << std::endl;
                break;
            }
            default: {
                std::cout << "Invalid selection. Try again." << std::endl;
                break;
            }
        }
    }
}

// main: Entry point for the application.
 
int main() {
    std::string inputName;
    
    std::cout << "Welcome to the Pet Simulator!" << std::endl;
    std::cout << "What would you like to name your pet? ";
    std::getline(std::cin, inputName);

    // Instantiate pet with initial values (0, 0)
    Pet myPet(inputName, 0, 0);

    // Enter the game loop
    Menu(myPet);

    return 0;
}