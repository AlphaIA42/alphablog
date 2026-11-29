---
title: "Raspberry PI 3 + Windows 10 …"
cover: "/wp-content/uploads/2017/08/IMG_20170824_214544-scaled.jpg"
date: "2017-08-25"
lang: "fr"
description: "L'objectif est de réaliser une tourelle laser à deux axes. J'ai utilisé un Raspberry Pi modèle 3 B, un support, 2 servos et quelques lasers. Je voulais en faire une version Windows 10 IOT, j'ai donc commencé par télécharger Windows 10 "
categories: ["C# Tutorials"]
tags: []
---

L'objectif est de réaliser une tourelle laser à deux axes.  
J'ai utilisé un Raspberry Pi modèle 3 B, un support, 2 servos et quelques lasers.  
![](/wp-content/uploads/2017/08/2017-08-24-21_54_01-1-Set-PT-Pan-Tilt-Cam-ra-Plate-Forme-Anti-Vibrations-en-Cam-ra-pour-les.jpg-100-300x300.png)[![](/wp-content/uploads/2017/08/add-1281.png)](/wp-content/uploads/2017/08/add-1281.png)[![](/wp-content/uploads/2017/08/Raspberry_Pi_3_1_of_4_711f1ffe-af5e-4923-aa7f-d80651396258_1024x10241-300x300.jpg)](/wp-content/uploads/2017/08/Raspberry_Pi_3_1_of_4_711f1ffe-af5e-4923-aa7f-d80651396258_1024x10241.jpg)[![](/wp-content/uploads/2017/08/add-1281.png)](/wp-content/uploads/2017/08/add-1281.png)[![](/wp-content/uploads/2017/08/maxresdefault1-300x169.jpg)](/wp-content/uploads/2017/08/maxresdefault1.jpg)  
Je voulais en faire une version Windows 10 IOT, j'ai donc commencé par télécharger [Windows 10 IOT core dashboard](https://developer.microsoft.com/en-us/windows/iot/docs/iotdashboard), mais sans succès. J'ai alors décidé d'utiliser la [version NOOBS du site officiel](https://downloads.raspberrypi.org/NOOBS_lite_latest). Je l'ai téléchargée et copiée sur ma carte SD (Samsung EVO 16Gb). Après le démarrage, la sélection de Windows 10 core et une installation toute neuve et pleinement fonctionnelle, j'ai attaqué la partie développement.  
J'ai téléchargé les modèles de projet pour créer un nouveau projet (version IOT de type background application).  
Pour piloter les servos, il faut changer le « Default Controller Driver » de la carte. On accède à la configuration via l'IP de la carte sur le port 8080. Allez dans le menu des périphériques et changez la valeur de la première liste en « Direct Memory Mapping ». Ensuite, récupérez Lightning IOT Framework via Nuget, puis accordez les autorisations comme ci-dessous.  
![](/wp-content/uploads/2017/08/2017-08-24-22_19_22-300x59.png)  
Récupérez la dernière version du code source, compilez et lancez. Cela \*devrait\* fonctionner… Je dis bien devrait, car j'ai rencontré de nombreux problèmes ésotériques : écrans bleus pendant l'installation, exceptions SEH, exceptions classiques, échecs pendant le debug, et j'en passe.  
Voici une photo du câblage :  
[![](/wp-content/uploads/2017/08/IMG_20170824_223002-225x300.jpg)](/wp-content/uploads/2017/08/IMG_20170824_223002.jpg)  
Les fils rouges sont pour le +5V, les marron pour la masse et les orange sont les fils de commande des servos.  
Consultez la révision [d32326821787b9741d60e89238b89885558d2a37](https://github.com/alphamax/WindowsIOT/blob/d32326821787b9741d60e89238b89885558d2a37/Tourelle/Tourelle/StartupTask.cs) sur Github pour trouver le code source de la « première étape ».  
Étape 2 : j'ai branché 5 lasers comme sur la photo ci-dessous, chacun derrière une résistance de 220 ohms, comme indiqué dans ma source DIY.  
[![](/wp-content/uploads/2017/08/IMG_20170825_234122-225x300.jpg)](/wp-content/uploads/2017/08/IMG_20170825_234122.jpg)  
Toutes les masses sont reliées ensemble et j'ai branché tous les fils +5V sur les broches 24, 25, 21, 7 et 16. Cela permet de piloter chaque laser individuellement.  
Vous trouverez le code source mis à jour dans la [révision master](https://github.com/alphamax/WindowsIOT/blob/bb74bf482507875c323493287dd0fe35ee1ae1e0/Tourelle/Tourelle/StartupTask.cs) sur GitHub.  
Voici une vidéo du résultat de la « première étape » :

Le code source complet est disponible sur GitHub ici : [https://github.com/alphamax/WindowsIOT](https://github.com/alphamax/WindowsIOT)  
Idée tirée de MiniMachines : [http://www.minimachines.net/actu/tour-laser-53426](http://www.minimachines.net/actu/tour-laser-53426)  
Avec l'aide de cet article : [http://www.lafabriquediy.com/tutoriel/tour-laser-pour-chat-259/](http://www.lafabriquediy.com/tutoriel/tour-laser-pour-chat-259/)
