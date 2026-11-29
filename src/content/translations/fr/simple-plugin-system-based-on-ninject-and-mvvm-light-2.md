---
title: "Un système de plugins simple basé sur Ninject et MVVM Light"
cover: "/wp-content/uploads/2012/05/11.png"
date: "2012-05-07"
lang: "fr"
description: "Mon objectif était de développer un système de plugins simple mais utile pour mes futurs développements. Je voulais conserver/obtenir : Blendability Puissance et flexibilité de Ninject Animations fluides Modularité (développement & co"
categories: ["C# Tutorials"]
tags: ["Csharp","LinkedIn","Silverlight","WPF"]
---

Mon objectif était de développer un système de plugins simple mais utile pour mes futurs développements. Je voulais conserver/obtenir :

-   La « blendability »
-   La puissance et la flexibilité de Ninject
-   Des animations fluides
-   La modularité (développement et code)
-   Un système de « menu » rapide

Cet exemple s'appuie sur une solution disponible ici : PluginSystem.zip

## **_**_Solution_**_**

![](/wp-content/uploads/2012/05/11.png "1")  
L'assembly PluginSystem contient la classe de base des plugins, la classe de base des view models et un content control animé.  
Classe PluginBase :  
  
Cette classe oblige les plugins à exposer une interface utilisateur et un nom (pour l'affichage dans le menu, dans ce cas) et à redéfinir les méthodes OnActivate et OnDeactivate.  
Classe PluginViewModelBase :  
  
Cette classe est une simple surcouche de ViewModelBase, défini dans MVVM Light. La principale différence est qu'elle embarque la référence du plugin parent. Grâce à cette référence, le plugin peut par exemple accéder facilement aux valeurs injectées.  
Classe AnimatedContentControl :  
Ce user control fonctionne comme un ContentControl classique, à une différence près : si vous changez le contenu, il l'anime.  
  
Vous pouvez renseigner AnimatedContent pour le contenu, ainsi que les propriétés Delay, EasingFunction et Transition pour personnaliser la transition lors du changement de contenu.

### Côté application principale

Vous pouvez utiliser le système de plugins pour obtenir un menu dynamique :  

1.  Créez un module Ninject pour déclarer les bindings des plugins.
2.  Une fois cela fait, récupérez tous les plugins enregistrés via le Kernel Ninject.
3.  Affectez la liste dans votre view model.
4.  Bindez la liste sur la vue.

Dernière étape : binder le user control de l'élément sélectionné sur un content control (ou un content control animé).  
Vous pouvez aussi utiliser le système de plugins pour obtenir un système de régions statiques.

### Définir un nouveau plugin

Vous devez créer une nouvelle bibliothèque de classes, y inclure quelques bibliothèques WPF (System.Xaml, PresentationCore, PresentationFramework) et créer un fichier de définition du plugin ainsi qu'un fichier pluginVM.  
  
Dans cet exemple de fichier de plugin, vous pouvez définir la propriété « MainPart », créer le view model et l'affecter au datacontext. Voici un exemple :  

## Blendability

Avec ce système, vous conservez la « blendability » grâce au système de « Sample data » de Blend. Votre view model dispose de la détection du mode design et de la possibilité de définir des données personnalisées.

## Puissance et flexibilité de Ninject

Reposant sur Ninject, vous conservez toute sa puissance. Par exemple :  
Ce module définit 3 plugins, mais aussi des paramètres de tri basés sur « Name »  
  
Vous pouvez utiliser ce module pour n'extraire que les plugins « FirstScreenable »  
  
(Plugin3 est une dépendance de Plugin2 : il ne doit pas être affiché sur le premier écran)  
Par ailleurs, vous pouvez compter sur Ninject pour injecter autre chose que des plugins.

## Animations fluides

Grâce à l'AnimatedContentControl, si vous modifiez la propriété « AnimatedContent », une animation démarre automatiquement. Vous pouvez aussi voir et tester ces animations dans Blend.  

## Modularité (développement et code)

  
Comme vous pouvez le voir, l'application principale est parfaitement séparée des plugins. Chaque équipe peut travailler sur un plugin sans interagir avec les autres.

## **_**_Pourquoi ne pas utiliser PRISM_**_**

J'ai essayé Prism pendant 20 minutes et je n'ai pas réussi à créer un système de plugins simple avec. De plus, la documentation PDF de Prism4 dépasse les 352 pages (bien trop à lire pour un simple système de modularité). L'une des bonnes pratiques est KISS : keep it stupid simple ! D'ailleurs, ce système de plugins simple m'a pris moins de 30 minutes à créer !

## Fichiers associés

Toutes les sources sont disponibles pour WPF ici : PluginSystem.zip. Contactez-moi si vous avez besoin d'un portage en Silverlight 🙂
