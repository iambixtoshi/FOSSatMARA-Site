import React from 'react';
import Layout from '@theme/Layout';
import styles from './index.module.css';

function ContributeCard(props: { title: string; body: string; icon: React.ReactNode }) {
  return (
    <div className={styles.card}>
      <div className={styles.iconWrap}>{props.icon}</div>
      <h3 className={styles.cardTitle}>{props.title}</h3>
      <p className={styles.cardBody}>{props.body}</p>
    </div>
  );
}

function IconCode() {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M9 18L3 12L9 6M15 6L21 12L15 18"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function IconShield() {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 3l7 4v5c0 5-3.5 8-7 9-3.5-1-7-4-7-9V7l7-4Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function IconUsers() {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M16 11c1.66 0 3-1.34 3-3S17.66 5 16 5M8 11c1.66 0 3-1.34 3-3S9.66 5 8 5M2 19c0-2 3-4 6-4s6 2 6 4M14 15c2.5 0 4.5 1.2 5 3"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function ContributingPage(): JSX.Element {
  return (
    <Layout title="Contributing" description="Contribute to FOSSatMARA">
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <h1 className={styles.title}>Contributing to FOSSatMARA</h1>
          <p className={styles.subtitle}>
            We welcome contributions from developers, miners, and infrastructure experts. By contributing, you agree
            that your submissions will be licensed under the same license as the project (typically Apache-2.0).
          </p>
        </div>
      </header>

      <main className={styles.main}>
        <div className={styles.section}>
          <div className={styles.grid}>
            <ContributeCard
              icon={<IconCode />}
              title="Submit Contributions"
              body="Fork a repository, create a feature branch, and submit a pull request. Please ensure your contribution does not violate third-party rights."
            />
            <ContributeCard
              icon={<IconUsers />}
              title="Follow Guidelines"
              body="Review each repository’s CONTRIBUTING file for project-specific standards, review processes, and coding conventions."
            />
            <ContributeCard
              icon={<IconShield />}
              title="Report Security Issues"
              body="Security issues should be reported privately according to the SECURITY policy in the relevant repository."
            />
          </div>
        </div>
      </main>
    </Layout>
  );
}