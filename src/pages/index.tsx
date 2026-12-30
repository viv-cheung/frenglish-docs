import React from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import { translate } from '@docusaurus/Translate';
import Layout from '@theme/Layout';
import HomepageFeatures from '@site/src/components/HomepageFeatures';
import { Trans } from '@lingui/macro';

import styles from './index.module.css';

function HomepageHeader() {
  return (
    <header className={clsx('hero hero--primary', styles.heroBanner)}>
      <div className='container'>
        <img
          src='/assets/MainLogo.svg'
          alt='Frenglish'
          className={clsx(styles.mainLogo, 'no-border')}
        />
        <h1 className={clsx('hero__subtitle', styles.hero__subtitle)}>
          <Trans>Set Up Once, Up to Date Translations Forever</Trans>
        </h1>
        <div className={styles.buttons}>
          <Link
            className={clsx(
              'button button--secondary button--lg',
              styles.customButton,
            )}
            to='/docs/intro'
          >
            <Trans>Frenglish Tutorial - 4min ⏱️</Trans>
          </Link>
        </div>
      </div>
    </header>
  );
}

export default function Home(): JSX.Element {
  return (
    <Layout
      title={translate({
        id: 'homepage.title',
        message: 'Website and app translation docs',
      })}
      description={translate({
        id: 'homepage.description',
        message:
          'Learn how to translate your website, app or documents with Frenglish: website setup, SDK, CLI, GitHub Action, translation rules and glossary.',
      })}
    >
      <HomepageHeader />
      <main>
        <HomepageFeatures />
      </main>
    </Layout>
  );
}
