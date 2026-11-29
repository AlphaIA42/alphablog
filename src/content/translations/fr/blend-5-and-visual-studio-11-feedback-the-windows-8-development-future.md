---
title: "Retour d'expérience sur Blend 5 et Visual Studio 11, l'avenir du développement Windows 8"
date: "2011-09-17"
lang: "fr"
description: "Voici un petit retour d'expérience sur Visual Studio 11 et Blend 5… 1 – Visual Studio 11 Visual Studio 11 est fourni avec la version développeur de Windows 8. Il est livré avec quelques modèles « Metro Application Style »"
categories: ["C# Tutorials"]
tags: ["Csharp","LinkedIn","Logiciels","Silverlight","Visual Studio","Windows 8"]
---

Voici un petit retour d'expérience sur Visual Studio 11 & Blend 5…

# 1 – Visual Studio 11

Visual Studio 11 est fourni avec la version développeur de Windows 8. Il est livré avec quelques modèles « Metro Application Style ». La première chose que l'on remarque, c'est que VS11 ressemble beaucoup à VS10… Microsoft a ajouté des fonctionnalités utiles, détaillées ci-dessous. Je suis assez déçu de la position politique de Microsoft vis-à-vis du langage Xaml et de Html5/JavaScript…

## Aperçu rapide des fichiers

[![File preview in Visual Studio 11](/wp-content/uploads/2011/09/img2.jpg "File preview in Visual Studio 11")](/wp-content/uploads/2011/09/img2.jpg)

Aperçu de fichier dans Visual Studio 11

  
Vous savez sans doute que Visual Studio fonctionne par onglets. Désormais, lorsque vous faites un « simple clic » sur un fichier dans l'arborescence, un nouvel onglet apparaît, ancré à gauche. Il vous offre un aperçu rapide du contenu du fichier.

## Recherche rapide dans la solution

[![Visual Studio 11 research in project](/wp-content/uploads/2011/09/img3.jpg "Visual Studio 11 research in project")](/wp-content/uploads/2011/09/img3.jpg)

Recherche dans le projet avec Visual Studio 11

  
Visual Studio intègre désormais un champ de recherche juste au-dessus de l'arborescence des fichiers. Vous pouvez maintenant trouver un fichier, une classe, une méthode ou un champ en quelques secondes. Cela va améliorer considérablement notre productivité.

## Recherche rapide de commandes

[![Visual Studio 11 research commands](/wp-content/uploads/2011/09/img4.jpg "Visual Studio 11 research commands")](/wp-content/uploads/2011/09/img4.jpg)

Recherche de commandes dans Visual Studio 11

  
Vous pouvez aussi rechercher une commande via le champ de recherche de la barre d'outils de Visual Studio et accéder rapidement à toutes les commandes disponibles.

## Quelques exemples de « Metro Style Application »

[![Metro Style 1](/wp-content/uploads/2011/09/img8.jpg "Metro Style 1")](/wp-content/uploads/2011/09/img8.jpg)[![Metro Style 2](/wp-content/uploads/2011/09/img7.jpg "Metro Style 2")](/wp-content/uploads/2011/09/img7.jpg)  
[![Metro Style 3](/wp-content/uploads/2011/09/img6.jpg "Metro Style 3")](/wp-content/uploads/2011/09/img6.jpg)[![Metro Style 4](/wp-content/uploads/2011/09/img5.jpg "Metro Style 4")](/wp-content/uploads/2011/09/img5.jpg)  
Visual Studio nous fournit quelques modèles et nous montre à quoi peut ressembler une « Metro Style Application ».

# 2 – Blend 5

Blend 5 est fourni pour tester les solutions JavaScript/Html5 pour Windows 8. J'avais l'habitude de travailler avec Blend 4 pour Silverlight, et beaucoup de fonctionnalités qui me permettaient de produire une solution rapide et propre ne sont pas disponibles pour les solutions Html5/JavaScript… Par exemple, le binding d'états sur une propriété de type enum… Mais en JavaScript/Html5, il n'y a ni états ni même storyboards. Dans ce cas précis, Blend n'est qu'un éditeur WYSIWYG JavaScript/Html5…

## Où sont mes outils ?

[![Blend tools](/wp-content/uploads/2011/09/img11.jpg "Blend tools")](/wp-content/uploads/2011/09/img11.jpg)

Outils de Blend

  
Voici les seuls outils dont vous disposez dans la version JavaScript/Html5 de Blend 🙁

## Ressources, parties générées & JavaScript

[![Blend static and generated parts](/wp-content/uploads/2011/09/img12.jpg "Blend static and generated parts")](/wp-content/uploads/2011/09/img12.jpg)

Parties statiques et générées dans Blend

  
Voici un exemple de « contrôle » de notation dans Blend 5. Comme vous pouvez le voir, le contrôle de notation crée une div et « génère des éléments à l'intérieur » (les éléments marqués d'un éclair à côté de l'œil). Vous pouvez accéder à la div et faire ce que vous voulez côté JavaScript.

## Le long, long, long train du CSS…

[![CSS big world](/wp-content/uploads/2011/09/img13.jpg "CSS big world")](/wp-content/uploads/2011/09/img13.jpg)

Le vaste monde du CSS

  
Une fois dépliées, les propriétés CSS sont innombrables…

## Tests multiplateformes

[![Blend platform testing](/wp-content/uploads/2011/09/img14.jpg "Blend platform testing")](/wp-content/uploads/2011/09/img14.jpg)

Tests multiplateformes dans Blend

  
Votre application peut être testée dans plusieurs formats. C'est un bon point pour Blend 5. Vous pouvez aussi activer un émulateur pour voir directement le résultat. Voici le résultat dans l'émulateur :  

[![Blend emulator](/wp-content/uploads/2011/09/img15.jpg "Blend emulator")](/wp-content/uploads/2011/09/img15.jpg)

Émulateur de Blend

  
 

## Fichiers créés dans un nouveau projet Html5/JavaScript

[![JavaScript project files](/wp-content/uploads/2011/09/img10.jpg "JavaScript project files")](/wp-content/uploads/2011/09/img10.jpg)

Fichiers d'un projet JavaScript

  
Voici le contenu créé pour un projet Html5/JavaScript.

## De bonnes fonctionnalités malgré tout…

[![CSS identification](/wp-content/uploads/2011/09/img16.jpg "CSS identification")](/wp-content/uploads/2011/09/img16.jpg)

Identification des styles CSS

  
Quelques bonnes fonctionnalités ont été ajoutées dans Blend 5… Vous pouvez survoler un style CSS et voir où il est appliqué.  
 

#  Conclusion

Je suis inquiet pour l'avenir de Silverlight/WPF et des technologies basées sur Xaml, pour plusieurs raisons :

1.  J'ai vu beaucoup de développeurs Silverlight qui ne savent pas utiliser Blend… (beaucoup trop…)
2.  Microsoft ne parle que de Html5 et de JavaScript lors de ses conférences…

Mais nous avons un **gros avantage** : les vrais développeurs Silverlight peuvent créer des applications plus brillantes en moins de temps qu'avec Html5/JavaScript… **Et C# sera toujours plus intelligent que JavaScript 🙂**
