---
id: translationFilesManagement
sidebar_position: 2
description: Frenglishで自動翻訳できるようにロケールファイルを整理する2つの方法を、フォルダー構成と翻訳パスの例とともに紹介します。
slug: /translation-files-management
---

# 翻訳ファイルを整理する

## 自動翻訳のための翻訳ファイルの構成方法

### 方法1：言語ごとにフォルダーを作成する

- 元言語のフォルダ名は言語コード（例: "en"）にする
- 元言語フォルダ内には翻訳が必要なファイルのみを入れる
- これらのファイル名に元言語フォルダ名を含める必要はありません（例: intro.md, about.json, contactUs.po）

**ディレクトリ構成例**
- 翻訳ファイルは以下のように整理されます。この例の翻訳パスは `docs/locales/*` です:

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

### 方法2：各ファイル名に言語コードを含める

- すべての子ファイルが翻訳・言語ファイルであることを示すような、`locales` や `languages` などの親フォルダを作成する
- 各ファイル名に言語コードを含める
- 翻訳元言語のコードが付いたファイルが原文となり、変更されることはありません。Frenglishは翻訳先言語のコードが付いたファイルに翻訳を書き込みます

**ディレクトリ構成例**
- 翻訳ファイルは以下のように整理されます。この例の翻訳パスは `docs/locales/*` です:

```plaintext
    docs/
    ├─ locales/
        ├─ en_common.json
        ├─ en_about.json
        ├─ fr_common.json
        └─ fr_about.json
```