---
title: "Behaviors Blend : agrandir une textbox et ajouter des points de suspension"
cover: "/wp-content/uploads/2012/03/blend1.jpg"
date: "2012-06-01"
lang: "fr"
description: "Les behaviors sont l'une des plus belles fonctionnalités de WPF et Silverlight. Cet article montre comment créer et utiliser 2 behaviors : agrandir une textbox en fonction de son contenu, ajouter « … » si le contenu de la textbox"
categories: ["C# Tutorials"]
tags: ["Blend","Csharp","LinkedIn","Silverlight","WPF"]
---

Les behaviors sont l'une des plus belles fonctionnalités de WPF et Silverlight. Cet article montre comment créer et utiliser 2 behaviors :

-   Agrandir une textbox en fonction de son contenu
-   Ajouter ‘…’ si le contenu de la textbox dépasse la taille de son conteneur.

Voici une vidéo d'exemple :  
Ma solution contient deux behaviors et une classe helper :  
![](/wp-content/uploads/2012/06/Behavior1.png "Behavior1")  
Et l'arborescence graphique :  
![](/wp-content/uploads/2012/06/Behavior2.png "Behavior2")  
 

## AddDotDotDotToTextboxBehavior

Cette classe est attachée au textblock ‘…’ et contient une référence vers la textbox. Ce behavior détecte, sur le lostfocus, si le texte déborde de la textbox associée. Si c'est le cas, il affiche le textblock.

## AugmentSizeOnFocusBehavior

Cette classe est attachée à la textbox. Ce behavior agrandit et réduit l'objet associé sur les événements de prise et de perte du focus.

## TextBoxHelper

Cette classe permet de calculer la hauteur du texte en fonction de la largeur. Elle simule un textblock et calcule sa hauteur souhaitée.  
 

## Code source

Vous pouvez télécharger le code source à cette adresse : DotDotDot Demo files
