---
id: Translate docusaurus
sidebar_position: 4
description: Configurez l’i18n dans Docusaurus, traduisez une page, ajoutez un sélecteur de langue déroulant et générez votre site de documentation en plusieurs langues.
slug: /translate-docusaurus
---

# Traduire un site Docusaurus
Pour voir un exemple de structure i18n avec Docusaurus, consultez [la documentation de Frenglish](https://github.com/viv-cheung/frenglish-docs).

Sinon, traduisons `docs/intro.md` en français.

## Configurer l’i18n
Modifiez `docusaurus.config.js` pour ajouter la prise en charge du fichier de traduction `fr` :

```js title="docusaurus.config.js"
export default {
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'fr'],
  },
};
```

## Traduire un document
Copiez le fichier `docs/intro.md` dans le dossier `i18n/fr` :

```bash
mkdir -p i18n/fr/docusaurus-plugin-content-docs/current/

cp docs/intro.md i18n/fr/docusaurus-plugin-content-docs/current/intro.md
```

Traduisez `i18n/fr/docusaurus-plugin-content-docs/current/intro.md` en français, manuellement ou avec la [CLI Frenglish](../HowToTranslate/cli/quickstart.md).

## Démarrer votre site localisé
Démarrez votre site en français :

```bash
npm run start -- --locale fr
```

Votre site localisé est accessible à l’adresse [http://localhost:3000/fr/](http://localhost:3000/fr/) et la page `Getting Started` est traduite.

**Remarque :** en mode développement, vous ne pouvez utiliser qu’une seule langue à la fois.

## Ajouter un sélecteur de langue déroulant
Pour passer facilement d’une langue à l’autre, ajoutez un sélecteur de langue déroulant à votre barre de navigation.

Modifiez le fichier `docusaurus.config.js` :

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

Le sélecteur de langue déroulant apparaît maintenant dans votre barre de navigation :

![Sélecteur de langue déroulant](./img/localeDropdown.png)

## Générer votre site localisé
Générez votre site pour une langue spécifique :

```bash
npm run build -- --locale fr
```

Ou générez votre site en incluant toutes les langues à la fois :

```bash
npm run build
```