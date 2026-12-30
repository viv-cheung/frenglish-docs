---
id: website-how-it-works
sidebar_position: 2
description: Découvrez comment Frenglish traduit un site web à l’aide d’un proxy inverse, de la configuration DNS et de la mise en cache aux URL traduites, au routage géographique et au sélecteur de langue.
slug: /website-how-it-works
---

# Fonctionnement de la traduction de sites web
Notre système de traduction instantanée de sites web est conçu pour s’intégrer aussi facilement que possible. Ce guide explique les détails techniques de son fonctionnement afin que vous sachiez exactement ce qui se passe lorsqu’une personne visite votre site web via notre proxy de traduction.

## Configuration DNS
Pour utiliser notre service, il vous suffit de faire pointer votre DNS vers notre Worker Cloudflare. Pour cela, mettez à jour vos enregistrements DNS A ou CNAME afin d’acheminer votre trafic via notre proxy.

Par exemple, si votre site web était initialement hébergé sur Vercel ou Netlify, il vous suffit de remplacer l’enregistrement DNS qui pointait vers leurs serveurs périphériques par un enregistrement pointant vers les nôtres. Vous n’avez pas besoin de modifier votre code ni de déployer quoi que ce soit d’autre.

Si vous souhaitez cesser d’utiliser notre service, il vous suffit d’annuler la modification DNS et de faire à nouveau pointer vos enregistrements vers votre fournisseur d’origine. C’est aussi simple que cela.

## Fonctionnement du proxy inverse
Lorsqu’une personne visite votre site web, toutes les requêtes passent par le Worker Cloudflare de Frenglish, qui agit comme un proxy inverse.

Voici comment les requêtes sont traitées :

<div style={{ textAlign: 'center' }}>
  <div style={{ display: 'inline-block', textAlign: 'left' }}>
    <img src="/assets/cloudflare_worker_diag.png" alt="Architecture du Worker Cloudflare" width="800" />

    <div style={{ fontSize: '0.9rem', color: '#666', marginTop: '1px' }}>
      Architecture du Worker Cloudflare
    </div>
  </div>
</div>

1.  **Vérification de la langue**\
    Le proxy examine l’URL pour vérifier si elle contient un code de langue (par exemple, `/fr/about`).

2.  **Détection de la langue d’origine**\
    Si la requête est déjà dans votre langue d’origine (généralement l’anglais), nous la transmettons à votre serveur d’origine et renvoyons le contenu tel quel.

3.  **Processus de traduction**\
    Si la langue demandée diffère de la langue d’origine, nous vérifions si une traduction existe déjà dans notre cache périphérique.
    - Si elle est **en cache**, la version traduite est renvoyée instantanément.
    - Si elle **n’est pas en cache**, nous récupérons le contenu original, le plaçons dans la file d’attente de traduction et présentons entre-temps la version non traduite (généralement en anglais). Une fois la traduction terminée, les personnes suivantes recevront la version traduite et mise en cache.
    - Si elle **n’est pas en cache**, mais qu’elle a déjà été traduite, nous la récupérons depuis Amazon S3, où toutes les traductions sont stockées avec un double chiffrement.

4.  **Mise en cache**\
    Nous utilisons le cache périphérique mondial de Cloudflare pour garantir que les traductions sont fournies rapidement, où que se trouvent vos utilisateurs dans le monde. Notre cache continue de servir le contenu pendant sa revalidation : même lorsqu’une traduction est mise à jour, l’ancien contenu s’affiche immédiatement pendant que le nouveau est préparé en arrière-plan.

## URL traduites
Vous pouvez disposer d’**URL traduites pour chaque langue**, afin de localiser les chemins en plus du contenu. Par exemple :
- **Original (par exemple, en anglais) :** `example.com/about-us`
- **Français :** `example.com/fr/a-propos`
- **Espagnol :** `example.com/es/sobre-nosotros`

Lorsque cette option est activée dans la configuration de votre projet, Frenglish maintient une correspondance entre vos chemins d’URL d’origine et leurs équivalents traduits pour chaque langue. Les liens, les redirections et les plans de site utilisent alors le chemin localisé approprié pour chaque langue et région. Cela améliore à la fois le **référencement** (les moteurs de recherche voient des URL propres à chaque langue) et l’**expérience utilisateur** (les visiteurs voient les URL dans leur langue). Vous pouvez activer et gérer les URL traduites dans les paramètres **Site web** ou de configuration de votre projet, dans le tableau de bord Frenglish.

## Routage géographique
Le **routage géographique** dirige les visiteurs vers une version linguistique en fonction de leur **pays ou région**. Par exemple :
- Visiteurs de France → version française (`/fr/`)
- Visiteurs du Québec → version en français canadien (`/fr-ca/`) si vous utilisez des règles régionales
- Visiteurs d’Espagne → version espagnole (`/es/`)

Dans les paramètres de votre projet, vous configurez des correspondances entre pays et langue, et éventuellement entre région et langue, par exemple pour le Québec. Lorsqu’un utilisateur accède à votre site sans langue dans le chemin d’accès (par exemple `example.com/`), notre proxy peut détecter sa localisation et le rediriger vers la langue appropriée. Ainsi, de nombreux utilisateurs accèdent directement à la bonne version linguistique sans utiliser le sélecteur de langue. **Si un utilisateur a déjà choisi une langue** (par exemple à l’aide du sélecteur de langue), ce choix est enregistré dans des cookies et **prend le pas** sur le routage géographique : lors de ses prochaines visites, il verra donc sa langue préférée au lieu d’être redirigé en fonction de sa localisation. Le routage géographique est facultatif et peut être configuré dans la section **Site web** ou dans la zone de configuration de votre projet sur le tableau de bord Frenglish.

## Que se passe-t-il si notre API est indisponible ?
Si, pour une raison quelconque, notre API de traduction est temporairement indisponible, vos utilisateurs verront toujours votre contenu original dans sa langue par défaut. Notre système de proxy est conçu pour revenir automatiquement à ce contenu afin que votre site reste fonctionnel, même en cas d’interruption des services de traduction.

## Bundle Frenglish
Nous injectons également un petit bundle JavaScript dans votre site, appelé **bundle Frenglish**. Ce script active plusieurs fonctionnalités :
- **Traduction côté client** : il détecte tout nouveau contenu qui apparaît après le chargement initial de la page (par exemple, injecté par JavaScript ou chargé via AJAX) et le traduit automatiquement à l’aide des traductions mises en cache.
- **Interface du sélecteur de langue** : le bundle injecte automatiquement un sélecteur de langue par défaut dans votre site.\
  Vous pouvez personnaliser son apparence et son emplacement à l’aide de notre **outil de création de sélecteur de langue**.

<div style={{ textAlign: 'center' }}>
  <div style={{ display: 'inline-block', textAlign: 'left' }}>
    <img src="/assets/language-selector-config.png" alt="outil de création de sélecteur de langue" width="500" />

    <div style={{ fontSize: '0.9rem', color: '#666', marginTop: '1px' }}>
      Configuration du sélecteur de langue
    </div>
  </div>
</div>

## Héberger le Worker vous-même
Si vous préférez héberger vous-même le Cloudflare Worker sur votre propre compte Cloudflare pour en garder le contrôle total, nous pouvons vous accompagner. [Contactez-nous ici](https://www.frenglish.ai/en/contact) pour en savoir plus.

## Est-ce compatible avec les frameworks qui utilisent beaucoup JavaScript, comme React, Vue ou Next.js ?
Oui. Le bundle Frenglish surveille les modifications du DOM et traduit le contenu à mesure qu’il est affiché côté client. Cela inclut le contenu chargé lors de la navigation côté client dans les frameworks SPA. Nous prenons également en charge la traduction côté serveur des pages prérendues.

## Cela va-t-il ralentir mon site ?
Non. Frenglish est optimisé pour la rapidité. Comme tout est servi en périphérie du réseau via Cloudflare et largement mis en cache, la latence pour les utilisateurs est minimale. Le bundle JavaScript est très léger et non bloquant.

## Combien de temps les traductions restent-elles en cache ?
Les pages mises en cache sont vérifiées toutes les 15 minutes pour détecter les modifications. Entre ces vérifications et pendant l’actualisation d’une page, les visiteurs reçoivent la version en cache.

Pour actualiser plus tôt, ajoutez l’un des paramètres suivants à une URL :
- `?frenglish_bust_cache_local` actualise uniquement cette page. Par exemple : `https://example.com/fr/pricing?frenglish_bust_cache_local`.
- `?frenglish_bust_cache_global` vide le cache de l’ensemble de votre site et force la récupération du nouveau contenu.