---
description: Frenglishで翻訳するJSONフィールドを選択します。keyFiltersを使ってラベルや見出しを翻訳対象に含め、ID、スラッグ、URL、ルートを除外できます。
---

# JSONキーフィルター
翻訳したい JSON フィールド**だけ**を翻訳できます。SDK の呼び出しで `keyFilters` を使い、ユーザーに表示される文字列（ラベルや見出し）を含め、構造に関わるキー（ID、スラッグ、ルートなど）を除外します。

---

## クイックスタート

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

> **基本方針:** ユーザーに表示されるテキストを含め、ルーティング、データの参照、プログラムのロジックに使われるキーは除外します。

---

## 型（`packages/utils/src/types/configuration.ts` より）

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

`translate(...)` または `translateString(...)` の**呼び出しごとの `PartialConfiguration`** 引数に `keyFilters` を渡します。

---

## パターン構文 \{#pattern-syntax}

- パスは**ドット区切り**です: `meta.title`、`profile.bio`。
- **`*`がない場合**、パターンはその文字列を含むすべてのパスに一致します。`title`は`title`、`meta.title`、`subtitle`に一致し、`id`は`video`にも一致します。
- **`*`がある場合**、パターンの各部分はキー全体に一致する必要があります。`*`は任意の個数のキーまたは配列インデックスを表します。
  - `sections.*.heading` → `sections[0].heading`、`sections[1].heading`、…
  - `*.id` → 任意の深さにある`id`に一致しますが、`video`には一致しません。
  - `*.meta.title` → プレフィックスに関係なく、すべての `meta.title`。
  - `meta.*` → `meta`内のすべてに一致します。
- **優先順位**: `excludeFilters` は `includeFilters` より優先されます。
- **競合**：両方のリストに同じパターンがあると、エラーが返されます。

---

## 例（一般的なケース）

### CMS コンテンツ
作成者向けのテキストを翻訳し、システム用のフィールドは除外します。

```ts
keyFilters: {
  includeFilters: ['fields.*.label', 'fields.*.placeholder', 'helpText'],
  excludeFilters: ['fields.*.id', 'fields.*.name', 'fields.*.key']
}
```

### アプリの設定
ユーザーが読む内容をローカライズし、技術的なデフォルト値は除外します。

```ts
keyFilters: {
  includeFilters: ['settings.*.title', 'settings.*.description'],
  excludeFilters: ['settings.*.key', 'settings.*.default']
}
```

### ナビゲーションデータ
構造を維持し、表示されるラベルだけを翻訳します。

```ts
keyFilters: {
  includeFilters: ['nav.*.group', 'nav.*.label'],
  excludeFilters: ['nav.*.path', 'nav.*.slug']
}
```

---

## 最小限の一連の例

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

_`keyFilters` を使うことで、安全で予測しやすく、コードレビューもしやすい翻訳を実現できます。_