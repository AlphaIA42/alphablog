---
title: "Un petit moteur de workflow"
cover: "/wp-content/uploads/2013/01/workflow-1.png"
date: "2013-01-12"
lang: "fr"
description: "Dans l'un de mes projets, j'avais besoin de créer un petit système de workflow adapté aux besoins de l'interface. Ce moteur de workflow nécessite des fonctionnalités de base (if, while, foreach, actions simples) et doit aussi pouvoir « s'arrêter et attendre »"
categories: ["C# Tutorials","Technical tutorials"]
tags: ["Csharp","Development","LinkedIn"]
---

Dans l'un de mes projets, j'avais besoin de créer un petit système de workflow adapté aux besoins de l'interface. Ce moteur de workflow nécessite des fonctionnalités de base (if, while, foreach, actions simples) et doit aussi pouvoir « s'arrêter et attendre », par exemple une saisie de l'utilisateur. J'ai créé le mien, car je n'ai pas trouvé mon bonheur parmi les solutions existantes.

> Peu importe, je veux [télécharger tout de suite](http://www.alphablog.org/2013/01/12/a-little-workflow-engine/#download) !

# Dans le ventre de la bête

Le workflow est défini pour un état donné (via une définition générique). Cet état sert de référence à toutes les méthodes intégrées au workflow.

```csharp
Workflow<SimpleState> workflow = new Workflow<SimpleState>()
    .Do(EasyAction);
```

EasyAction est typée comme une Action et se définit ainsi :

```csharp
public void EasyAction(SimpleState state)
{
    state.StateFullVariable = 1;
}
```

Chaque appel de méthode sur la classe Workflow sert à définir le workflow, à l'exception de Start et Unblock.

# Parlons fluent

Je voulais créer un moteur de workflow simple à utiliser et facile à comprendre. Une définition fluent était la bonne approche. Voici le workflow d'une partie de blackjack :

```csharp
_MainWorkflow = new Workflow<GameState>()
    .Do(PrepareGame)
    .DoAndBlock(UserSelection)
    .Do(GiveCards)
    .Foreach(EnumeratePlayerForSplit,
        new Workflow<Tuple<Tuple<int, BlackjackSimplePlayer>, GameState>>()
            .DoAndBlock(PlayerChooseForSplit))
    .Foreach(EnumeratePlayer,
        new Workflow<Tuple<BlackjackSimplePlayer, GameState>>()
            .Foreach(EnumerateHand,
                new Workflow<Tuple<int, Tuple<BlackjackSimplePlayer, GameState>>>()
                    .WhileAndBlock(PlayerChoose, PlayerChoiceNotFinished)))
     .Do(DealerPlay)
     .Do(Resolution);
```

# Que peut-on faire ?

### Enchaîner des actions

On peut enchaîner des actions en appelant :

```csharp
.Do(EasyAction)
.Do(EasyAction2)
```

### Foreach

  
On peut exécuter une action (ou un sous-workflow) pour chaque objet fourni. L'état du workflow est alors converti en un Tuple contenant l'élément de l'itération courante et l'état initial.

```csharp
.Foreach(DynamicEnumerateItem,ActionInForeach);
```

Ou

```csharp
.Foreach(DynamicEnumerateItem,
    new Workflow<Tuple<int, ListState>>()
        .Do(ActionInForeach)
    );
```

### While

  
Voici une définition de while, avec une condition et l'action à exécuter tant que la condition ne renvoie pas false.  
En voici la définition :

```csharp
.While(WhileTest, WhileContent);
```

### If

  
La définition If évalue la condition avant de rediriger vers la bonne action (ou le bon workflow) :

```csharp
.If(TestToTrue, ActionIfTrue, ActionIfFalse);
```

# Bloquer ou ne pas bloquer…

Vous pouvez décider de bloquer l'exécution de votre workflow. Le workflow attendra alors l'appel de la méthode Unblock.

```csharp
Unblock()
```

On peut imaginer ce moteur de workflow branché dans une architecture MVVM, directement dans le ViewModel : un workflow qui pilote directement l'interface et se bloque en attendant une saisie de l'utilisateur avant de poursuivre.

# Téléchargement

Le lien de téléchargement est disponible ici : [https://github.com/alphamax/TinyWorkflow](https://github.com/alphamax/TinyWorkflow)  
Vous trouverez aussi un « how to » ici : [https://github.com/alphamax/TinyWorkflow#tinyworkflow–](https://github.com/alphamax/TinyWorkflow#tinyworkflow--)
