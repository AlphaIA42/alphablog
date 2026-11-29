---
title: "Architecture orientée événements"
cover: "/wp-content/uploads/2012/08/ezc6cc5o1.jpg"
date: "2012-08-11"
lang: "fr"
description: "Cet article ne débattra pas des avantages de ce type d'architecture. Nous parlerons performances… Qu'est-ce qu'un événement ? Une source lève un événement pour signaler, à quiconque veut bien l'écouter, que"
categories: ["General advises"]
tags: ["Csharp","LinkedIn","News","Prism","WPF"]
---

Cet article ne débattra pas des [avantages de ce type d'architecture](http://www.alphablog.org/2012/08/04/perfect-software-arcitecture-does-not-exists/ "Perfect software arcitecture does not exists !"). Nous parlerons performances…

## Qu'est-ce qu'un événement ?

Une source lève un événement pour signaler, à quiconque veut bien l'écouter, que quelque chose s'est produit. Une destination reçoit cet événement et agit en conséquence.

## Pourquoi choisir une architecture orientée événements ?

## Responsabilité

Il est intéressant d'avoir plusieurs composants aux responsabilités distinctes. C'est clairement séparé, plus maintenable, et cela réduit le couplage.

## Simplification

Chaque partie de l'architecture est séparée. Il faut maintenant qu'elles communiquent. Quoi de mieux qu'un événement ?

## Des outils puissants

J'ai testé le pattern EventAggregator pour deux raisons :

-   EventAggregator peut enregistrer les événements au format « weak events ». Les weak events sont parfaits pour éviter les fuites mémoire.
-   Il est intégré à Prism et peut parfaitement être injecté dans nos classes.

## Notre architecture de test

![](/wp-content/uploads/2012/08/LayerInjection.jpg "LayerInjection")  
La couche 1 dialogue avec la couche 2, et la couche 2 dialogue avec la couche interne 2. Nous allons tester l'appel direct de méthode ainsi que l'appel par événement. Nous mesurerons la création des classes et les appels.  
[![](/wp-content/uploads/2012/08/MainLoopCode.jpg "MainLoopCode")](/wp-content/uploads/2012/08/MainLoopCode.jpg)  
Comme vous pouvez le voir, il y a 100 mesures pour chaque méthode. Par souci de clarté, j'ai retiré les stopwatches.

## Résultats

Le premier nombre correspond aux ticks et le second aux millisecondes. J'ai aussi retiré 95 % des valeurs, car elles étaient similaires.  
![](/wp-content/uploads/2012/08/Results.jpg "Results")  
On peut en tirer deux conclusions :

-   La première création et la première exécution prennent plus de temps que les suivantes.
-   Il y a une GROSSE différence entre les événements via EventAggregator et l'appel direct. Cette différence n'est pas significative dans ce programme, mais imaginez une application à multiples panneaux…

Vous trouverez la solution de démonstration ici : EventOrNot.zip. Elle contient un petit module prism et une hiérarchie de classes « sans événements ».
