#ifndef GENERICPLAYER_H
#define GENERICPLAYER_H

#include "Hand.h"
#include <string>

class GenericPlayer : public Hand {
public:
    GenericPlayer(const std::string& name = "");
    virtual ~GenericPlayer();

    virtual bool isHitting() const = 0; // Pure virtual
    bool isBusted() const;
    void bust() const;
    std::string getName() const;
    void setName(const std::string& name);

    friend std::ostream& operator<<(std::ostream& os, const GenericPlayer& aGenericPlayer);

private:
    std::string name;
};

#endif