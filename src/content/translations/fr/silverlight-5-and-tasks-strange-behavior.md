---
title: "Silverlight 5 et les Tasks : un comportement étrange ! (Mis à jour)"
date: "2012-04-11"
lang: "fr"
description: "Cet article aborde un comportement étrange de Silverlight lors de l'utilisation de la TPL (Task Parallel Library). Contexte Vous pouvez avoir besoin d'intégrer un service OData dans Silverlight. Dans ce contexte, vous pourriez"
categories: ["Technical tutorials"]
tags: ["LinkedIn","Silverlight","WPF"]
---

Cet article aborde un comportement étrange de Silverlight lors de l'utilisation de la TPL (Task Parallel Library).

# Contexte

   
Vous pouvez avoir besoin d'intégrer un service **OData** dans **Silverlight**. Dans ce contexte, vous pourriez placer votre code métier dans la partie Silverlight. Cela peut aboutir à une séquence d'appels asynchrones dans Silverlight (comme des poupées russes) :  
  
**Lorsque le serveur lève une exception, celle-ci doit être propagée au client** (avec ou sans message).  
Dans l'exemple qui suit, je vais essayer de créer une adresse dans la base AdventureWorks, sans renseigner les champs obligatoires, puis de l'enregistrer de manière asynchrone. L'enregistrement DOIT lever une exception. Je vais décrire toutes les méthodes utilisées pour y parvenir.

# Constat

#### Version 1 [![](/wp-content/uploads/2012/04/OK.png "OK")](/wp-content/uploads/2012/04/OK.png)

  
La première version est pleinement fonctionnelle et lève une exception dans le callback. Sur un appel unique, on ne voit pas la différence, mais avec des appels multiples et séquencés, le processus peut devenir lourd.  
Grâce à la Task Parallel Library, un nouveau système d'appel basé sur les Task peut être développé avec Silverlight 5.

#### Version 2, avec TPL – ContinueWith [![](/wp-content/uploads/2012/04/OK.png "OK")](/wp-content/uploads/2012/04/OK.png)

  
Le code ci-dessous est lui aussi **fonctionnel**. Nous recevons l'exception et pouvons la gérer.

#### Version 3 – TPL Wait & Result [![](/wp-content/uploads/2012/04/KO.png "KO")](/wp-content/uploads/2012/04/KO.png)

  
Avec ou sans t.Wait(), t.Result doit attendre et bloquer le thread jusqu'à l'arrivée du résultat. Mais ce code n'est **pas fonctionnel**. Le test réussit en l'absence d'exception, mais il bloque lorsque le serveur lève une exception. J'ai fait le même test en WPF (même serveur, même service, référence OData générée en asynchrone) et **WPF ne présente pas ce comportement étrange**.

### Version 4 – TPL avec exception explicite [![](/wp-content/uploads/2012/04/OK.png "OK")](/wp-content/uploads/2012/04/OK.png)

  
Cette version nous permet d'intercepter l'exception lors de l'appel à Wait(). Ce code est **fonctionnel**.

# Conclusion

Ces morceaux de code montrent qu'une exception de service n'est pas correctement interceptée/levée par Silverlight si vous utilisez Wait() ou Result() sans instruction ContinueWith…  
Avez-vous déjà rencontré ce comportement étrange ?  
   
PS : Voici le code source de mes tests : SilverlightApplicationTPL.zip (vous aurez peut-être besoin de la base AdventureWorks et d'un IIS local)  
 

# Mise à jour

Un de mes collègues m'a demandé de vérifier quelques points sur le scénario qui fonctionne et celui qui ne fonctionne pas :  
**Requête OData :** la requête OData est parfaitement envoyée dans les deux cas. Voici les traces Fiddler :  
[![](/wp-content/uploads/2012/04/Fiddler.png "Fiddler")](/wp-content/uploads/2012/04/Fiddler.png)  
**En mode debug**, il est clair que la version ContinueWith lève une exception…  
[![](/wp-content/uploads/2012/04/Version2.png "Version2")](/wp-content/uploads/2012/04/Version2.png)  
… alors que la version t.Result ne lève aucune exception avant l'appel à t.Result, ni avant que le programme ne se bloque :  
[![](/wp-content/uploads/2012/04/Version3.png "Version3")](/wp-content/uploads/2012/04/Version3.png)  
**Fenêtre de sortie** : en comparant les deux cas, on voit que la version 2 lève parfaitement les exceptions :  
[![](/wp-content/uploads/2012/04/Version2Output.png "Version2Output")](/wp-content/uploads/2012/04/Version2Output.png)  
Mais pas la version 3 :  
[![](/wp-content/uploads/2012/04/Version3Output.png "Version3Output")](/wp-content/uploads/2012/04/Version3Output.png)  
Toujours pas de réponse 🙂
