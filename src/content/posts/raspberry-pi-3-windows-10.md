---
title: "Raspberry PI 3 + Windows 10 …"
cover: "/wp-content/uploads/2017/08/IMG_20170824_214544-scaled.jpg"
date: "2017-08-25"
lang: "en"
description: "Goal is to make a double axe laser tower. I have used a Raspberry Pi model 3 B, a mount & 2 servo and a couple of lasers. I wanted to make a Windows 10 IOT version so i started to download Windows 10 "
categories: ["C# Tutorials"]
tags: []
---

Goal is to make a double axe laser tower.  
I have used a Raspberry Pi model 3 B, a mount & 2 servo and a couple of lasers.  
![](/wp-content/uploads/2017/08/2017-08-24-21_54_01-1-Set-PT-Pan-Tilt-Cam-ra-Plate-Forme-Anti-Vibrations-en-Cam-ra-pour-les.jpg-100-300x300.png)[![](/wp-content/uploads/2017/08/add-1281.png)](/wp-content/uploads/2017/08/add-1281.png)[![](/wp-content/uploads/2017/08/Raspberry_Pi_3_1_of_4_711f1ffe-af5e-4923-aa7f-d80651396258_1024x10241-300x300.jpg)](/wp-content/uploads/2017/08/Raspberry_Pi_3_1_of_4_711f1ffe-af5e-4923-aa7f-d80651396258_1024x10241.jpg)[![](/wp-content/uploads/2017/08/add-1281.png)](/wp-content/uploads/2017/08/add-1281.png)[![](/wp-content/uploads/2017/08/maxresdefault1-300x169.jpg)](/wp-content/uploads/2017/08/maxresdefault1.jpg)  
I wanted to make a Windows 10 IOT version so i started to download [Windows 10 IOT core dashboard](https://developer.microsoft.com/en-us/windows/iot/docs/iotdashboard) but it did not succeed. I decided to use the [NOOBS version from the official website](https://downloads.raspberrypi.org/NOOBS_lite_latest). I downloaded it and put it on my SD card (Samsung EVO 16Gb). After booting, selecting Windows 10 core & a new fresh and fully functional install, i started the development part.  
I downloaded project templates to create a new project (background application IOT version).  
For controlling the servo, you need to change the « Default Controller Driver » of your board. You can reach the configuration from the IP of your board and the 8080 port. Go to devices menu and change the first box value to « Direct Memory Mapping ». Then through Nuget, you get Lightning IOT Framework and then grant authorizations like below.  
![](/wp-content/uploads/2017/08/2017-08-24-22_19_22-300x59.png)  
Get the latest source code compile and run. This \*should\* work… I mean should because i faced many esoteric problems like blue screens during install, SEH exceptions, common exceptions, fails during debug and others.  
Here is a photo of the connected wires :  
[![](/wp-content/uploads/2017/08/IMG_20170824_223002-225x300.jpg)](/wp-content/uploads/2017/08/IMG_20170824_223002.jpg)  
Red are for +5V, brown are for ground & orange are servo commands wires.  
See revision [d32326821787b9741d60e89238b89885558d2a37](https://github.com/alphamax/WindowsIOT/blob/d32326821787b9741d60e89238b89885558d2a37/Tourelle/Tourelle/StartupTask.cs) on Github to find a « first step » source code.  
Step 2, i have plugged 5 lasers like picture below just behind a 220 ohm resistor like detailed in my DIY source.  
[![](/wp-content/uploads/2017/08/IMG_20170825_234122-225x300.jpg)](/wp-content/uploads/2017/08/IMG_20170825_234122.jpg)  
All ground wires are plugged together and i have plugged all +5V wires on pins 24, 25, 21, 7 and 16. This allow to manipulate each laser.  
You can find the updated source code under the [master revision](https://github.com/alphamax/WindowsIOT/blob/bb74bf482507875c323493287dd0fe35ee1ae1e0/Tourelle/Tourelle/StartupTask.cs) on GitHub.  
Here is a video of the « first step » result :

Full source code is available on GitHub here : [https://github.com/alphamax/WindowsIOT](https://github.com/alphamax/WindowsIOT)  
Idea from MiniMachines : [http://www.minimachines.net/actu/tour-laser-53426](http://www.minimachines.net/actu/tour-laser-53426)  
Helped with this post : [http://www.lafabriquediy.com/tutoriel/tour-laser-pour-chat-259/](http://www.lafabriquediy.com/tutoriel/tour-laser-pour-chat-259/)
