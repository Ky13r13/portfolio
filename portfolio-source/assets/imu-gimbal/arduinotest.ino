#include <Wire.h>

void setup() {
  Serial.begin(115200);
  Wire.begin(14, 15);
  delay(100);
  Serial.println("Scanning I2C...");

  for (uint8_t addr = 1; addr < 127; addr++) {
    Wire.beginTransmission(addr);
    uint8_t error = Wire.endTransmission();
    Serial.print("0x"); Serial.print(addr, HEX);
    Serial.print(": "); Serial.println(error == 0 ? "FOUND" : "no response");
  }
}

void loop() {}
