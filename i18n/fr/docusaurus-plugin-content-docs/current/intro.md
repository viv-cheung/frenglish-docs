---
id: intro
sidebar_position: 1
description: Frenglish traduit automatiquement votre site Web, votre application et vos documents, et maintient à jour toutes les versions linguistiques. Découvrez les contenus pris en charge et comment commencer.
slug: /intro
---

# Présentation de Frenglish
⏱️ Frenglish vous aide à générer de nouveaux contenus traduits ou à maintenir vos traductions existantes à jour **en un rien de temps**.

💸 Maintenir tous vos fichiers de traduction à jour coûte cher et prend du temps. Grâce à l’outil d’automatisation intégré de Frenglish, vous n’avez plus à vous soucier de la mise à jour de vos traductions dans les langues prises en charge.

🌐 Frenglish peut [traduire votre site Web](./HowToTranslate/website-support/website-configuration.md) sans aucune modification de votre code. Si votre site utilise l’i18n, notre outil génère et maintient directement vos fichiers de traduction.

📊 Les développeurs n’ont pas besoin d’apprendre à utiliser un nouveau tableau de bord. Avec la [GitHub Action](./HowToTranslate/sdk/github-action.md), la localisation est automatisée et gérée dans votre dépôt GitHub.

## Fonctionnalités \{#features}
Frenglish est conçu en accordant une grande importance à l’expérience des développeurs et des gestionnaires de contenu.
- **Prise en charge des fichiers de traduction** :
  - Le bot Frenglish prend en charge les formats de fichiers suivants. Les fichiers traduits conservent le format de l’original :
    - Fichiers PO (.po)
    - Markdown (.md, .mdx)
    - JSON (.json)
    - HTML (.html)
    - Fichiers Word (.docx, .doc)
    - Fichiers PowerPoint (.pptx, .ppt)
- **Exemple Docusaurus** :
  - Frenglish utilise Docusaurus pour afficher toute sa documentation. [Consultez le code](https://github.com/viv-cheung/frenglish-docs) pour voir comment cela fonctionne !
- **Expérience développeur** :
  - Nous avons optimisé l’expérience développeur grâce à une solution CLI/SDK
  - Ne vous souciez plus jamais des traductions
  - Toute personne ayant accès à votre dépôt GitHub dispose des traductions
- **Apprentissage naturel** :
  - Plus vous utilisez Frenglish, mieux notre bot s’adapte à vos besoins. Le bot Frenglish apprend chaque fois que vous modifiez un fichier qu’il a traduit et tient compte de ce qu’il apprend ainsi dans toutes ses traductions futures.
  - Le bot effectue plusieurs cycles de réflexion et de révision pour évaluer les traductions et déterminer comment les améliorer avant de vous présenter les fichiers traduits définitifs.
- **Délais courts** :
  - Contrairement à ce que proposent les autres services de traduction du marché, vos fichiers traduits seront prêts en quelques minutes, quel que soit leur nombre. Plus besoin d’attendre des jours ou des semaines pour les recevoir !
- **Économique** :
  - Nous traduisons uniquement les sections que vous avez modifiées. Ainsi, si vous disposez déjà d’un fichier traduit, nous le parcourons et ne traduisons que le contenu qui a changé. Tout cela se fait automatiquement pour vous.
  - Nous avons conçu ce produit pour les jeunes entreprises et les sociétés qui ne souhaitent pas consacrer un budget important aux traductions. Nous voulons aider votre entreprise à réussir et à atteindre de nouveaux publics dès que possible, à moindre coût.

## Commentaires des utilisateurs \{#feedback}
Pour demander de nouvelles fonctionnalités, n’hésitez pas à nous contacter à l’adresse [support@frenglish.ai](mailto:support@frenglish.ai). Nous serons ravis de vous lire !

## L’engagement de Frenglish
Nous veillons à ce que cet outil soit facile à utiliser en testant régulièrement notre propre produit (en utilisant le bot Frenglish en interne) et en restant à l’écoute de vos commentaires. Ce site de documentation est open source : vous pouvez donc voir comment nous avons mis en place l’i18n et juger de la qualité de nos traductions. Vous pouvez également voir comment le bot crée les PR pour les fichiers de traduction.

Nous garantissons une excellente qualité de traduction grâce à de nombreux cycles de réflexion, de révision et d’apprentissage par l’IA. Si vous modifiez un fichier de traduction qui n’est pas dans la langue d’origine, notre IA apprend implicitement de ces changements et les applique aux traductions futures.

Nous contrôlons régulièrement la qualité de nos fichiers de traduction en appliquant des méthodes d’évaluation standardisées, comme le calcul du score METEOR, en soumettant les fichiers à des traducteurs et en recueillant en continu les commentaires des utilisateurs.