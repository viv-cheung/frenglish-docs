---
description: Legen Sie fest, welche JSON-Felder Frenglish übersetzt. Verwenden Sie keyFilters, um Beschriftungen und Überschriften einzuschließen und IDs, Slugs, URLs und Routen zu überspringen.
---

# JSON-Schlüsselfilter
Übersetzen Sie **nur** die gewünschten JSON-Felder. Verwenden Sie `keyFilters` im SDK-Aufruf, um sichtbare Texte (Beschriftungen, Überschriften) einzuschließen und strukturelle Schlüssel (IDs, Slugs, Routen usw.) auszuschließen.

---

## Schnellstart

```ts
import { FrenglishSDK } from '@frenglish/sdk'

const fr = FrenglishSDK(process.env.FRENGLISH_API_KEY!)

await fr.translate(
  [JSON.stringify(myJson)],      // content array
  false,                         // full file vs. delta
  ['config.json'],               // file identifiers
  {
    keyFilters: {
      includeFilters: [
        '*.title', '*.subtitle', '*.label',
        'sections.*.heading',
      ],
      excludeFilters: [
        '*.id', '*.slug', '*.path', '*.url',
        '*.routes',
      ],
    },
  }
)
```

> **Faustregel:** Schließen Sie sichtbare Texte ein; schließen Sie Schlüssel aus, die Routing, Suchvorgänge oder Programmlogik steuern.

---

## Typen (aus `packages/utils/src/types/configuration.ts`)

```ts
export interface Configuration {
  id: number;
  projectID: number;
  originLanguage: string | null;
  languages: string[] | null;
  languageSelector: LanguageSelector | null;
  excludedTranslationBlocks: ExcludedTranslationBlock[] | null;
  rules: string | null;
  knowledgeBaseFiles: string[];
  autoMergeToBaseBranch: boolean;
  rulesPerLanguage: Rule[] | null;
  oneTimeTranslation: boolean;
  keyFilters: Filter | null;              // ← use this
  createdAt: string | null;
  lastModifiedAt: string | null;
}

export type PartialConfiguration = Partial<Configuration>;

export interface Filter {
  includeFilters: string[] | null;
  excludeFilters: string[] | null;
}
```

Übergeben Sie `keyFilters` im **aufrufspezifischen `PartialConfiguration`-Argument** an `translate(...)` oder `translateString(...)`.

---

## Mustersyntax \{#pattern-syntax}

- Pfade sind **durch Punkte getrennt**: `meta.title`, `profile.bio`.
- **Ohne `*`** entspricht ein Muster jedem Pfad, der seinen Text enthält. `title` entspricht `title`, `meta.title` und `subtitle`, und `id` entspricht auch `video`.
- **Mit `*`** muss jeder Teil des Musters einem vollständigen Schlüssel entsprechen. Das `*` steht für eine beliebige Anzahl von Schlüsseln oder Array-Positionen:
  - `sections.*.heading` → `sections[0].heading`, `sections[1].heading`, …
  - `*.id` → `id` auf jeder Ebene, aber nicht `video`.
  - `*.meta.title` → jedes `meta.title`, unabhängig vom Präfix.
  - `meta.*` → alles innerhalb von `meta`.
- **Priorität**: `excludeFilters` haben Vorrang vor `includeFilters`.
- **Konflikte**: Steht dasselbe Muster in beiden Listen, wird ein Fehler zurückgegeben.

---

## Beispiele (allgemein)

### CMS-Inhalte
Übersetzen Sie Texte für Autoren; lassen Sie Felder aus, die für die maschinelle Verarbeitung bestimmt sind.

```ts
keyFilters: {
  includeFilters: ['fields.*.label', 'fields.*.placeholder', 'helpText'],
  excludeFilters: ['fields.*.id', 'fields.*.name', 'fields.*.key']
}
```

### App-Einstellungen
Lokalisieren Sie Texte, die Nutzer lesen; ignorieren Sie technische Standardwerte.

```ts
keyFilters: {
  includeFilters: ['settings.*.title', 'settings.*.description'],
  excludeFilters: ['settings.*.key', 'settings.*.default']
}
```

### Navigationsdaten
Behalten Sie die Struktur bei; übersetzen Sie nur sichtbare Beschriftungen.

```ts
keyFilters: {
  includeFilters: ['nav.*.group', 'nav.*.label'],
  excludeFilters: ['nav.*.path', 'nav.*.slug']
}
```

---

## Minimales End-to-End-Beispiel

```ts
import { promises as fs } from 'fs'
import { FrenglishSDK } from '@frenglish/sdk'

const fr = FrenglishSDK(process.env.FRENGLISH_API_KEY!)

const raw = await fs.readFile('input.json', 'utf8')
const out = await fr.translate([raw], false, ['input.json'], {
  keyFilters: {
    includeFilters: ['*.title', '*.subtitle', '*.label'],
    excludeFilters: ['*.id', '*.slug', '*.path', '*.url']
  }
})

// One entry per target language, each with its translated files
for (const { language, files } of out.content ?? []) {
  await fs.writeFile(`output.${language}.json`, files[0].content, 'utf8')
}
```

---

_Verwenden Sie `keyFilters`, damit Übersetzungen sicher, vorhersehbar und leicht im Code-Review zu prüfen sind._