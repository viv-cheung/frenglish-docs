---
id: Translate docusaurus
sidebar_position: 4
description: Configurez l’i18n dans Docusaurus, traduisez une page, ajoutez un menu déroulant de langues et générez votre site de documentation en plusieurs langues.
slug: /translate-docusaurus
---

# Traduire un site Docusaurus
Pour voir un exemple de structure i18n avec Docusaurus, consultez la [documentation de Frenglish](https://github.com/viv-cheung/frenglish-docs).

Sinon, traduisons `docs/intro.md` en français.

## Configurer i18n
Modifie `docusaurus.config.js` pour ajouter le support du fichier de traduction `fr` :

```js title="docusaurus.config.js"
export default {
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'fr'],
  },
};
```

## Traduire un doc
Copie le fichier `docs/intro.md` dans le dossier `i18n/fr` :

```bash
mkdir -p i18n/fr/docusaurus-plugin-content-docs/current/

cp docs/intro.md i18n/fr/docusaurus-plugin-content-docs/current/intro.md
```

Traduisez `i18n/fr/docusaurus-plugin-content-docs/current/intro.md` en français, manuellement ou avec la [CLI Frenglish](../HowToTranslate/cli/quickstart.md).

## Lance ton site localisé
Lancez votre site en français :

```bash
npm run start -- --locale fr
```

Ton site localisé sera accessible à [http://localhost:3000/fr/](http://localhost:3000/fr/) et la page `Getting Started` sera traduite.

**Remarque :** En développement, vous ne pouvez utiliser qu’une seule langue à la fois.

## Ajouter un menu déroulant de langues
Pour passer facilement d’une langue à l’autre, ajoutez un menu déroulant de langues à votre barre de navigation.

Modifie le fichier `docusaurus.config.js` :

```js title="docusaurus.config.js"
export default {
  themeConfig: {
    navbar: {
      items: [
        // highlight-start
        {
          type: 'localeDropdown',
        },
        // highlight-end
      ],
    },
  },
};
```

Le menu déroulant de langues apparaît maintenant dans ta barre de navigation :

![Menu déroulant de langues](./img/localeDropdown.png)

## Construire ton site localisé
Construis ton site pour une langue spécifique :

```bash
npm run build -- --locale fr
```

Ou construis ton site pour inclure toutes les langues en même temps :

```bash
npm run build
```