---
title: "Piloter le volet roulant de la piscine avec un ESP32"
cover: "/wp-content/uploads/2025/07/volet-electrique-o-cover-fins-de-course-avec-telecommande-piscine-center-14951830181.jpg"
date: "2024-08-03"
lang: "fr"
description: "C'est bien connu, les gens de la tech travaillent dur, de jour comme de nuit. Et quelle frustration de voir que l'heure est venue et qu'il faut rester 1’30 devant la fenêtre, le pouce sur le bouton, pour fermer le vol"
categories: ["Publications"]
tags: []
---

C'est bien connu, les gens de la tech travaillent dur, de jour comme de nuit. Et quelle frustration de voir que l'heure est venue et qu'il faut rester 1’30 devant la fenêtre, le pouce sur le bouton, pour fermer le volet roulant, conformément à la réglementation française.

Comme tout technicien le sait, à chaque problème sa solution ! (Un jour, je détaillerai mon système d'arrosage 😜) Je cherchais une solution simple et directe. Je suis tombé sur une chaîne Youtube, [@Abrège](https://www.youtube.com/@Abr%C3%A8ge), qui présentait l'ESP32 couplé à Home Assistant. Voyons tout cela en détail…

## Ce que j'ai en tête…

J'ai déjà un système qui me permet de fermer ce volet roulant, mais la sécurité et la mauvaise qualité de la connexion m'obligent à le changer. Il y a un système à clé pour l'ouvrir ou le fermer manuellement.

L'idée de départ était de court-circuiter directement le système à clé. On peut le faire avec un module relais. Comme on peut le voir, il y a 3 positions. On peut facilement imaginer qu'il ne se passe rien sur le 0 et que le contact se fait sur Ouverture ou Fermeture. Il nous faut maintenant un peu d'intelligence pour piloter ce relais. [@Abrège](https://www.youtube.com/@Abr%C3%A8ge) expliquait à quel point il est simple d'intégrer un ESP32 à HomeAssistant. Comme je fais tourner un serveur domestique (RunTipi) basé sur Kubernetes, simple et plug and play, avec un conteneur HomeAssistant, c'était la solution parfaite. Autre astuce : choisir une tension compatible avec le relais et l'ESP32, à savoir 5V.

Voici le petit schéma :

![](/wp-content/uploads/2024/07/image-2-1024x574.png)

N'étant pas ingénieur en électronique, je ne savais pas comment protéger ce montage (en ajoutant une résistance ou quelque chose du genre). Erratum : seul du 24VDC arrivait du local technique de la piscine 😅. Heureusement, pour la sécurité !

## Matériel

Amazon a été mon meilleur ami 😁. Voici le détail :

-   [Carte convertisseur AC vers DC](https://www.amazon.fr/gp/product/B074DR2VY3) : 8€ (Erratum : heureusement, aucun 220VAC n'arrive près de la piscine. Je me suis rabattu sur un [convertisseur 24VDC vers 5VDC](https://www.amazon.fr/gp/product/B0B58T2YY8))
-   [Relais 5V 2 canaux](https://www.amazon.fr/gp/product/B07GXC4FGP) : 7€
-   [ESP32](https://www.amazon.fr/gp/product/B071P98VTG) : 10€
-   [Coffret de connecteurs JST SM](https://www.amazon.fr/gp/product/B07M64C6N3) : 10€ (il n'en faut que quelques-uns, environ 20 cts)
-   [Fils électriques](https://www.amazon.fr/gp/product/B0CKPJWP98) : 20€ (40 cm réellement utilisés, soit 50 cts)
-   Un fer à souder (pour le côté 220 AC) et quelques Wago

J'ai aussi ajouté quelques connecteurs « faciles à brancher » sur ma version, mais ils ne servaient qu'aux tests.

Voici quelques photos du montage :

## Configuration facile

Une fois le montage terminé, il est temps de débrancher l'ESP32 pour « configurer » la partie logicielle. Première petite difficulté : je ne suis pas directement sur HAOS, mais sur RunTipi, qui est une installation en conteneurs. J'ai donc ajouté dans mon docker-compose une configuration supplémentaire pour ESPHome :

Il est maintenant temps de configurer le firmware de notre ESP32 en se rendant sur le conteneur ESPHome <yourAddress:6052> :

-   Connectez votre ESP32 à votre ordinateur. J'ai dû installer des pilotes sous Windows 11, et **n'oubliez pas d'utiliser un câble USB data !**
-   Ajoutez un nouvel appareil dans ESPHome
-   Nommez-le
-   Sélectionnez le matériel dans la liste (j'ai sélectionné ESP8266 pour la référence donnée précédemment)
-   N'installez pas tout de suite. Éditez le fichier et configurez le wifi auquel la carte se connectera.
-   Enregistrez la nouvelle configuration
-   Cliquez maintenant sur installer, sans oublier d'appuyer sur le bouton Boot directement sur la carte

Si l'installation réussit, vous verrez votre carte active et votre ESP32 apparaîtra dans la liste des appareils de votre réseau.

## Partie logicielle

Une fois l'ESP32 installé sur votre réseau, vous avez accès à votre instance ESP Home, qui liste tous vos ESP.

![](/wp-content/uploads/2024/08/image-1024x255.png)

L'édition du code, pour le développeur de longue date que je suis, a été la partie la plus facile 😁

Voici mon petit code Yaml (c'est la version finale) :

```
substitutions:
  name: esphome-web-e2c40c
  friendly_name: VoletRoulant
  relay_restore_mode: ALWAYS_OFF

esphome:
  name: ${name}
  friendly_name: ${friendly_name}
  min_version: 2024.6.0
  name_add_mac_suffix: false
  project:
    name: esphome.web
    version: '1.0'

esp32:
  board: esp32dev
  framework:
    type: arduino

# Enable logging
logger:

# Enable Home Assistant API
api:

# Allow Over-The-Air updates
ota:
- platform: esphome

# Allow provisioning Wi-Fi via serial
improv_serial:

wifi:
  ssid: "MYRZO"
  password: "YOURPASSWORD"

  ap: 
    ssid: "Esp32FallbackRZO"
    password: "ANOTHERPASSWORD"

# In combination with the `ap` this allows the user
# to provision wifi credentials to the device via WiFi AP.
captive_portal:

dashboard_import:
  package_import_url: github://esphome/example-configs/esphome-web/esp32.yaml@main
  import_full_config: true

# Sets up Bluetooth LE (Only on ESP32) to allow the user
# to provision wifi credentials to the device.
esp32_improv:
  authorizer: none

# To have a "next url" for improv serial
web_server:

switch:
  - platform: gpio
    pin: GPIO21
    name: "Ouverture"
    icon: "mdi:icon7-unlock"
    id: relay1
    interlock: [relay2]
    restore_mode: ${relay_restore_mode}
    on_turn_on:
    - delay: 130s
    - switch.turn_off: relay1

  - platform: gpio
    pin: GPIO22
    name: "Fermeture"
    icon: "mdi:icon7-lock"
    id: relay2
    interlock: [relay1]
    restore_mode: ${relay_restore_mode}
    on_turn_on:
    - delay: 130s
    - switch.turn_off: relay2

button:
  - platform: template
    name: "Stop"
    id: Stop
    icon: "mdi:icon-warning-sign"
    on_press:
      - switch.turn_off: relay1
      - switch.turn_off: relay2
```

1.  Je n'ai pas réussi à utiliser les secrets… C'est pourquoi le mot de passe apparaît ici.
2.  J'ai rencontré un problème d'état initial pendant mes tests, c'est pourquoi j'utilise le restore mode ALWAYS\_OFF (peut-être lié à la dépendance entre les switchs).

Pour écrire ce code, je suis allé sur [https://esphome.io/](https://esphome.io/), qui liste tous les types de composants que l'on peut ajouter en YAML. J'y ai aussi trouvé un petit mécanisme de verrouillage entre switchs (désactiver l'autre quand l'un est activé), bien utile pour le volet roulant de ma piscine, puisqu'on ne peut pas l'ouvrir et le fermer en même temps 😵.

## Premier test

Comme vu précédemment, il y avait quelques anomalies sur l'état des switchs au démarrage de l'ESP32. Le volet se fermait ou s'ouvrait sans aucune commande. Je ne suis pas expert en électronique, mais mes vieux cours d'embarqué parlaient d'état initial. J'ai donc rapidement activé le restore mode pour les valeurs des GPIO. J'ai aussi ajouté des icônes et des libellés qui s'affichent dans Home Assistant. J'ai également dû ajuster les délais d'ouverture et de fermeture.

Éditer et déployer est assez simple (n'oubliez pas de valider avant).

![](/wp-content/uploads/2024/08/image-4-1024x609.png)

Des ajustements qui peuvent être « déployés par les airs » ☁️ :

## Installation

La première installation ressemblait à ceci :

Comme vous pouvez le voir, la LED IN2 est allumée, et non la IN1. Cela signifie qu'il y avait encore des problèmes d'état initial.

Je n'étais pas non plus satisfait, car les cartes se baladaient dans le compartiment. J'ai donc conçu en 3D un petit support d'organisation pour accueillir les 3 cartes :

![](/wp-content/uploads/2024/08/image-2-1024x567.png)

Grâce à Fusion360 et à sa précision au « mm », je n'ai imprimé que deux versions pour que les cartes s'ajustent correctement.

Voici le résultat final :

Mon AnyCubic Vyper fonctionne toujours très bien !

## Test final

En guise de test final, j'ai redémarré plusieurs fois avec toutes les combinaisons d'état des GPIO pour être sûr à 100 %. J'ai aussi testé avec les commandes de la carte. Tout semble fonctionner !
