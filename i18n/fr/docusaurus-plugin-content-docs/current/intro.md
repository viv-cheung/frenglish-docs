---
id: intro
sidebar_position: 1
description: Frenglish traduit automatiquement votre site web, votre application et vos documents, et maintient toutes les langues à jour. Découvrez les contenus pris en charge et comment commencer.
slug: /intro
---

# Présentation de Frenglish
⏱️ Frenglish t’aide à générer du nouveau contenu traduit ou à garder tes traductions à jour **en un rien de temps**.

💸 Garder tous tes fichiers de traduction à jour, c’est cher et ça prend du temps. Avec l’outil d’automatisation intégré de Frenglish, tu peux oublier la gestion de toutes tes langues supportées.

🌐 Frenglish peut [traduire votre site web](./HowToTranslate/website-support/website-configuration.md) sans aucune modification de votre code. Si votre site utilise l’i18n, notre outil génère et maintient directement vos fichiers de traduction.

📊 Les développeurs n’ont pas besoin d’apprendre à utiliser un nouveau tableau de bord. Avec la [GitHub Action](./HowToTranslate/sdk/github-action.md), la localisation est automatisée et gérée dans votre dépôt GitHub.

## Fonctionnalités \{#features}
Frenglish est conçu avec un fort accent sur l’expérience développeur et celle du gestionnaire de contenu.
- **Support des fichiers de traduction** :
  - Le bot Frenglish prend en charge les formats de fichiers suivants. Les fichiers traduits conservent le format d’origine :
    - Fichiers PO (.po)
    - Markdown (.md, .mdx)
    - JSON (.json)
    - HTML (.html)
    - Fichiers Word (.docx, .doc)
    - Fichiers PowerPoint (.pptx, .ppt)
- **Exemple Docusaurus** :
  - Frenglish utilise Docusaurus pour afficher toute sa documentation. [Consultez le code](https://github.com/viv-cheung/frenglish-docs) pour découvrir son fonctionnement !
- **Expérience développeur** :
  - On a optimisé l’expérience développeur avec une solution CLI/SDK
  - Ne t’inquiète plus jamais pour les traductions
  - Toutes les personnes ayant accès à votre dépôt GitHub bénéficient des traductions
- **Apprentissage naturel** :
  - Plus vous utilisez Frenglish, plus notre bot s’adapte à vos besoins. Le bot Frenglish apprend chaque fois que vous modifiez un fichier qu’il a traduit et tient compte de vos corrections dans toutes ses traductions ultérieures.
  - Le bot effectue plusieurs analyses et vérifications pour évaluer les traductions et déterminer comment les améliorer avant de vous présenter les fichiers de traduction finaux.
- **Délais rapides** :
  - Comparé aux autres services de traduction sur le marché, peu importe le nombre de fichiers à traduire, ils seront prêts en quelques minutes. Plus besoin d’attendre des jours ou des semaines pour recevoir tes fichiers traduits !
- **Économique** :
  - Nous ne traduisons que les sections que vous avez modifiées. Ainsi, si vous disposez déjà d’un fichier traduit, nous le parcourons et ne traduisons que le contenu qui a changé. Tout cela se fait automatiquement.
  - On a conçu ce produit pour les start-ups et les entreprises qui ne veulent pas dépenser un gros budget en traduction. On veut que ta compagnie réussisse et touche de nouveaux publics le plus vite possible et à faible coût.

## Avis des utilisateurs \{#feedback}
Pour demander de nouvelles fonctionnalités, n’hésitez pas à nous contacter à [support@frenglish.ai](mailto:support@frenglish.ai). Nous serons ravis de vous lire !

## L’engagement Frenglish
Pour que cet outil reste simple à prendre en main, nous utilisons régulièrement le bot Frenglish en interne et tenons compte de vos retours. Ce site de documentation est open source : vous pouvez donc voir comment nous avons mis en place l’i18n et juger la qualité de nos traductions. Vous pouvez également voir comment le bot crée les PR pour les fichiers de traduction.

On garantit une super qualité de traduction en passant par plusieurs itérations de réflexion IA, de révisions et d'apprentissages. Si tu modifies un fichier de traduction qui n’est pas dans la langue d’origine, notre IA va apprendre de ces changements et les appliquer dans les prochaines traductions.

On fait régulièrement des tests d’assurance qualité sur nos fichiers de traduction en utilisant des tests standardisés comme le score METEOR, en les envoyant à des traducteurs humains et en recueillant constamment les retours des utilisateurs.