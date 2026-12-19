---
title: "IK : j'ai fait une appli gratuite pour calculer ses frais kilométriques"
date: "2026-12-19"
lang: "fr"
description: "Pourquoi j'ai développé IK, une appli web gratuite et sans publicité pour tenir ses trajets et calculer ses indemnités kilométriques avec le barème fiscal officiel, et comment ce barème fonctionne."
categories: ["Publications"]
tags: ["Blazor"]
---

Chaque année, au moment de la déclaration de revenus, c'est la même question : est-ce que je déclare mes frais réels ou est-ce que je laisse l'abattement de 10 % ? Et chaque année, pour y répondre, il faut ressortir ses trajets, les additionner, retrouver le bon barème… et finir dans un tableur bricolé à la main.

Pour être honnête, ce tableur, je n'en voulais plus. Du coup, avec AppForce, on a développé **IK**, une petite application web pour tenir ses trajets et calculer ses indemnités kilométriques. Elle est gratuite, sans publicité, et elle est en ligne sur [ik.appforce.fr](https://ik.appforce.fr/).

## Ce que fait l'outil

L'idée de départ est simple : remplacer le tableur par quelque chose d'aussi rapide à remplir, mais qui fait les calculs à votre place.

On travaille avec une feuille par mois et par véhicule. On y saisit ses trajets, et pour chaque trajet il suffit d'indiquer le départ et l'arrivée : la distance entre les deux adresses est calculée automatiquement (via OpenRouteService, avec une mise en cache pour ne pas recalculer dix fois le même aller-retour).

Comme la plupart des trajets reviennent d'un mois sur l'autre (le bureau, un client régulier, le dépôt…), on peut les enregistrer comme modèles et pré-remplir le mois suivant avec les trajets récurrents. On ajuste ensuite ce qui a changé, et c'est tout.

Quand un mois est terminé, on peut verrouiller la feuille pour éviter de la modifier par erreur, puis l'exporter en PDF. C'est ce PDF qu'on garde de côté si l'administration fiscale demande un justificatif.

Côté technique, pour ceux que ça intéresse : c'est une application Blazor, et les données sont hébergées en France.

## Comment marche le barème kilométrique

C'est la partie que j'ai trouvée la moins intuitive au début, donc autant l'expliquer.

Le barème kilométrique fiscal ne donne pas un simple prix au kilomètre. Il dépend de deux choses : la puissance fiscale du véhicule (en CV) et la distance totale parcourue dans l'année à titre professionnel. Pour chaque puissance, il y a trois tranches de distance, et chaque tranche a sa propre formule de la forme :

**montant = d × coefficient + partie fixe**

où *d* est la distance annuelle en kilomètres. Pour une voiture, les tranches sont : jusqu'à 5 000 km, de 5 001 à 20 000 km, et au-delà de 20 000 km. Seule la tranche du milieu a une partie fixe ; les deux autres sont un simple coefficient.

Prenons un exemple avec une voiture de 5 CV qui a parcouru 12 000 km professionnels dans l'année. On est dans la tranche du milieu, dont la formule est d × 0,357 + 1 395. Ce qui donne 12 000 × 0,357 + 1 395 = 5 679 €.

Deux précisions qui comptent :

- le barème applicable pour la déclaration 2026 (revenus 2025) est le même que celui fixé par l'arrêté du 27 mars 2023, il n'a pas bougé depuis ;
- pour un véhicule 100 % électrique, le montant obtenu est majoré de 20 %. Dans l'exemple ci-dessus, on passerait donc à 6 814,80 €.

Les motos et les scooters ont leur propre barème, avec d'autres tranches et d'autres coefficients.

Tout le détail (les cinq puissances fiscales, les trois tranches, les coefficients) est sur la page du [barème kilométrique 2026](https://ik.appforce.fr/bareme-kilometrique-2026), et il y a une page dédiée au [barème kilométrique des motos et scooters](https://ik.appforce.fr/bareme-kilometrique-moto). Si vous roulez en électrique, la page sur les [indemnités kilométriques d'une voiture électrique](https://ik.appforce.fr/indemnites-kilometriques-voiture-electrique) reprend le calcul avec la majoration.

L'application applique ce barème automatiquement : vous saisissez vos trajets, elle choisit la bonne tranche et la bonne formule selon le véhicule.

## Frais réels ou abattement de 10 % ?

C'est un peu la question qui m'a fait démarrer tout ça. Par défaut, l'administration applique un abattement forfaitaire de 10 % sur les salaires. Si vos frais professionnels réels (dont les kilomètres) dépassent ce montant, déclarer aux frais réels peut être plus intéressant. Sinon, l'abattement suffit et il n'y a rien à justifier.

Il n'y a pas de réponse universelle : ça dépend de votre salaire, de la distance parcourue et du véhicule. J'ai essayé de résumer les points à regarder dans une page sur le choix entre [frais réels ou abattement de 10 %](https://ik.appforce.fr/frais-reels-ou-abattement-10).

## Essayer sans créer de compte

Si vous voulez juste avoir une idée du montant, la page d'accueil propose un simulateur gratuit qui ne demande pas de compte : quelques informations sur le véhicule et la distance, et vous avez une estimation tout de suite.

Si le résultat vous convainc de passer aux frais réels, vous pouvez ensuite créer un compte pour suivre vos trajets mois par mois et sortir vos PDF en fin d'année.

L'application est encore jeune, donc j'imagine qu'il reste des choses à améliorer. Si vous l'essayez et que quelque chose vous manque (ou ne marche pas comme prévu), n'hésitez pas à me le dire, ça m'intéresse vraiment.

Le lien, encore une fois : [ik.appforce.fr](https://ik.appforce.fr/).
