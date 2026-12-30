---
id: Translate docusaurus
sidebar_position: 4
description: Richten Sie i18n in Docusaurus ein, übersetzen Sie eine Seite, fügen Sie ein Dropdown-Menü zur Sprachauswahl hinzu und erstellen Sie Ihre Dokumentationswebsite in mehreren Sprachen.
slug: /translate-docusaurus
---

# Eine Docusaurus-Website übersetzen
Ein Beispiel für die Strukturierung von i18n mit Docusaurus finden Sie in der [Frenglish-Dokumentation](https://github.com/viv-cheung/frenglish-docs).

Alternativ übersetzen wir `docs/intro.md` ins Französische.

## i18n konfigurieren
Ändern Sie `docusaurus.config.js`, um die Unterstützung für die Übersetzungsdatei `fr` hinzuzufügen:

```js title="docusaurus.config.js"
export default {
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'fr'],
  },
};
```

## Ein Dokument übersetzen
Kopieren Sie die Datei `docs/intro.md` in den Ordner `i18n/fr`:

```bash
mkdir -p i18n/fr/docusaurus-plugin-content-docs/current/

cp docs/intro.md i18n/fr/docusaurus-plugin-content-docs/current/intro.md
```

Übersetzen Sie `i18n/fr/docusaurus-plugin-content-docs/current/intro.md` von Hand oder mit der [Frenglish CLI](../HowToTranslate/cli/quickstart.md) ins Französische.

## Ihre lokalisierte Website starten
Starten Sie Ihre Website auf Französisch:

```bash
npm run start -- --locale fr
```

Ihre lokalisierte Website ist unter [http://localhost:3000/fr/](http://localhost:3000/fr/) erreichbar und die Seite `Getting Started` ist übersetzt.

**Hinweis:** Während der Entwicklung können Sie jeweils nur eine Sprache verwenden.

## Ein Dropdown-Menü zur Sprachauswahl hinzufügen
Fügen Sie Ihrer Navigationsleiste ein Dropdown-Menü zur Sprachauswahl hinzu, um nahtlos zwischen den Sprachen zu wechseln.

Ändern Sie die Datei `docusaurus.config.js`:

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

Das Dropdown-Menü zur Sprachauswahl erscheint nun in Ihrer Navigationsleiste:

![Dropdown-Menü zur Sprachauswahl](./img/localeDropdown.png)

## Ihre lokalisierte Website erstellen
Erstellen Sie Ihre Website für eine bestimmte Sprache:

```bash
npm run build -- --locale fr
```

Oder erstellen Sie Ihre Website für alle Sprachen gleichzeitig:

```bash
npm run build
```