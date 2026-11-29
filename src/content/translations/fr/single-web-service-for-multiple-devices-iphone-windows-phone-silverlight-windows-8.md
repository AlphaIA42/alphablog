---
title: "Un seul web service pour plusieurs plateformes (iPhone, Windows Phone, Silverlight, Windows 8)"
date: "2012-01-20"
lang: "fr"
description: "Chez Devoteam Luxembourg, notre objectif était de développer une application multiplateforme. Nous avons développé un ensemble d'applications reposant sur un unique « serveur de web services ». Une version iPhone, iPad, Android avec Se"
categories: ["Technical tutorials","Windows Phone 7"]
tags: ["Csharp","LinkedIn","Silverlight","Visual Studio","WCF","Windows 8","WindowsPhone7"]
---

Chez Devoteam Luxembourg, notre objectif était de développer une application multiplateforme.  
Nous avons développé un ensemble d'applications reposant sur un unique « serveur de web services ».

-   Une version iPhone, iPad et Android avec Sencha Touch
-   Une version native Windows Phone 7
-   Une version Silverlight
-   Une version Windows 8 basée sur WinRT

Cet article traite uniquement de la consommation des web services sur ces 4 versions. Nous avons ajouté quelques contraintes, comme l'activation du HTTPS pour renforcer la sécurité, l'optimisation de la vitesse pour les appareils mobiles, etc. Quelle est la conclusion de l'aventure ?! 🙂  

[![Global architecture](/wp-content/uploads/2012/01/GlobalArchitecture.png "GlobalArchitecture")](/wp-content/uploads/2012/01/GlobalArchitecture.png)

Architecture globale

# iPhone, iPad et Android

Nous avons mis en place du JSON pour la première fois pour l'iPhone, et c'était simple côté iPhone. En revanche, WCF s'est montré un peu plus récalcitrant…  
Voici un exemple d'en-tête de service :

```csharp
[OperationContract]
[WebInvoke(Method = "POST", UriTemplate = "SendRequest", RequestFormat = WebMessageFormat.Json, ResponseFormat = WebMessageFormat.Json)]
public string SendRequest(Stream multipartData)
{
```

Nous avons dû parser le flux multipartData et transformer la chaîne JSON avec le JavaScriptSerializer…

# Windows Phone

La configuration WCF a été plus simple.

```csharp
[OperationContract]
public string SendRequest(string login, string password, int requestType, string startDate, string endDate, int startAM, int stopAM)
{
```

En revanche, nous avons dû développer un « installateur automatique de certificat » pour Windows Phone, basé sur [http://wp7certinstaller.codeplex.com](http://wp7certinstaller.codeplex.com/). Si le téléphone ne possède pas le certificat, il est redirigé vers un site web. Impossible d'utiliser des web services non approuvés sans installer le certificat. Comme pour Silverlight et Windows 8, nous n'avons pas accès au ServicePointManager :

```
ServicePointManager.CertificatePolicy = delegate { return true; };
```

# Silverlight

La version Silverlight consomme le même web service que Windows Phone. Là aussi, il fallait obligatoirement installer le certificat client.

# Windows 8

Faute de temps, nous avons renoncé à mettre en place le HTTPS pour Windows 8. Nous utilisons un binding HTTP sur le web service Windows Phone : il s'agit simplement d'un autre endpoint du service Windows Phone.

# Synthèse

Le tableau ci-dessous décrit ce qu'il est possible de faire, avec les configurations prédéfinies :  

[![](/wp-content/uploads/2012/01/Array.png "Array")](/wp-content/uploads/2012/01/Array.png)

Synthèse

  
Pour information, voici le web.config :

```xml
<?xml version="1.0"?>
  <configuration>
    <system.web>
<system.serviceModel>
<bindings>
<wsHttpBinding>
<binding name="IPhoneBinding">
<security mode="Transport">
<transport clientCredentialType="None" />
</security>
</binding>
</wsHttpBinding>
<basicHttpBinding>
<binding name="WP7Binding">
<security mode="Transport"/>
</binding>
<binding name="WP7BindingNoHttps">
</binding>
</basicHttpBinding>
</bindings>
<behaviors>
<endpointBehaviors>
<behavior name="WebBehavior">
<webHttp />
</behavior>
</endpointBehaviors>
<serviceBehaviors>
<behavior name="TimeOffServiceBehaviors">
<serviceMetadata httpsGetEnabled="true" />
<serviceDebug includeExceptionDetailInFaults="true" />
</behavior>
<behavior name="TimeOffApp.TimeOffServiceWP7Behavior">
<serviceMetadata httpsGetEnabled="true" />
<serviceDebug includeExceptionDetailInFaults="true" />
</behavior>
</serviceBehaviors>
</behaviors>
<serviceHostingEnvironment aspNetCompatibilityEnabled="true" />
<services>
<service behaviorConfiguration="TimeOffServiceBehaviors" name="TimeOffApp.TimeOffService">
<endpoint address="" behaviorConfiguration="WebBehavior" binding="wsHttpBinding" bindingConfiguration="IPhoneBinding"
name="IPhoneEP" contract="TimeOffApp.TimeOffService" />
</service>
<service behaviorConfiguration="TimeOffApp.TimeOffServiceWP7Behavior" name="TimeOffApp.TimeOffServiceWP7">
<endpoint address="" binding="basicHttpBinding" bindingConfiguration="WP7Binding" contract="TimeOffApp.TimeOffServiceWP7" />
<endpoint address="" binding="basicHttpBinding" bindingConfiguration="WP7BindingNoHttps" contract="TimeOffApp.TimeOffServiceWP7" />
</service>
</services>
</system.serviceModel>
</system.web>
</configuration>
```
