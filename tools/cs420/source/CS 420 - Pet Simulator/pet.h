/*
 * Project: Pet Simulation Mini-Game
 * File: Pet.h
 * Purpose: Declares the Pet class, including private data members for hunger 
 * and boredom, and public methods for pet interaction.
 */

#ifndef PET_H
#define PET_H

#include <string>

class Pet {
private:
    std::string name;
    int hungerLevel;
    int boredomLevel;

    // Private member functions for internal logic
    int PetMood() const;
    void PassTime(int time = 1);

public:
    // Overloaded constructor - initializes pet with specific values
    Pet(std::string petName, int startingHunger, int startingBoredom);

    // Setters (Mutators) with validation
    void setHunger(int h);
    void setBoredom(int b);

    // Getters (Accessors)
    int getHunger() const;
    int getBoredom() const;
    std::string getName() const;

    // Interaction functions
    void Talk();
    void FeedPet(int food = 4);
    void Play(int fun = 4);
    void DisplayPetBehavior();
};

#endif