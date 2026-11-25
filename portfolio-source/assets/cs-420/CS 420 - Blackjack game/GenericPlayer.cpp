#include "GenericPlayer.h"

GenericPlayer::GenericPlayer(const std::string& name) : name(name) {}

GenericPlayer::~GenericPlayer() {}

bool GenericPlayer::isBusted() const {
    return (getTotal() > 21);
}

void GenericPlayer::bust() const {
    std::cout << name << " busts!" << std::endl;
}

std::string GenericPlayer::getName() const {
    return name;
}

void GenericPlayer::setName(const std::string& name) {
    this->name = name;
}

std::ostream& operator<<(std::ostream& os, const GenericPlayer& aGenericPlayer) {
    os << aGenericPlayer.name << ":\t";

    if (!aGenericPlayer.cardVector.empty()) {
        std::vector<Card*>::const_iterator iter;
        for (iter = aGenericPlayer.cardVector.begin(); iter != aGenericPlayer.cardVector.end(); ++iter) {
            os << *(*iter) << "\t";
        }
        if (aGenericPlayer.getTotal() != 0) {
            os << "(" << aGenericPlayer.getTotal() << ")";
        }
    } else {
        os << "<empty>";
    }
    return os;
}