---
id: Translate docusaurus
sidebar_position: 4
description: Docusaurusでi18nを設定し、ページを翻訳して言語選択ドロップダウンを追加し、複数言語のドキュメントサイトをビルドします。
slug: /translate-docusaurus
---

# Docusaurusサイトを翻訳する
Docusaurusでのi18nの構成例については、[Frenglishのドキュメント](https://github.com/viv-cheung/frenglish-docs)をご覧ください。

それでは、`docs/intro.md`をフランス語に翻訳してみましょう。

## i18nを設定する
`docusaurus.config.js`を編集して`fr`翻訳ファイルをサポートしましょう:

```js title="docusaurus.config.js"
export default {
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'fr'],
  },
};
```

## ドキュメントを翻訳する
`docs/intro.md`ファイルを`i18n/fr`フォルダにコピーします:

```bash
mkdir -p i18n/fr/docusaurus-plugin-content-docs/current/

cp docs/intro.md i18n/fr/docusaurus-plugin-content-docs/current/intro.md
```

`i18n/fr/docusaurus-plugin-content-docs/current/intro.md`を、手動または[Frenglish CLI](../HowToTranslate/cli/quickstart.md)を使ってフランス語に翻訳します。

## ローカライズサイトを起動する
サイトをフランス語で起動します:

```bash
npm run start -- --locale fr
```

ローカライズされたサイトは[http://localhost:3000/fr/](http://localhost:3000/fr/)でアクセスでき、`Getting Started`ページも翻訳されています。

:::注意

開発中は、一度に1つの言語しか使えません。

:::

## ロケールドロップダウンを追加する
言語間をスムーズに移動できるように、ナビゲーションバーに言語選択ドロップダウンを追加します。

`docusaurus.config.js`ファイルを編集します:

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

これでナビバーにロケールドロップダウンが表示されます:

![ロケールドロップダウン](./img/localeDropdown.png)

## ローカライズサイトをビルドする
特定のロケール用にサイトをビルドします:

```bash
npm run build -- --locale fr
```

または、すべてのロケールを一度に含めてビルドします:

```bash
npm run build
```