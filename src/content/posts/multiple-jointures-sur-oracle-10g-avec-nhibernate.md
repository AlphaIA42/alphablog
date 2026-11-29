---
title: "Multiple jointures sur Oracle 10g avec NHibernate"
date: "2010-12-21"
lang: "fr"
description: "Quelques posts parlent d’un bug survenant avec oracle 10g et NHibernate lors d’une jointure multiple. http://forums.oracle.com/forums/thread.jspa?threadID=412019&tstart=0 https://forum.hibernate.org/v"
categories: ["C# Tutorials"]
tags: ["Astuce","Csharp","Logiciels","Tutoriaux","Visual Studio"]
---

[](/wp-content/uploads/2010/12/oracle_PFE_ECE_FAY_Oracle_AIA.jpg)Quelques posts parlent d’un bug survenant avec oracle 10g et [NHibernate](http://nhforge.org/Default.aspx) lors d’une jointure multiple.

-   [http://forums.oracle.com/forums/thread.jspa?threadID=412019&tstart=0](http://forums.oracle.com/forums/thread.jspa?threadID=412019&tstart=0)
-   [https://forum.hibernate.org/viewtopic.php?f=1&t=963196&start=0](https://forum.hibernate.org/viewtopic.php?f=1&t=963196&start=0)

Survient alors une erreur « ORA-00904 ». Une fois le code SQL généré lu, on se rend compte que les jointures suivant une virgule sont alors incapable d’utiliser des valeurs déclarées dans le Select.

```sql
left outer join "City" city2_ on address1_.City_id=city2_.Id, "Country" country6_
left outer join Provider_Specialities specialiti3_ on provider0_.Id=specialiti3_.Provider_id
```

donc l’utilisation de provider0\_.Id dans le second join est invalidé par le « , » du premier join.  
Le code incriminé se situe dans le fichier **Oracle10gDialect.cs** dans NHibernate.Dialect. En voici son code :

```csharp
public class Oracle10gDialect : Oracle9iDialect
{
    public override JoinFragment CreateOuterJoinFragment()
    {
        return new ANSIJoinFragment();
    }
}
```

**Le workaround le plus simple à mettre en place est de changer le dialect de votre SessionFactory de Oracle10 vers Oracle9.**
