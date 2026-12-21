/*
 * Project: Pet Simulation Mini-Game
 * File: Pet.cpp
 * Purpose: Implements the logic for pet behavior, mood calculation, 
 * and state management using getters and setters.
 */

#include "Pet.h"
#include <iostream>
#include <algorithm>

/**
 * Constructor: Initializes the Pet object using a Member Initializer List.
 * Prints initial statistics upon creation.
 */
Pet::Pet(std::string petName, int startingHunger, int startingBoredom) 
    : name(petName) {
    // Using setters to ensure initial values are validated (0-100)
    setHunger(startingHunger);
    setBoredom(startingBoredom);

    std::cout << "\n[System] A new pet named " << name << " has been born!" << std::endl;
    std::cout << "[Initial Stats] Hunger: " << getHunger() << " | Boredom: " << getBoredom() << std::endl;
}

/**
 * Validates and sets hunger level between 0 and 100.
 */
void Pet::setHunger(int h) {
    if (h < 0) {
        hungerLevel = 0;
    } else if (h > 100) {
        hungerLevel = 100;
    } else {
        hungerLevel = h;
    }
}

/**
 * Validates and sets boredom level between 0 and 100.
 */
void Pet::setBoredom(int b) {
    if (b < 0) {
        boredomLevel = 0;
    } else if (b > 100) {
        boredomLevel = 100;
    } else {
        boredomLevel = b;
    }
}

int Pet::getHunger() const { return hungerLevel; }
int Pet::getBoredom() const { return boredomLevel; }
std::string Pet::getName() const { return name; }

/**
 * PetMood: Private function returning the sum of hunger and boredom.
 */
int Pet::PetMood() const {
    return (getHunger() + getBoredom());
}

/**
 * PassTime: Increases hunger and boredom over time. Private.
 */
void Pet::PassTime(int time) {
    setHunger(getHunger() + time);
    setBoredom(getBoredom() + time);
}

/**
 * Talk: Expresses pet's mood based on the mood sum score.
 */
void Pet::Talk() {
    int moodScore = PetMood();
    std::cout << "\n" << name << " says: ";

    if (moodScore < 7) {
        std::cout << "I am very happy! *wags tail*" << std::endl;
    } else if (moodScore >= 7 && moodScore < 16) {
        std::cout << "I am doing okay." << std::endl;
    } else if (moodScore >= 16 && moodScore <= 21) {
        std::cout << "I am frustrated. Please help!" << std::endl;
    } else {
        std::cout << "I am MAD! This is unacceptable!" << std::endl;
    }

    DisplayPetBehavior();
    PassTime();
}

/**
 * FeedPet: Reduces hunger level.
 */
void Pet::FeedPet(int food) {
    std::cout << "\n>>> You feed " << name << " a delicious treat." << std::endl;
    setHunger(getHunger() - food);
    DisplayPetBehavior();
    PassTime();
}

/**
 * Play: Reduces boredom level.
 */
void Pet::Play(int fun) {
    std::cout << "\n>>> You play fetch with " << name << "." << std::endl;
    setBoredom(getBoredom() - fun);
    DisplayPetBehavior();
    PassTime();
}

/**
 * DisplayPetBehavior: Prints raw stats and descriptive behavior strings.
 */
void Pet::DisplayPetBehavior() {
    std::cout << "--- " << name << "'s Current Status ---" << std::endl;
    std::cout << "Hunger: " << getHunger() << " | Boredom: " << getBoredom() << std::endl;

    // Boredom behavior logic
    if (getBoredom() < 3) {
        std::cout << "Behavior: " << name << " is calm." << std::endl;
    } else if (getBoredom() <= 11) {
        std::cout << "Behavior: " << name << " is a little bored." << std::endl;
    } else {
        std::cout << "Behavior: " << name << " is very bored!" << std::endl;
    }

    // Hunger behavior logic
    if (getHunger() < 3) {
        std::cout << "Behavior: " << name << " is not hungry." << std::endl;
    } else if (getHunger() <= 11) {
        std::cout << "Behavior: " << name << " is moderately hungry." << std::endl;
    } else {
        std::cout << "Behavior: " << name << " is very hungry!" << std::endl;
    }
}