---
title: "Velocity, distributed caching according to Microsoft"
date: "2010-05-25"
lang: "en"
description: "Velocity (the project's code name) is a distributed cache that can be accessed from .Net programs. You can therefore use it on your website, in a distributed server application"
categories: ["C# Tutorials"]
tags: ["Csharp","LinkedIn","Tutoriaux","Visual Studio"]
---

Velocity (the project's code name) is a **distributed cache** that can be accessed from .Net programs. You can therefore use it on your website, in a distributed server application or in any other implementation… It will soon be made generally available to developers, and will also be **available on Azure**.  
Once installed (**based on one master and several slaves**), the cache can be managed through PowerShell. Reportedly, a user interface will be available for the official release.  
On the development side, you simply add the assemblies to your project to use the cache. It is a "Key – Value" cache that can store any type of .Net object.  
Of course, it provides replication and failover, as well as a basic versioning system to handle the "conflicts" you can expect in a distributed setup.  
The most interesting part of this project is its roadmap. It will soon be possible to **query it with LinQ**.  
It will also be possible to **embed executable code** in it, which will allow the data access layer to go through this cache… We can then imagine persistence going through this cache, which would automatically, and "as needed", take care of persisting the data to the database.  
There is also the possibility of a "**client cache**" that takes some load off the server and makes the client application faster, more responsive and less dependent on network access. For now, it is available as a separate executable, but the assembly version will be available soon. On top of that, you can hook up events to notify the client of changes in the server cache.  
As for transport, the cache **relies on WCF technology**, so you can add (simply by editing a configuration file) all the **security and** **protection** features offered by WCF.  
(Article also posted on [www.homonerdicus.com](http://www.homonerdicus.com/?p=67))
