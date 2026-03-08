import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import styles from './index.module.css';
import HomepageFeatures from '@site/src/components/HomepageFeatures';

function StatsRow() {
  return (
    <div className={styles.statsWrap}>
      <div className={styles.statsInner}>
        <div className={styles.statsGrid}>
        <div className={styles.statCard}>
          <div className={styles.statValue}>50+</div>
          <div className={styles.statLabel}>Open Source Projects</div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statValue}>1.2K+</div>
          <div className={styles.statLabel}>Community Contributors</div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statValue}>99.9%</div>
          <div className={styles.statLabel}>Infrastructure Uptime</div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statValue}>24/7</div>
          <div className={styles.statLabel}>Mining Operations</div>
        </div>
        </div>
      </div>
    </div>
  );
}

function Hero() {
  return (
    <header className={styles.hero}>
      <div className={styles.heroInner}>
        <div className={styles.eyebrow}>Introducing FOSSatMARA</div>

        <h1 className={styles.heroTitle}>
          Powering the Future of
          <br />
          <span className={styles.accent}>Digital Infrastructure</span>
          <br />
          Through Open Source
        </h1>

        <p className={styles.heroSubtitle}>
          MARA Holdings leads innovation in Bitcoin mining, data centers, and high-performance compute.
          Our open source initiative drives collaboration, transparency, and technological advancement
          across the entire digital infrastructure ecosystem.
        </p>

        <div className={styles.ctaRow}>
          <Link className={styles.primaryCta} to="/projects">
            Explore Projects <span className={styles.arrow} aria-hidden="true">→</span>
          </Link>

          <Link className={styles.secondaryCta} to="https://github.com/fossatmara">
            View on GitHub <span className={styles.externalIcon} aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>
      <StatsRow />
    </header>
  );
}

export default function Home(): JSX.Element {
  return (
    <Layout
      title="FOSSatMARA"
      description="Powering the future of digital infrastructure through open source."
      wrapperClassName={styles.homeWrapper}
    >
      <Hero />
      <main className={styles.main}>
        <HomepageFeatures />
      </main>
    </Layout>
  );
}