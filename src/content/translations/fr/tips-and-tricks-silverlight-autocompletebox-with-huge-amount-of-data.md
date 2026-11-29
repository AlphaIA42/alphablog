---
title: "Trucs et astuces : l'AutoCompleteBox Silverlight avec un très grand volume de données"
date: "2011-12-11"
lang: "fr"
description: "Ce nouveau post explique comment utiliser l'AutoCompleteBox avec plus de 10 000 éléments dans la liste. Cela entraîne une latence désagréable… Votre interface se fige pendant plusieurs secondes !"
categories: ["Windows Phone 7"]
tags: ["LinkedIn","Silverlight","Tutoriaux","Visual Studio","WPF"]
---

Ce nouveau post explique comment utiliser l'AutoCompleteBox avec plus de 10 000 éléments dans la liste. Cela entraîne une latence désagréable… Votre interface se fige pendant plusieurs secondes !

# La solution Silverlight

Il suffit d'ajouter la référence System.Windows.Control.  
[![](/wp-content/uploads/2011/12/1.png "1")](/wp-content/uploads/2011/12/1.png)  
Le Xaml de la page principale se présente comme suit :  
[![](/wp-content/uploads/2011/12/2.png "2")](/wp-content/uploads/2011/12/2.png)

# Générer les éléments

Voici le petit bout de code qui génère 12 000 lignes et les affecte à l'ItemsSource :  
[![](/wp-content/uploads/2011/12/3.png "3")](/wp-content/uploads/2011/12/3.png)  
Vous pouvez lancer l'exemple dès maintenant. On constate une latence de 10 secondes (selon la puissance de votre machine)…  
[![](/wp-content/uploads/2011/12/4.png "4")](/wp-content/uploads/2011/12/4.png)

# Résoudre le problème

Nous allons utiliser Blend pour accélérer le développement et montrer la façon la plus simple d'arriver à cette solution.  
Il faut d'abord modifier le template général (« Edit a copy », et non en créer un vide) :  
[![](/wp-content/uploads/2011/12/5.png "5")](/wp-content/uploads/2011/12/5.png)  
   
Puis modifier l'« ItemPanel » de votre sélecteur :  
[![](/wp-content/uploads/2011/12/6.png "6")](/wp-content/uploads/2011/12/6.png)  
   
Vous devez remplacer le « StackPanel » par un VirtualizingStackPanel :  
[![](/wp-content/uploads/2011/12/7-1.png "7-1")](/wp-content/uploads/2011/12/7-1.png) **–>** [![](/wp-content/uploads/2011/12/7-2.png "7-2")](/wp-content/uploads/2011/12/7-2.png)  
À ce stade, vous pourriez penser avoir terminé mais, si vous lancez votre solution, vous verrez que la latence est toujours là.

# Dernière astuce

L'astuce consiste à ajouter un MaxHeight, qui force le système à générer au maximum 250 px d'ItemTemplate.  
[![](/wp-content/uploads/2011/12/8.png "8")](/wp-content/uploads/2011/12/8.png)  
 

# Sources

Les sources sont disponibles [ici](http://www.alphablog.org/TiercePartie/DemoFiles/AutocompleteVirtualized.zip)
