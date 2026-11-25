#ifndef CARD_H
#define CARD_H

#include <iostream>
#include <string>

class Card {
public:
    enum RANK { ACE = 1, TWO, THREE, FOUR, FIVE, SIX, SEVEN, EIGHT, NINE, TEN, JACK, QUEEN, KING };
    enum SUIT { CLUBS, DIAMONDS, HEARTS, SPADES };

    Card(RANK r = ACE, SUIT s = SPADES, bool isUp = true);

    int getValue() const;
    void flip(); // Not const as it changes isFaceUp state

    friend std::ostream& operator<<(std::ostream& os, const Card& aCard);

protected:
    RANK rank;
    SUIT suit;

private:
    bool isFaceUp;
};

#endif