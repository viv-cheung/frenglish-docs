---
id: intro
sidebar_position: 1
description: Frenglish translates your website, app and documents automatically and keeps every language up to date. See what it supports and how to start.
slug: /intro
---

# Introduction to Frenglish

⏱️ Frenglish helps you generate new translation content or keep existing translations up to date **in no time**.

💸 Keeping all your translation files up to date is expensive and time-consuming. Using Frenglish's integrated automation tool, you can forget about maintaining any of your supported languages. 

🌐 Frenglish can [translate your website](./HowToTranslate/website-support/website-configuration.md) without any change to your code. If your website uses i18n, our tool will directly generate and maintain your translation files.

📊 Developers don't need to learn a new dashboard. With the [GitHub Action](./HowToTranslate/sdk/github-action.md), localization is automated and managed in your GitHub repository.

## Features {#features}

Frenglish is built with a strong focus on the developer and content manager experience.

- **Translation File Support**:
  - The Frenglish bot supports the following file formats. Translated files keep the format of the original:
    - PO files (.po)
    - Markdown (.md, .mdx)
    - JSON (.json)
    - HTML (.html)
    - Word files (.docx, .doc)
    - PowerPoint files (.pptx, .ppt)
- **Docusaurus Example**:
  - Frenglish utilizes Docusaurus to display all the documentation. [View the code](https://github.com/viv-cheung/frenglish-docs) to see how it works!
- **Developer experience**:
  - We optimized for the developer experience with a CLI/SDK solution
  - Never worry about translations again
  - Everyone who has access to your GitHub repository gets the translations
- **Natural Learning**:
  - The longer you use Frenglish, the more attuned our bot will be to your needs. The Frenglish bot learns any time you change a file it translated, and applies those learnings to all future translations.
  - The bot runs through multiple reflections and reviews to evaluate translations and see how it can improve them before you see the final translation files.
- **Quick lead times**:
  - Compared to other translation services on the market, no matter how many translation files you need, they will be ready in minutes. No need to wait days or weeks to receive your translation files!
- **Cost efficient**:
  - We only translate the sections you modified. Therefore, if you have an existing translated file, we go through that file and only translate the content that changed. This is all done automatically for you.
  - We designed this product for start-ups and companies that don't want to spend a big budget on translations. We want your company to succeed and to unlock new audiences ASAP with low cost.

## User feedback {#feedback}

For new feature requests, feel free to reach out to us at support@frenglish.ai. We look forward to hearing from you!

## Frenglish's commitment

We ensure this tool is easy to use by dogfooding our product regularly (using the Frenglish bot internally) and listening to your feedback. This documentation site is open source, so you can see how we implemented i18n and judge the quality of our translations. Additionally, you can see how the bot creates the PRs for translation files.

We ensure great translation quality by going through many iterations of AI reflection, reviews, and learnings. If you make any modifications to a translation file that is not in the origin language, our AI will implicitly learn from these changes and apply them in future translations.

We regularly perform quality assurance tests on our translation files by running standardized translation tests like the METEOR score, sending them to human translators, and continuously gathering user feedback.
