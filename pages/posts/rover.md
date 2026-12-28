---
title: My final-year project in Galway
date: 2026-12-28
description: Testing a wheelchair navigation idea with an Android phone and a small rover.
tag: tech
author: James Hurley
---

I found [four photos of my prototype](https://github.com/jhurl3y/wheelchair-nav/tree/master/pictures) going through my old college projects. The board in the middle is a Raspberry Pi Model B+.

I wanted to see if someone could pick a destination on a map and have a wheelchair drive them there. I tested the navigation on a small rover.

The [Android app](https://github.com/jhurl3y/FindMyWay) sent the coordinates to the Pi over Bluetooth. The awkward bit was working out which way the rover was facing. Spin it around on the spot and the GPS position stays the same, even though the motors now need to take it in the opposite direction.

[The code on the Pi](https://github.com/jhurl3y/wheelchair-nav) combined readings from the GPS and motion sensors to work out how to steer. You can [see how I wired it up](https://www.jameshurley.ie/#rover).
