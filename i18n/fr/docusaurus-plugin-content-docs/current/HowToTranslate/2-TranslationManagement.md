---
id: translationFilesManagement
sidebar_position: 2
description: Deux façons d’organiser vos fichiers de localisation pour que Frenglish puisse les traduire automatiquement, avec des exemples d’arborescences et de chemins de traduction.
slug: /translation-files-management
---

# Organiser vos fichiers de traduction

## Comment structurer vos fichiers de traduction pour les traduire automatiquement

### Option 1 : un dossier par langue

- Le dossier de la langue source doit porter le code de la langue (par exemple « en »)
- Le dossier de la langue source ne doit contenir que les fichiers à traduire
- Le nom de ces fichiers n’a pas besoin de contenir le nom du dossier de la langue source (par exemple, intro.md, about.json, contactUs.po)

**Exemple d’arborescence**
- Les fichiers de traduction seront organisés comme suit. Dans cet exemple, le chemin de traduction serait `docs/locales/*` :

```plaintext
    docs/
    ├─ locales/
        ├─ en/
        │  ├─ common.json
        │  └─ about.json
        └─ fr/
           ├─ common.json
           └─ about.json
```

### Option 2 : le code de langue dans chaque nom de fichier

- Utilisez un dossier parent nommé `locales`, `languages` ou un autre nom indiquant que tous les fichiers qu’il contient sont des fichiers de traduction ou de langue
- Incluez le code de langue dans le nom de chaque fichier
- Les fichiers dont le nom contient le code de votre langue source ne sont pas modifiés. Frenglish traduit leur contenu et enregistre les traductions dans les fichiers dont le nom contient le code de la langue cible correspondante

**Exemple d’arborescence**
- Les fichiers de traduction seront organisés comme suit. Dans cet exemple, le chemin de traduction serait `docs/locales/*` :

```plaintext
    docs/
    ├─ locales/
        ├─ en_common.json
        ├─ en_about.json
        ├─ fr_common.json
        └─ fr_about.json
```