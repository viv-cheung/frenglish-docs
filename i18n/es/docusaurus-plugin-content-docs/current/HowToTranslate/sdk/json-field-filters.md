---
description: Elige qué campos JSON traduce Frenglish. Usa keyFilters para incluir etiquetas y encabezados, y omitir identificadores, slugs, URL y rutas.
---

# Filtros de claves JSON
Traduce **solo** los campos JSON que quieras. Usa `keyFilters` en la llamada al SDK para incluir cadenas visibles para las personas (etiquetas, encabezados) y excluir claves estructurales (identificadores, slugs, rutas, etc.).

---

## Inicio rápido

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

> **Regla general:** Incluye el texto visible para las personas; excluye las claves que controlan el enrutamiento, las búsquedas o la lógica del programa.

---

## Tipos (de `packages/utils/src/types/configuration.ts`)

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

Pasa `keyFilters` en el argumento **`PartialConfiguration` de cada llamada** a `translate(...)` o `translateString(...)`.

---

## Sintaxis de patrones \{#pattern-syntax}

- Las rutas están **separadas por puntos**: `meta.title`, `profile.bio`.
- **Sin `*`**, un patrón coincide con todas las rutas que contienen su texto. `title` coincide con `title`, `meta.title` y `subtitle`, e `id` también coincide con `video`.
- **Con `*`**, cada parte del patrón debe coincidir con una clave completa. El `*` representa cualquier número de claves o posiciones de un array:
  - `sections.*.heading` → `sections[0].heading`, `sections[1].heading`, …
  - `*.id` → `id` a cualquier profundidad, pero no `video`.
  - `*.meta.title` → cualquier `meta.title`, independientemente del prefijo.
  - `meta.*` → todo lo que hay dentro de `meta`.
- **Precedencia**: `excludeFilters` tiene prioridad sobre `includeFilters`.
- **Conflictos**: usar el mismo patrón en ambas listas genera un error.

---

## Ejemplos generales

### Contenido de un CMS
Traduce el texto visible para los autores; omite los campos destinados a las máquinas.

```ts
keyFilters: {
  includeFilters: ['fields.*.label', 'fields.*.placeholder', 'helpText'],
  excludeFilters: ['fields.*.id', 'fields.*.name', 'fields.*.key']
}
```

### Configuración de la aplicación
Traduce lo que leen los usuarios; ignora los valores técnicos predeterminados.

```ts
keyFilters: {
  includeFilters: ['settings.*.title', 'settings.*.description'],
  excludeFilters: ['settings.*.key', 'settings.*.default']
}
```

### Datos de navegación
Mantén intacta la estructura; traduce solo las etiquetas visibles.

```ts
keyFilters: {
  includeFilters: ['nav.*.group', 'nav.*.label'],
  excludeFilters: ['nav.*.path', 'nav.*.slug']
}
```

---

## Ejemplo mínimo de principio a fin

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

_Usa `keyFilters` para que las traducciones sean seguras, predecibles y fáciles de revisar en el código._