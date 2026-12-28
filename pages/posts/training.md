---
title: I built the same gym app twice
date: 2026-12-28
description: The first version still opens on Gym Plus in Ballsbridge.
tag: tech, life
author: James Hurley
---

In 2019 I made a [little React Native app](https://github.com/jhurl3y/GymClassFinder) for checking gym classes in Dublin. I dug out the [iPhone recording](https://github.com/jhurl3y/GymClassFinder/blob/master/docs/iphone.gif). There’s a checkbox to hide all the classes I’d already missed that day.

Five years later I was trying to fit a run with Marina Run Club around jiu-jitsu at Rômulo Melo’s and the odd HIIT class. I was back to checking three different websites.

This time I made [one timetable for the week](https://www.jameshurley.ie/#fitness). The fiddly bit was getting the times out of each site. For the ones that only published a web page, I passed the HTML to a model and asked for the class name, day and start time.

[Fitness Timetables on GitHub](https://github.com/jhurl3y/fitness-timetables)
