---
description: Frenglish SDKまたはAPIを使って、ルールで翻訳のトーンやスタイルを設定し、用語集で製品名や重要な用語の訳を固定します。
---

# 翻訳ルールと用語集
Frenglish によるコンテンツの翻訳方法は、次の2つの方法で制御できます。
- **ルール**: トーン、スタイル、製品に関する指示を自然言語で記述します。
- **用語集**: 製品名や業界用語など、特定の用語に対する固定の翻訳を指定します。

どちらもプロジェクトの**プライベート API キー**を使って設定します。用語集メソッドには `@frenglish/sdk` 1.0.67 以降が必要です。

```ts
import { FrenglishSDK } from '@frenglish/sdk'

const frenglish = FrenglishSDK(process.env.FRENGLISH_API_KEY!)
```

---

## ルール \{#rules}
ルールは、翻訳者に向けた平易な言葉で書く指示です。製品や対象読者に関する背景情報も記載できます。`rules`と`rulesPerLanguage`の2つのフィールドについては、[SDKリファレンス](./methodDescriptions.md#translation-rules)で説明しています。プロジェクトに保存するには、次のようにします。

```ts
await frenglish.updateConfiguration({
  rules: 'We sell project management software to construction firms. Keep product names in English. Friendly, direct tone.',
  rulesPerLanguage: [
    { language: 'fr', rules: 'Use "vous".' },
    { language: 'de', rules: 'Use "Sie".' },
  ],
})
```

> **リスト全体を送信してください。** `rulesPerLanguage` は全体がまとめて保存されます。毎回すべての言語を含めてください。含めなかった言語のルールは失われます。

プロジェクトに保存された設定を変更せずに、1回の翻訳にルールを適用するには、[`translate`](./methodDescriptions.md#translate) の `partialConfig` 引数、または CLI の `--partialConfig` オプションでルールを渡します。

---

## 用語集

### 用語の追加または更新
翻訳先言語ごとに1つのエントリを送信します。各エントリには1つの `glossary` ファイルがあり、その内容は原文の用語と希望する翻訳を対応付けた JSON 文字列です。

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

保存すると、送信した用語が追加または更新され、それ以外の用語は保持されます。名前を翻訳せずに残すには、上記の「Acme Planner」のように、原文と訳文に同じ名前を指定します。

### 用語集の取得

```ts
const glossary = await frenglish.getGlossaryEntries()
// [{ language: 'fr', files: [{ fileId: 'glossary', content: '{"site manager":"chef de chantier", ...}' }] }, ...]
```

結果には翻訳先言語ごとに1つのエントリが含まれ、`saveGlossaryEntries` に渡すものと同じ形式です。

### 用語の変更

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

新しい翻訳は指定した言語に適用されます。原文の用語の変更（`newKey`）はすべての言語に適用されます。

プロジェクトに複数の翻訳先言語がある場合、言語の指定は必須です。指定しないとリクエストは拒否されます。

### 用語の削除
原文のテキストで用語を指定します。

```ts
// Remove the French translation only
await frenglish.deleteGlossaryEntries(['site manager'], 'fr')

// Remove the term from every language
await frenglish.deleteGlossaryEntries(['Acme Planner'])
// { success: true, removed: 2 }
```

`removed` は削除されたエントリの数を示します。

---

## 知っておくと便利なこと

- **変更は新しい翻訳に適用されます。** 翻訳済みのテキストについては、既存の翻訳が維持されます。新しいルールと用語集を使って既存のコンテンツを再翻訳するには、完全翻訳を実行します。[`translate`](./methodDescriptions.md#translate) で `isFullTranslation` を `true` に設定するか、CLI の `--isFullTranslation` オプションを使います。
- **用語集は重要な用語に絞りましょう。** 製品名、業界用語、複数の訳し方がある単語などを登録します。
- **ダッシュボードと CLI。** ルールと用語集はダッシュボードでも管理できます。CLI では `frenglish login` を通じてルールを設定できますが、用語集用のコマンドはありません。

---

## SDK を使わない場合
同じ操作は、`https://api.frenglish.ai` への `POST` リクエストでも実行できます。JSON ボディの `apiKey` にプライベート API キーを指定してください。

| エンドポイント                                        | ボディ                                                               |
| ---------------------------------------------- | ----------------------------------------------------------------- |
| `/api/configuration/update-translation-config` | `{ apiKey, partiallyUpdatedConfig: { rules, rulesPerLanguage } }` |
| `/api/project/save-project-glossary`           | `{ apiKey, entries }`                                             |
| `/api/project/get-project-glossary`            | `{ apiKey }`                                                      |
| `/api/project/modify-project-glossary-entries` | `{ apiKey, entries, language }`                                   |
| `/api/project/delete-project-glossary-entries` | `{ apiKey, entries, language }`                                   |

`entries` は上記の形式を使用します。ただし、`modify-project-glossary-entries` では、変更のリストを JSON 文字列にする必要があります。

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