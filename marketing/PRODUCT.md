# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Static HTML/CSS. No build step; hostable anywhere.

## Users

Homeowners with a mailbox who are tired of walking out to check it and finding it empty. They want to know when the mail is actually there.

## Product Purpose

Letter Know sits in your mailbox and tells you when the mail arrives, so you stop walking out to an empty box.

The public marketing site explains what Letter Know does to homeowners and leads them to see how it's built. "See how it's built" is the site's main action; it goes to a section on the home page (one-page site). There is no signup, waitlist, or sale.

## Positioning

Letter Know tells a delivery from a door opening. It combines two signals: the mailbox door moving, and the distance to the floor of the box getting shorter because something is now lying on it. If the door opens and the box is empty again, it knows you collected the mail.

## Operating Context

The device lives inside a mailbox. A small screen at the box shows whether mail is waiting. Each event is also sent to the cloud (Blues Notehub).

## Capabilities and Constraints

Confirmed by the repository README:

- **Mail in the box:** a time-of-flight sensor measures the distance to the floor of the box. A letter or parcel makes that distance shorter.
- **Door opened:** an accelerometer feels the door move. Door opens and distance drops: delivery. Door opens and the box is empty again: mail collected.
- **Conditions inside:** a temperature and humidity sensor tells you if a parcel is baking in the sun or getting damp.
- **At the box:** an OLED display shows whether mail is waiting.
- **In the cloud:** a Blues Notecard (Cell+WiFi) sends each event to Notehub.

Hardware list: Notecard Cell+WiFi; Adafruit VL53L1X distance sensor; Adafruit LIS3DH accelerometer; Adafruit SHT40 temperature and humidity sensor; 1.3" 128x64 monochrome OLED; Adafruit STEMMA QT 5-port hub; Adafruit LTC4311 I2C extender.

Undecided, do not state as fact:

- The Notecarrier model (README says "Notecarrier CX?").
- How a homeowner is notified (phone app, text, email). Confirmed wording rule: keep it general ("lets you know", "sends each event to the cloud"); never promise an app, text, or email.
- Price, availability, battery life, power source, weatherproofing, range, and mailbox compatibility.
- A public URL for build files or source code.

The Notehub AppUID, ProductUID, and project link in the README are internal identifiers. Keep them off the public site.

## Brand Commitments

- Product name: **Letter Know**. "Mystery Box" is the internal project name; do not use it publicly.
- Logo: `../logo.png`, a smiling blue mailbox with glasses, red trim and flag, holding an envelope. Opaque white background, 1024x1024.
- Tagline in the logo: "The mailbox that lets you know!"
- README line: "the smart mailbox that lets you know when the mail's in."

## Evidence on Hand

- The logo and the README. Nothing else.
- Absent, do not fabricate: product photos, testimonials, customer counts, reviews, press, benchmarks, pricing.

## Product Principles

1. Lead with the empty walk to the mailbox, not with the sensors.
2. Explain how it knows in words a homeowner would use; name parts only where the build is the subject.
3. Claim only what the device does today. Leave undecided facts out or mark them as undecided.
4. Every page should make "See how it's built" easy to find and worth following.
