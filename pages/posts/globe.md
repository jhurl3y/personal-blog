---
title: Flying backwards to Galway
date: 2026-12-28
description: How scrolling moves the plane on my homepage.
tag: tech, travel
author: James Hurley
---

San Francisco is well south of Galway. So why does the plane on [my homepage](https://www.jameshurley.ie/#about) head north as it leaves Ireland?

The shortest route over the globe takes you up towards Greenland. I plotted it by treating each city as a point on a sphere and tracing the shorter arc of the circle through both cities and the centre of the Earth.

Getting the nose to point the right way took one extra step. I work out where the plane is, then where it would be a fraction further along. Once I’ve drawn both points on a flat screen, the angle between them gives me the heading.

The whole flight takes up 38% of the scroll through that section. At 31% you’re in Galway, at 69% you’re in San Francisco. Scroll back up and you get the same flight in reverse, nose still pointing towards California.

[The flight maths on GitHub](https://github.com/jhurl3y/personal-website/blob/main/components/About/Journey/flight.ts)
