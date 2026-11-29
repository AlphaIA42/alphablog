---
title: "L'architecture logicielle parfaite n'existe pas !"
cover: "/wp-content/uploads/2012/08/Spaghetti1.jpg"
date: "2012-08-04"
lang: "fr"
description: "Faible cohésion, modularité, inversion de dépendances, responsabilité, ségrégation des interfaces, over-engineering, stovepipe syndrome, silver bullet ou shotgun surgery… Toutes ces techniques peuvent vous mener à"
categories: ["General advises","Technical tutorials"]
tags: ["Astuce","Development","LinkedIn","Logiciels"]
---

Faible cohésion, modularité, inversion de dépendances, responsabilité, ségrégation des interfaces, over-engineering, stovepipe syndrome, silver bullet ou shotgun surgery… Toutes ces techniques peuvent vous mener à la meilleure solution, mais la frontière est bien mince. À un extrême, vous livrerez une merveille d'architecture, peut-être inutile. À l'autre, vous risquez de créer un génie dans une bouteille. Cet article tente de dépeindre quelques situations typiques du monde réel du développement. On peut symboliser une fonctionnalité logicielle par un cercle et, dans un flux de production normal, par un trait qui mène à une nouvelle fonctionnalité. La longueur de ce trait représente le coût de production d'une nouvelle fonctionnalité.

Imaginons comment représenter un ensemble de fonctionnalités dans nos projets du quotidien.

## Faible extensibilité

Ce schéma est typique d'une petite architecture qui orchestre trop de fonctionnalités. Elle pourrait être « parfaite » si vous n'étiez pas au milieu de votre projet…

## Échec de l'extensibilité

Pensez à une superbe architecture qui permet à peu près tout. Il suffit d'échouer sur un seul point pour tout ruiner. Voyez l'exemple ci-dessous :

Vous avez un système modulaire parfait, avec ségrégation des interfaces et un système d'injection qui permet de fournir des services ; le hic, c'est quand vous tombez sur un « new Concrete(); » directement dans le code du module 🙂

## Trop d'extensibilité

L'une des erreurs les plus courantes consiste à surdimensionner l'architecture. Votre chef vous a demandé une fonctionnalité accompagnée de quatre fonctionnalités satellites. Pourquoi construire une usine à gaz ? Cet over-engineering fréquent est dû à nos gros egos 🙂

## Pourquoi de l'« extensibilité » ?

On vous demande de créer deux fonctionnalités, l'une agrégeant l'autre. C'est un projet court pour un usage à court terme. La question est : pourquoi recourir à l'extensibilité ? Vous dépassez les délais, le budget, la charge de maintenance et bien d'autres indicateurs qui peuvent vous priver de votre prime annuelle.

## Architecture blanche

Il arrive de voir une architecture complexe et pleinement fonctionnelle qui n'est… pas utilisée. Peut-être que le plan initial prévoyait d'embarquer deux fonctionnalités et que l'une a été supprimée, ou que le développeur s'est fait plaisir en créant une belle architecture. On peut aussi parler d'« ancres » qui restent dans le code sans raison, sinon politique ou « au cas où ».

## Copier-coller

Une fois les tuyaux en place, vous pourriez vouloir travailler vite en copiant-collant et en adaptant un peu… Vous tombez alors dans une erreur méthodologique, un anti-pattern. Vous multipliez les tuyaux et multipliez la maintenance potentielle. Pourquoi ne pas factoriser ?

## À lire aussi :

[http://en.wikipedia.org/wiki/Yo-yo\_problem](http://en.wikipedia.org/wiki/Yo-yo_problem)  
[http://en.wikipedia.org/wiki/Anti-pattern](http://en.wikipedia.org/wiki/Anti-pattern)
