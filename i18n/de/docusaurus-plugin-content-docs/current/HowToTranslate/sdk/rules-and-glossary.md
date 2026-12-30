---
description: Legen Sie mit Regeln Ton und Stil Ihrer Übersetzungen fest und stellen Sie mit einem Glossar sicher, dass Produktnamen und wichtige Begriffe unverändert bleiben. Nutzen Sie dazu das Frenglish-SDK oder die Frenglish-API.
---

# Übersetzungsregeln und Glossar
Sie können auf zwei Arten steuern, wie Frenglish Ihre Inhalte übersetzt:
- **Regeln**: Anweisungen zu Ton, Stil und Ihrem Produkt, in natürlicher Sprache formuliert.
- **Glossar**: Festgelegte Übersetzungen für bestimmte Begriffe, etwa Produktnamen oder Fachvokabular.

Beides wird mit dem **privaten API-Schlüssel** Ihres Projekts eingerichtet. Die Glossarmethoden erfordern `@frenglish/sdk` ab Version 1.0.67.

```ts
import { FrenglishSDK } from '@frenglish/sdk'

const frenglish = FrenglishSDK(process.env.FRENGLISH_API_KEY!)
```

---

## Regeln \{#rules}
Regeln sind einfach formulierte Anweisungen für den Übersetzer und bieten Platz für Hintergrundinformationen zu Ihrem Produkt oder Ihrer Zielgruppe. Die beiden Felder `rules` und `rulesPerLanguage` werden in der [SDK-Referenz](./methodDescriptions.md#translation-rules) beschrieben. So speichern Sie sie in Ihrem Projekt:

```ts
await frenglish.updateConfiguration({
  rules: 'We sell project management software to construction firms. Keep product names in English. Friendly, direct tone.',
  rulesPerLanguage: [
    { language: 'fr', rules: 'Use "vous".' },
    { language: 'de', rules: 'Use "Sie".' },
  ],
})
```

> **Übermitteln Sie die vollständige Liste.** `rulesPerLanguage` wird als Ganzes gespeichert. Geben Sie jedes Mal alle Sprachen an, da andernfalls die Regeln für ausgelassene Sprachen verloren gehen.

Um Regeln auf eine einzelne Übersetzung anzuwenden, ohne die gespeicherten Projekteinstellungen zu ändern, übergeben Sie sie als `partialConfig`-Argument an [`translate`](./methodDescriptions.md#translate) oder verwenden Sie die CLI-Option `--partialConfig`.

---

## Glossar

### Begriffe hinzufügen oder aktualisieren
Übermitteln Sie einen Eintrag pro Zielsprache. Jeder Eintrag enthält eine einzelne `glossary`-Datei, deren Inhalt ein JSON-String ist, der Ihren Ausgangsbegriff der gewünschten Übersetzung zuordnet.

```ts
await frenglish.saveGlossaryEntries([
  {
    language: 'fr',
    files: [{
      fileId: 'glossary',
      content: JSON.stringify({
        'site manager': 'chef de chantier',
        'Acme Planner': 'Acme Planner',
      }),
    }],
  },
  {
    language: 'de',
    files: [{
      fileId: 'glossary',
      content: JSON.stringify({ 'site manager': 'Bauleiter' }),
    }],
  },
])
```

Beim Speichern werden die übermittelten Begriffe hinzugefügt oder aktualisiert; die übrigen bleiben erhalten. Damit ein Name nicht übersetzt wird, ordnen Sie ihn sich selbst zu, wie oben bei „Acme Planner“.

### Glossar abrufen

```ts
const glossary = await frenglish.getGlossaryEntries()
// [{ language: 'fr', files: [{ fileId: 'glossary', content: '{"site manager":"chef de chantier", ...}' }] }, ...]
```

Das Ergebnis enthält einen Eintrag pro Zielsprache und hat dieselbe Struktur wie die Eingabe für `saveGlossaryEntries`.

### Einen Begriff ändern

```ts
await frenglish.modifyGlossaryEntries(
  [{
    oldKey: 'site manager',          // the source term today
    newKey: 'site manager',          // the source term after the change
    oldValue: 'chef de chantier',    // the translation today
    newValue: 'conducteur de travaux',
  }],
  'fr',
)
// { success: true, language: 'fr', updated: 1 }
```

Die neue Übersetzung gilt für die angegebene Sprache. Ein geänderter Ausgangsbegriff (`newKey`) gilt für alle Sprachen.

Die Sprache muss angegeben werden, wenn Ihr Projekt mehr als eine Zielsprache hat. Ohne diese Angabe wird die Anfrage abgelehnt.

### Begriffe löschen
Geben Sie die Begriffe anhand ihres Ausgangstextes an.

```ts
// Remove the French translation only
await frenglish.deleteGlossaryEntries(['site manager'], 'fr')

// Remove the term from every language
await frenglish.deleteGlossaryEntries(['Acme Planner'])
// { success: true, removed: 2 }
```

`removed` gibt die Anzahl der gelöschten Einträge an.

---

## Gut zu wissen

- **Änderungen gelten für neue Übersetzungen.** Bereits übersetzte Texte behalten ihre aktuelle Übersetzung. Um vorhandene Inhalte mit Ihren neuen Regeln und Ihrem Glossar erneut zu übersetzen, führen Sie eine vollständige Übersetzung durch: Setzen Sie `isFullTranslation` in [`translate`](./methodDescriptions.md#translate) auf `true` oder verwenden Sie die CLI-Option `--isFullTranslation`.
- **Beschränken Sie das Glossar auf relevante Begriffe.** Führen Sie die wichtigen Begriffe auf: Produktnamen, Fachvokabular und Wörter mit mehreren möglichen Übersetzungen.
- **Dashboard und CLI.** Sie können Regeln und das Glossar auch im Dashboard verwalten. In der CLI legen Sie Regeln über `frenglish login` fest; einen Glossarbefehl gibt es dort nicht.

---

## Ohne SDK
Dieselben Vorgänge sind als `POST`-Anfragen an `https://api.frenglish.ai` verfügbar. Geben Sie dabei Ihren privaten API-Schlüssel als `apiKey` im JSON-Body an.

| Endpunkt                                       | Body                                                              |
| ---------------------------------------------- | ----------------------------------------------------------------- |
| `/api/configuration/update-translation-config` | `{ apiKey, partiallyUpdatedConfig: { rules, rulesPerLanguage } }` |
| `/api/project/save-project-glossary`           | `{ apiKey, entries }`                                             |
| `/api/project/get-project-glossary`            | `{ apiKey }`                                                      |
| `/api/project/modify-project-glossary-entries` | `{ apiKey, entries, language }`                                   |
| `/api/project/delete-project-glossary-entries` | `{ apiKey, entries, language }`                                   |

Für `entries` gelten die oben gezeigten Strukturen, mit einer Ausnahme: Übergeben Sie bei `modify-project-glossary-entries` die Liste der Änderungen als JSON-String.

```json
{
  "apiKey": "<your private key>",
  "language": "fr",
  "entries": [{
    "files": [{
      "content": "[{\"oldKey\":\"site manager\",\"newKey\":\"site manager\",\"oldValue\":\"chef de chantier\",\"newValue\":\"conducteur de travaux\"}]"
    }]
  }]
}
```