---
title: "Retour d'expérience sur une architecture Silverlight (partie 1/2)"
date: "2011-10-10"
lang: "fr"
description: "Grâce à Devoteam Luxembourg, je mets actuellement en place une architecture Silverlight, mais ce n'est pas ma première expérience… J'ai déjà mis en place des architectures Silverlight au-dessus d'une couche de services. Dans la plupart des cas,"
categories: ["Publications"]
tags: ["Csharp","LinkedIn","Silverlight","Visual Studio","WPF"]
---

Grâce à Devoteam Luxembourg, je mets actuellement en place une architecture Silverlight, mais ce n'est pas ma première expérience… J'ai déjà mis en place des architectures Silverlight au-dessus d'une couche de services. Dans la plupart des cas, j'ai trouvé de bons raccourcis et quelques astuces sur ce qui est faisable et ce qui ne l'est pas. Le fruit de ma réflexion est présenté dans cet article.

# Cas d'usage

Depuis quelques années, je pratique Silverlight dans un contexte métier. À chaque fois, les clients nous demandent de développer une interface utilisateur avec de la logique métier et de la persistance. La plupart du temps, ils souhaitaient une application CRUD dotée d'une belle interface.  
 

# Objectif

Ces logiciels devaient gérer des données complexes et, pour chaque type de données :

-   Proposer une vue en lecture seule,
-   Proposer une vue en écriture,
-   Gérer les propriétés complexes et les propriétés de navigation en ajoutant ou en supprimant des sous-éléments,
-   Offrir une apparence conforme à la charte de l'entreprise et une expérience utilisateur innovante,

   
J'ai proposé à peu près la même architecture, même avec mon retour d'expérience… Silverlight au-dessus d'une SOA était pour moi la solution naturelle pour de nombreux besoins :

-   Multi-utilisateur
-   Moins de problèmes de déploiement
-   Exposition de services et de ressources pour d'autres applications

[![Global architecture Silverlight](/wp-content/uploads/2011/10/Diapositive1.png "Global")](/wp-content/uploads/2011/10/Diapositive1.png)

Architecture simplifiée

  
 

# Exemple des packages de mon dernier projet

[![](/wp-content/uploads/2011/10/Diapositive4.png "Package diagram")](/wp-content/uploads/2011/10/Diapositive4.png)

Diagramme de packages détaillé

  
L'icône (L) indique que les fichiers sont ajoutés « en tant que lien » dans le projet. Ainsi, modifier le fichier dans sa référence d'origine le modifie partout où il est lié.

# Outils et technologies

Via [NuGet](http://nuget.codeplex.com/ "NuGet"), j'utilise [MVVM Light](http://mvvmlight.codeplex.com/ "MVVM Light"), Entity Framework 4 ainsi que la génération de code T4 de Microsoft avec un [éditeur T4](http://visualstudiogallery.msdn.microsoft.com/60297607-5fd4-4da4-97e1-3715e90c1a23 "T4 Editor").

# En détail

   

[![From database to classes](/wp-content/uploads/2011/10/Diapositive2.png "From database to classes")](/wp-content/uploads/2011/10/Diapositive2.png)

De la base de données aux classes

  
À partir de la base de données, je crée un fichier EDMX qui génère la couche de persistance et les fichiers POCO. Ces fichiers POCO embarquent toute la couche de persistance Entity Framework. Toujours à partir du fichier EDMX, un fichier T4 peut générer les DTO au format MVVM Light ainsi que la configuration AutoMapper.  
Le générateur T4 est un fork de la version Self Tracking Entity. Il génère un fichier par classe pour les DTO et un fichier global qui définit la configuration d'AutoMapper.  
Avec cette configuration, le développeur gagne en réactivité lorsque le format ou la source des données change : il n'a qu'à ajuster les services web et les vues.  
Le choix des DTO permet au développeur d'enrichir l'ensemble généré avec des DTO personnalisés, par exemple pour des fonctionnalités d'autocomplétion.  
Le DTO MVVM généré  
Ce fichier contiendra une propriété MVVM pour chaque propriété correspondante de la classe donnée (avec un appel à RaisePropertyChange, par exemple).

## La configuration AutoMapper générée

Elle génère la configuration du POCO vers le DTO (copie complète) et du DTO vers le POCO, en empêchant la copie de la clé primaire, des propriétés complexes et des propriétés de navigation.

## Le transfert des données

   

[![Data migration through layers](/wp-content/uploads/2011/10/Diapositive3.png "Data migration")](/wp-content/uploads/2011/10/Diapositive3.png)

Migration et conversion des données à travers les couches

  
Voyons maintenant comment les données évoluent dans l'architecture.  
Les données sont stockées dans la base. Via une requête LinQ, la couche métier récupère les données et Entity Framework remplit un POCO. Par défaut, le lazy loading est désactivé, ce qui évite de charger toute la base via AutoMapper ou la sérialisation. C'est à l'utilisateur d'indiquer quelles données sont nécessaires. Une fois le POCO rempli, AutoMapper peut transférer ses données vers un nouveau DTO avant de l'envoyer via WCF.  
Silverlight reçoit les données et peut directement les binder sur les vues.  
Dans l'autre sens, Silverlight peut modifier les données principales et les renvoyer au serveur. La couche métier reçoit alors un DTO. S'il existe déjà, elle le charge et l'écrase grâce à AutoMapper. S'il n'existe pas, elle ajoute les données à la couche de persistance.  
À l'aide d'une méthode statique, il est possible de « fusionner des listes » pour les entités hiérarchiques. Vous trouverez le script ci-dessous et pourrez découvrir le but de la fonction. Il s'inspire de la [solution exposée dans ce fil stackoverflow](http://stackoverflow.com/questions/1633320/reconciling-a-new-bindinglist-into-a-master-bindinglist-using-linq "stackoverflow thread solution exposed here").

```csharp
public static void Reconcile(EntityCollection databaseList,
                                           ObservableCollection dtoList,
                                           Func keySelector,
                                           Func keySelectorDTO,
                                           Func databaseFinder) where T : class where TDTO : class
        {
            Dictionary databaseDict = databaseList.ToDictionary(key => keySelector(key));
            foreach (TDTO dtoObj in dtoList)
            {
                int key = keySelectorDTO(dtoObj);
                T databaseObj = null;
                if (databaseDict.TryGetValue(key, out databaseObj))
                {
                    databaseDict.Remove(key);
                }
                else
                {
                    T databaseObjFound = databaseFinder(key);
                    if (databaseObjFound != null)
                    {
                        databaseList.Add(databaseObjFound);
                    }
                }
            }
            foreach (T removed in databaseDict.Values)
            {
                databaseList.Remove(removed);
            }
        }
```

## Validation

La validation peut être mise en place en créant une classe partielle et en y ajoutant les règles avec FluentValidation. Vous pouvez définir la validation côté serveur et ajouter un lien vers la classe partielle côté client. Avec cette configuration, **vous pouvez valider uniquement côté client, uniquement côté serveur, ou des deux côtés si vous le souhaitez**.  
[Les détails sur la validation sont disponibles ici](http://www.emidee.net/blog/index.php/post/2010/06/28/%5BPostSharp%5D-%5BFluentValidation%5D-Validation-de-classes-gr%C3%A2ce-%C3%A0-IDataErrorInfo)
