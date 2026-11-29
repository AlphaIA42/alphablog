---
title: "Retour d'expérience sur une architecture Silverlight (partie 2/2)"
date: "2011-10-14"
lang: "fr"
description: "Cet article fait suite au précédent : Partie 1. Nous allons maintenant détailler davantage l'intégration de la validation dans le contexte généré. Voici un schéma qui résume l'intégration de la validation. La partie générée"
categories: ["Publications"]
tags: ["Csharp","LinkedIn","Silverlight","Visual Studio"]
---

Cet article fait suite au précédent : [Partie 1](/2011/10/10/siverlight-architecture-feedback-part-12/ "Siverlight Architecture Feedback (Part 1/2)")  
   
Nous allons maintenant détailler davantage l'intégration de la validation dans le contexte généré.  

[![How validation is integrated](/wp-content/uploads/2011/10/Diapositive5.png "Validation")](/wp-content/uploads/2011/10/Diapositive5.png)

Intégration de la validation

  
Voici un schéma qui résume l'intégration de la validation.

-   La partie générée (à gauche) est le DTO MVVM, produit à partir du fichier edmx. Ce fichier sera lié dans le modèle côté Silverlight. Cette partie n'a absolument aucun lien avec la validation.
-   L'autre classe partielle (à droite) est ajoutée par le développeur et peut contenir diverses informations (propriétés supplémentaires, méthodes…) et, dans notre cas, marquer la classe comme validable.
-   La dernière partie (en bas) est la définition de la validation. Vous pouvez déclarer chaque règle dans le constructeur de la classe.

Si vous liez ces trois classes dans le package modèle Silverlight, vous bénéficiez de la validation côté client. Ce modèle de validation est entièrement intégré à la technologie Silverlight. Il suffit d'activer la validation dans la vue en ajoutant « ValidatesOnDataErrors=True ». Avec cette modification, tous les problèmes de validation seront remontés à l'utilisateur (lors de la mise à jour du binding). En bonus, ajoutez « ValidatesOnExceptions=True » : les exceptions système (problème de conversion, saisie d'une chaîne dans une propriété de type float…) déclencheront elles aussi des avertissements de validation.

[![Binding sample](/wp-content/uploads/2011/10/DiapositiveN.png "Binding definition")](/wp-content/uploads/2011/10/DiapositiveN.png)

Exemple de binding

  
Pour terminer cet article, je vous présente les éléments que j'utilise généralement dans mes programmes Silverlight/WPF. Certains proviennent d'autres sources.  

[![Package helpers view](/wp-content/uploads/2011/10/Diapositive6.png "Package view")](/wp-content/uploads/2011/10/Diapositive6.png)

Vue du package de helpers

##  Behaviors

-   BindVisualStateBehavior : lie une propriété de type enum de votre VM et, à chaque changement, déclenche un changement d'état dans la vue. L'objectif principal est de définir un état Loading/Loaded, un état Error/NoError, un état applicatif, et de permettre d'orchestrer toute votre application Silverlight simplement en changeant la valeur d'une enum.
-   BackToStateBehavior : sur une action donnée, affecte une valeur d'enum à une propriété bindée spécifiée.
-   KeyPressSelecterComboboxBehavior : lorsque l'utilisateur appuie sur une lettre, sélectionne l'élément de la combobox qui commence par cette lettre.
-   NotNullCheckboxBehavior : lorsqu'une checkbox reçoit la valeur null, elle est automatiquement passée à false. Pour lutter contre les bases de données mal conçues 🙂
-   RadioButtonToValueBehavior : lorsqu'un bouton radio est coché, affecte la valeur spécifiée à une propriété liée. Pratique pour lier un groupe de boutons radio à une valeur.
-   SecurityBehavior : ce behavior est lié à une liste de « Role » et, si un rôle donné est absent de la liste, il masque l'objet associé.
-   UpdateBindingOnTextChangedBehavior : met à jour le binding du texte à chaque frappe.
-   ValueToVisibilityBehavior : n'affiche l'objet associé que si une propriété liée est égale à une valeur spécifiée.

## Converters

-   BirthDateConverter : un simple converter qui formate un DateTime selon un format donné.
-   VisibilityConveter (& version inversée) : convertit un booléen en visibilité.
-   VisibilityFromDataConverter (& version inversée) : teste si la donnée est null et transforme le résultat en visibilité.
