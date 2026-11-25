#include "Hand.h"

Hand::Hand() {
    cardVector.reserve(7);
}

Hand::~Hand() {
    clearHand();
}

void Hand::add(Card* cardPtr) {
    cardVector.push_back(cardPtr);
}

void Hand::clearHand() {
    std::vector<Card*>::iterator iter;
    for (iter = cardVector.begin(); iter != cardVector.end(); ++iter) {
        delete *iter;
        *iter = NULL;
    }
    cardVector.clear();
}

int Hand::getTotal() const {
    if (cardVector.empty() || cardVector[0]->getValue() == 0) {
        return 0;
    }

    int total = 0;
    bool containsAce = false;

    std::vector<Card*>::const_iterator iter;
    for (iter = cardVector.begin(); iter != cardVector.end(); ++iter) {
        total += (*iter)->getValue();
        if ((*iter)->getValue() == 1) {
            containsAce = true;
        }
    }

    if (containsAce && total <= 11) {
        total += 10;
    }
    return total;
}