---
title: "NuGet, la baguette du chef d'orchestre pour Visual Studio"
date: "2011-09-09"
lang: "fr"
description: "Je suis développeur .Net, mais « développeur » est un abus de langage… Nous sommes désormais intégrateurs autant que développeurs ! Microsoft a senti la différence il y a longtemps et a ajouté une nouvelle étape entre intég"
categories: ["General advises"]
tags: ["Csharp","LinkedIn","Logiciels","Tutoriaux","Visual Studio","WindowsPhone7"]
---

[![](/wp-content/uploads/2011/09/NuGetLogo.png "NuGetLogo")](/wp-content/uploads/2011/09/NuGetLogo.png)Je suis développeur .Net, mais « développeur » est un abus de langage… Nous sommes désormais intégrateurs autant que développeurs !  
Microsoft a senti la différence il y a longtemps et a ajouté une nouvelle étape entre intégrateurs et développeurs. Elle s'appelle NuGet.  
Je créais une nouvelle application Windows Phone et, dans mon esprit tordu, je me demandais si je pouvais créer un « kit de démarrage universel pour le développement Windows Phone 7 ». Eh bien… après être redescendu sur terre, je me suis contenté d'installer NuGet.  
**Qu'est-ce que NuGet ?**  
NuGet peut être comparé à Synaptic pour un OS ou au MarketPlace pour un appareil, mais pour un projet de développement. Vous pouvez télécharger un fichier vsix (add-in) depuis cette page : [http://nuget.org/](http://nuget.org/)  
Une fois téléchargé et installé, **vous avez les 2845 frameworks à portée de main** ! (à l'heure où j'écris)  
Vous pouvez maintenant créer un projet Windows Phone 7 vierge et lancer NuGet.  
Grâce à une fenêtre efficace, vous pouvez trouver des « frameworks » sur le web.  

[![](/wp-content/uploads/2011/09/manage-nuget-packages-solution-dialog.png "Nuget packet manager")](/wp-content/uploads/2011/09/manage-nuget-packages-solution-dialog.png)

NuGet et la sélection de frameworks

  
   
Lorsque vous ajoutez un nouveau framework à votre projet, NuGet installe les dépendances localement, dans votre projet, les ajoute à celui-ci et réalise quelques tâches bien utiles comme l'ajout de helpers et de classes.  
Par exemple, avec MVVMLight, il va :

-   Télécharger les références pour un projet Windows Phone 7
-   Les ajouter localement (pas dans Program Files ou ailleurs…)
-   Ajouter les références à votre projet
-   Ajouter automatiquement la classe ServiceLocator et insérer sa référence dans le fichier App.xaml
-   Ajouter automatiquement le MainViewModel !

Combien de temps avez-vous gagné ? De nombreuses minutes !

C'est exactement le même processus pour le Windows Phone 7 Toolkit. Plus besoin de le télécharger, de l'installer et de le référencer…

Avec ce nouveau « processus de conception », vous pourrez construire une application plus rapidement et utiliser ce temps gagné pour déboguer, boire un café ou… écrire un article 🙂
