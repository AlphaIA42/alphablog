---
title: "Un contrôle animé de style Metro en WPF"
cover: "/wp-content/uploads/2013/02/Slider.png"
date: "2013-01-24"
lang: "fr"
description: "Voici un petit ensemble de contrôles qui permet de créer (rapidement) un menu de style Metro."
categories: ["C# Tutorials"]
tags: ["Csharp","LinkedIn","Tutoriaux","Windows 8","WPF"]
---

Voici un petit ensemble de contrôles qui permet de créer (rapidement) un menu de style Metro.  
Exemple :  

> Emmenez-moi directement au [téléchargement](http://www.alphablog.org/2013/01/24/from-a-grid-to-an-animated-metro-style-control//#download) !

## Fonctionnement :

Le projet se compose de deux éléments distincts.  
Le premier est un behavior à placer sur une grid : le **SliderGridBehavior**. Il transforme la grid en grid « mobile ». Lorsque vous cliquez sur l'une de ses cellules, celle-ci s'agrandit (avec une animation). Vous pouvez configurer :

-   MinHeightWidth : la hauteur/largeur minimale qui correspond au mode réduit d'une cellule.
-   DurationOfAnimation : la durée de la transition en secondes (une seconde par défaut, comme dans la vidéo).
-   EasingFunction : la fonction utilisée par l'animation pendant la transition.
-   ManageSmallOrNormalTemplate : si cette option est activée, le behavior gère l'état du contrôle suivant (voir ci-dessous).

![outter](/wp-content/uploads/2013/02/outter.png)  
   
La grid détecte le clic et agrandit/réduit les lignes et les colonnes avec l'animation choisie.  
Le second contrôle est le **MultiContentControl**. Vous pouvez définir :

-   Content : le contenu de votre contrôle (votre ViewModel, par exemple)
-   ContentSmallTemplate : le template utilisé dans la version « réduite ».
-   ContentNormalTemplate : le template utilisé dans la version « agrandie ».
-   IsSmallTemplate : l'attribut à lire ou à modifier pour déterminer l'état courant. Le modifier à l'exécution déclenche l'animation de transition.
-   DurationAnimation : la durée de la transition en secondes (une seconde par défaut, comme dans la vidéo).
-   EeasingFunction : la fonction utilisée par l'animation pendant la transition.

   
![Inner](/wp-content/uploads/2013/02/Inner.png)  
Ce contrôle ajoute deux templates du même contenu, l'un avec le « small template » et l'autre avec l'« expanded template », et gère l'opacité et le hit test au fil des transitions.  
 

## Orchestrez-les !

![TreeItems](/wp-content/uploads/2013/02/TreeItems.png)  
   
Voici l'arborescence des objets du projet de test (présenté dans la vidéo). Vous pouvez voir que j'ai une grid principale portant mon behavior, et un MultiContentControl par panneau de la vue. J'ai également mis la propriété « ManageSmallOrNormalTemplate » du behavior à True : ainsi, lorsque l'utilisateur clique sur une cellule de la grid, le behavior agrandit d'abord la cellule, puis cherche un éventuel MultiContentControl dans cette cellule et passe sa propriété IsSmallTemplate à true. Il passe également la propriété IsSmallTemplate de tous les MultiContentControl à false.

## **Blend, évidemment**

Le behavior et le contrôle sont 100 % compatibles avec Blend. Vous pouvez modifier IsSmallTemplate dans Blend et voir la transition. Vous pouvez aussi éditer les templates et l'easing function avec le puissant éditeur de Blend.

## Bugs connus

Je n'ai pas réussi à ouvrir le XAML du projet de test dans VS 2012. Peu importe, j'utilise Blend 🙂 J'ai ajouté les bibliothèques Blend System.Windows.Interactivity.dll et Microsoft.Expression.Interactions.dll pour ceux qui ne les ont pas (quelle honte…)  
**Edit : vous devez ajouter (au moins) une ligne à votre grid.**

## Téléchargement

Vous pouvez télécharger le projet ici : http://www.alphablog.org/wp-content/plugins/download-monitor/download.php?id=SliderGrid.zip  
Vous devez définir le projet de test comme projet de démarrage (« Set as Startup Project ») puis lancer l'exécution.
