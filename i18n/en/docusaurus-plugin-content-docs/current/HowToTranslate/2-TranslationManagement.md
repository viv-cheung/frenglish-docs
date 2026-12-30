---
id: translationFilesManagement
sidebar_position: 2
description: Two ways to organize your locale files so Frenglish can translate them automatically, with example folder structures and translation paths.
slug: /translation-files-management
---

# Organize your translation files

## How to structure your translation files for automatic translations

### Option 1: one folder per language

- Origin language folder should be named the language code (ex. "en")
- Files inside the origin language folder should only contain files required for translation
- These files do not need to contain the origin language folder name (ex. intro.md, about.json, contactUs.po)

**Example Directory Structure**
   - Translation files will be organized as follows. The translation path for this example would be `docs/locales/*`:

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

### Option 2: the language code in each file name
- Have a parent folder called `locales` or `languages` or a name that symbolizes all the children files are translation/language files
- Name each file with the language code in the filename
- Files with your origin language code are the source and are not changed. Frenglish translates into the files with your target language codes

**Example Directory Structure**
   - Translation files will be organized as follows. The translation path for this example would be `docs/locales/*`:

```plaintext
    docs/
    ├─ locales/
        ├─ en_common.json
        ├─ en_about.json
        ├─ fr_common.json
        └─ fr_about.json
```
