#include <Wire.h>
#include <Adafruit_ICM20948.h>
#include <Adafruit_AHRS_NXPFusion.h>
#include <ESP32Servo.h>
#include <math.h>

Adafruit_ICM20948 icm;
Adafruit_NXPSensorFusion filter;

Servo servoRoll, servoPitch;

float Kp = 0.12, Kd = 0.3, Ki = 0.001;

int minAngle = 45;
int maxAngle = 135;

float zeroPitch = 0, zeroRoll = 0;

float lastErrPitch = 0, lastErrRoll = 0;
float errSumPitch = 0, errSumRoll = 0;

int currentAnglePitch = 90;
int currentAngleRoll = 90;

void setup() {
  Serial.begin(115200);
  Wire.begin(14, 15);

  if (!icm.begin_I2C(0x69, &Wire, 0)) {
    Serial.println("IMU init failed!");
    while (1);
  }

  servoRoll.attach(12);
  servoPitch.attach(13);
  servoRoll.write(currentAngleRoll);
  servoPitch.write(currentAnglePitch);

  filter.begin(100);
  delay(1000);

  for (int i = 0; i < 100; i++) {
    sensors_event_t a, g, m;
    icm.getEvent(&a, &g, &m);
    filter.update(g.gyro.x, g.gyro.y, g.gyro.z,
                  a.acceleration.x, a.acceleration.y, a.acceleration.z,
                  m.magnetic.x, m.magnetic.y, m.magnetic.z);
    delay(10);
  }

  zeroPitch = filter.getPitch();
  zeroRoll = filter.getRoll();
  Serial.println("Orientation zeroed.");
}

void loop() {
  sensors_event_t a, g, m;
  icm.getEvent(&a, &g, &m);
  filter.update(g.gyro.x, g.gyro.y, g.gyro.z,
                a.acceleration.x, a.acceleration.y, a.acceleration.z,
                m.magnetic.x, m.magnetic.y, m.magnetic.z);

  float pitch = filter.getPitch() - zeroPitch;
  float roll = filter.getRoll() - zeroRoll;

  if (pitch > 180) pitch -= 360;
  if (pitch < -180) pitch += 360;
  if (roll > 180) roll -= 360;
  if (roll < -180) roll += 360;

  static float filtPitch = 0, filtRoll = 0;
  const float alpha = 0.4;
  filtPitch = alpha * pitch + (1 - alpha) * filtPitch;
  filtRoll = alpha * roll + (1 - alpha) * filtRoll;

  float errRoll = -filtRoll;
  float dRoll = errRoll - lastErrRoll;
  lastErrRoll = errRoll;
  if (fabs(errRoll) < 1.0) errRoll = 0;
  if (fabs(errRoll) < 20) errSumRoll += errRoll;
  float PID_Roll = Kp * errRoll + Kd * dRoll + Ki * errSumRoll;
  PID_Roll = constrain(PID_Roll, -10, 10);

  float errPitch = -filtPitch;
  float dPitch = errPitch - lastErrPitch;
  lastErrPitch = errPitch;
  if (fabs(errPitch) < 1.0) errPitch = 0;
  if (fabs(errPitch) < 20) errSumPitch += errPitch;
  float PID_Pitch = Kp * errPitch + Kd * dPitch + Ki * errSumPitch;
  PID_Pitch = constrain(PID_Pitch, -10, 10);

  if (PID_Roll != 0) {
    currentAngleRoll = constrain(currentAngleRoll + (PID_Roll > 0 ? -fabs(PID_Roll) : fabs(PID_Roll)), minAngle, maxAngle);
    servoRoll.write(currentAngleRoll);
  }

  if (PID_Pitch != 0) {
    currentAnglePitch = constrain(currentAnglePitch + (PID_Pitch > 0 ? fabs(PID_Pitch) : -fabs(PID_Pitch)), minAngle, maxAngle);
    servoPitch.write(currentAnglePitch);
  }

  static unsigned long lastPrint = 0;
  if (millis() - lastPrint > 250) {
    Serial.printf("Pitch: %6.2f | Roll: %6.2f || PID_P: %6.2f | PID_R: %6.2f || Angles: P%d R%d\n",
                  filtPitch, filtRoll, PID_Pitch, PID_Roll, currentAnglePitch, currentAngleRoll);
    lastPrint = millis();
  }

  delay(10);
}
