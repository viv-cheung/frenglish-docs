---
id: Translate docusaurus
sidebar_position: 4
description: Set up i18n in Docusaurus, translate a page, add a language dropdown, and build your documentation site in several languages.
slug: /translate-docusaurus
---

# Translate a Docusaurus site

For an example of how to structure i18n with Docusaurus, take a look at [Frenglish's docs](https://github.com/viv-cheung/frenglish-docs).

Otherwise, let's translate `docs/intro.md` to French.

## Configure i18n

Modify `docusaurus.config.js` to add support for the `fr` translation file:

```js title="docusaurus.config.js"
export default {
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'fr'],
  },
};
```

## Translate a doc

Copy the `docs/intro.md` file to the `i18n/fr` folder:

```bash
mkdir -p i18n/fr/docusaurus-plugin-content-docs/current/

cp docs/intro.md i18n/fr/docusaurus-plugin-content-docs/current/intro.md
```

Translate `i18n/fr/docusaurus-plugin-content-docs/current/intro.md` into French, by hand or with the [Frenglish CLI](../HowToTranslate/cli/quickstart.md).

## Start your localized site

Start your site in French:

```bash
npm run start -- --locale fr
```

Your localized site is accessible at [http://localhost:3000/fr/](http://localhost:3000/fr/) and the `Getting Started` page is translated.

:::caution

In development, you can only use one language at a time.

:::

## Add a Locale Dropdown

To navigate seamlessly across languages, add a locale dropdown to your navbar.

Modify the `docusaurus.config.js` file:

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

The locale dropdown now appears in your navbar:

![Locale Dropdown](./img/localeDropdown.png)

## Build your localized site

Build your site for a specific locale:

```bash
npm run build -- --locale fr
```

Or build your site to include all the locales at once:

```bash
npm run build
```
