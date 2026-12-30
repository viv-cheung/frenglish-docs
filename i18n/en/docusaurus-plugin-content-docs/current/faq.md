---
id: FAQ
sidebar_position: 4
description: Answers about Frenglish translation quality, speed, supported languages, what gets translated, and how extra words are billed.
slug: /FAQ
---

# Frequently asked questions

## How do I know the quality is good?
The Frenglish bot goes through the following validation steps:
- Multiple reflection and review loops to ensure the translation follows your specified rules and sounds natural
- Has an implicit learning feature to teach itself rules based on manually changed translation files
- Translations are sent to human translators for quality validation every quarter
- The METEOR score (a standardized translation quality test) is measured regularly; this test will translate content to the target language and back to its origin language. A score will be given by comparing the original values against the back-translation values
- Our docs and website have been entirely translated by the Frenglish bot! Therefore, the quality of the translation is transparent and a benchmark for what you should expect

## How long should I expect for my translation files to be completed?
It depends on how much text you are translating. Typically, expect about 1 minute per file. This is because the Frenglish bot goes through multiple validation steps to ensure the quality of the translation is high before outputting a result.

## Not everything in my file requires translation, how do you pick and choose what to translate?
The Frenglish bot will translate only relevant content depending on the file type. For example:

**Markdown Files**
- Code will not be translated

**PO Files**
- Comments, msgid, and other PO metadata will not be translated or count as translated content

**JSON Files**
- Keys will not be translated and only the values will be translated

## Do you just support French translations?
No, the name "Frenglish" was chosen to represent its Quebec company origins. Many Quebecers use the term "Frenglish" to refer to how they converse (by mixing in both French and English in natural dialogue). 

We support the following languages:

Arabic, Chinese, Czech, Danish, Dutch, English, Filipino (Tagalog), Finnish, French, German, Greek, Hebrew, Hungarian, Indonesian, Italian, Japanese, Korean, Malay, Norwegian, Polish, Portuguese, Romanian, Russian, Spanish, Swedish, Thai, Turkish, and Vietnamese.

## What happens if I close a PR from Frenglish?
The content contained in that PR will NOT be translated in future Frenglish PRs. Only close a Frenglish PR if you don't want its content to be translated. You can always edit the text in the Frenglish PR and merge it

## Are code snippets translated?
No, code snippets are not translated and DO NOT count towards your translated words usage

## How does overage work?
If you use more words than your plan includes, the extra words are charged at your plan's price per extra word (see [pricing](https://www.frenglish.ai/pricing)). You are charged each time the unpaid extra words reach $100, and for any amount left when a new monthly period starts. Each word is charged once.

On our current paid plans, the charge for extra words has a monthly maximum, so a month never costs more than the next plan up. Once you reach the next plan's word limit, new translations stop until you upgrade or a new period starts.

The Free plan has no extra word charges.

## What happens if I upgrade my plan AFTER I entered overage?
Extra words you already paid for this month carry over to your new plan, so you never pay twice for the same word
