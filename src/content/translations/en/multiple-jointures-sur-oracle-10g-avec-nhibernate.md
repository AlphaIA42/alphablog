---
title: "Multiple joins on Oracle 10g with NHibernate"
date: "2010-12-21"
lang: "en"
description: "A few posts mention a bug that occurs with Oracle 10g and NHibernate when performing multiple joins. http://forums.oracle.com/forums/thread.jspa?threadID=412019&tstart=0 https://forum.hibernate.org/v"
categories: ["C# Tutorials"]
tags: ["Astuce","Csharp","Logiciels","Tutoriaux","Visual Studio"]
---

[](/wp-content/uploads/2010/12/oracle_PFE_ECE_FAY_Oracle_AIA.jpg)A few posts mention a bug that occurs with Oracle 10g and [NHibernate](http://nhforge.org/Default.aspx) when performing multiple joins.

-   [http://forums.oracle.com/forums/thread.jspa?threadID=412019&tstart=0](http://forums.oracle.com/forums/thread.jspa?threadID=412019&tstart=0)
-   [https://forum.hibernate.org/viewtopic.php?f=1&t=963196&start=0](https://forum.hibernate.org/viewtopic.php?f=1&t=963196&start=0)

You then get an "ORA-00904" error. Once you read the generated SQL, you realize that the joins following a comma cannot use the aliases declared in the Select.

```sql
left outer join "City" city2_ on address1_.City_id=city2_.Id, "Country" country6_
left outer join Provider_Specialities specialiti3_ on provider0_.Id=specialiti3_.Provider_id
```

So using provider0\_.Id in the second join is invalidated by the "," of the first join.  
The offending code is located in the **Oracle10gDialect.cs** file in NHibernate.Dialect. Here it is:

```csharp
public class Oracle10gDialect : Oracle9iDialect
{
    public override JoinFragment CreateOuterJoinFragment()
    {
        return new ANSIJoinFragment();
    }
}
```

**The simplest workaround is to change the dialect of your SessionFactory from Oracle10 to Oracle9.**
