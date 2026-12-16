# 📦 Mystery Box

**Envelope Pusher:** a smart mailbox that pushes the envelope… to your phone.

Envelope Pusher sits in your mailbox and tells you when the mail arrives, so you stop walking out to an empty box.

* **Mail in the box:** the time-of-flight sensor measures the distance to the floor of the box. A letter or parcel makes that distance shorter.
* **Door opened:** the accelerometer feels the door move. If the door opens and the distance drops, that's a delivery. If the door opens and the box is empty again, you collected the mail.
* **Conditions inside:** the temperature and humidity sensor tells you if a parcel is baking in the sun or getting damp.
* **At the box:** the OLED shows whether mail is waiting.
* **In the cloud:** the Notecard sends each event to Notehub.

## Notehub

* Notehub AppUID: `app:a3e1c773-da1b-4cf9-8d13-32a0575b1e44`
* Notehub ProductUID: `com.blues.mysterybox`
* <https://notehub.io/project/app:a3e1c773-da1b-4cf9-8d13-32a0575b1e44>

## Hardware

* Notecard Cell+WiFi
* Notecarrier CX?
* [Adafruit VL53L1X time-of-flight distance sensor](https://www.adafruit.com/product/3967) (STEMMA QT)
* [Adafruit LIS3DH triple-axis accelerometer](https://www.adafruit.com/product/2809) (STEMMA QT)
* [Adafruit SHT40 temperature and humidity sensor](https://www.adafruit.com/product/4885) (STEMMA QT)
* [Monochrome 1.3" 128x64 OLED display](https://www.adafruit.com/product/938) (STEMMA QT)
* [Adafruit STEMMA QT 5-port hub](https://www.adafruit.com/product/5625)
* [Adafruit LTC4311 I2C extender / active terminator](https://www.adafruit.com/product/4756) (STEMMA QT)
