---
id: cli-quickstart
sidebar_position: 4
description: Installez la CLI Frenglish, connectez-vous et traduisez vos fichiers de localisation depuis le terminal. Ce guide présente les commandes, les options et les variables d’environnement.
slug: /CLI
---

# Démarrage rapide de la CLI

## Introduction
Une interface en ligne de commande performante pour gérer vos traductions avec Frenglish.ai. Cet outil vous permet de gérer vos projets de traduction, de configurer les paramètres et de générer des traductions pour vos fichiers de localisation, directement depuis votre terminal.

## Fonctionnalités

- 🔐 Authentification sécurisée avec Frenglish.ai
- 📦 Gestion de projets (création de projets ou utilisation de projets existants)
- 🌍 Prise en charge de plusieurs langues
- 📂 Navigation interactive dans les dossiers pour sélectionner les fichiers
- ⚙️ Options de configuration flexibles
- 🔄 Prise en charge des traductions complètes et incrémentielles
- 🧪 Mode test avec prise en charge de données fictives
- 💾 Enregistrement local de la configuration. Toutes les modifications apportées à votre configuration et à vos projets seront répercutées à l’identique sur Frenglish.ai

## Installation

```bash
npm install -g @frenglish/cli
```

## Utilisation

### Commandes de base

```bash
# Login and initiate interactive translation flow
frenglish login

# Translate files based on .env setup
frenglish translate
```

## Parcours interactif
Lorsque vous exécutez `frenglish login`, vous êtes guidé tout au long d’un processus interactif de configuration et de traduction :
1. **Authentification** : ouvre votre navigateur pour une connexion sécurisée
2. **Sélection du projet** : choisissez de créer un projet ou d’utiliser un projet existant
3. **Configuration** : définissez, mettez à jour ou confirmez vos paramètres de traduction :
   - Nom du projet
   - Langue source
   - Langues cibles
   - Chemins de traduction
   - Règles de traduction
4. **Traduction** : possibilité de lancer la traduction immédiatement

## Configuration locale
Le parcours interactif de la CLI enregistre votre configuration dans le fichier `frenglish.config.json` à la racine de votre projet. Cette configuration comprend :
- Nom du projet
- Chemins de traduction
- Paramètres de langue
- Règles de traduction

et plus encore

## Exemples de commandes sans le parcours interactif

```bash
# Basic translation with default settings
frenglish translate

# Translation with custom path
frenglish translate --path ./src/locales

# Full translation with custom configuration
frenglish translate --isFullTranslation --partialConfig '{"languages":["fr","es"]}'

# Translation using a configuration file
frenglish translate --partialConfig "./config.json"
```

### Options de traduction
Lorsque vous exécutez `frenglish translate`, vous pouvez utiliser les options suivantes :

```bash
--apiKey <key>           # Frenglish API key (or set via FRENGLISH_API_KEY)
--path <path>           # Custom path for translation
--isFullTranslation     # Perform a full translation (overwrites existing translations)
--partialConfig <json>  # Partial config as JSON string or file path
```

#### Variables d’environnement \[FACULTATIF]
Vous n’en avez besoin que si vous n’utilisez pas `frenglish.config.json`, le fichier que `frenglish login` crée à la racine de votre projet pour enregistrer vos paramètres.

```bash
FRENGLISH_API_KEY=<your_api_key>
TRANSLATION_PATH=<path_to_source_files>
TRANSLATION_OUTPUT_PATH=<path_for_translated_files>
EXCLUDED_TRANSLATION_PATH=<json_array_of_excluded_paths>
```

## Assistance
Pour en savoir plus, consultez [https://www.frenglish.ai](https://www.frenglish.ai)