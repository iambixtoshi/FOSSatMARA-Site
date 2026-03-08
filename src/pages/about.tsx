import React from 'react';
import Layout from '@theme/Layout';
import styles from './about.module.css';

function MissionCard(props: { title: string; body: string; icon: React.ReactNode }) {
  return (
    <div className={styles.card}>
      <div className={styles.iconWrap}>{props.icon}</div>
      <h3 className={styles.cardTitle}>{props.title}</h3>
      <p className={styles.cardBody}>{props.body}</p>
    </div>
  );
}

function IconRocket() {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M5 14c2.5 0 5-2.5 5-5 0-2.5-2.5-5-5-5C3.3 4 2 5.3 2 7c0 2 2 4 3 7Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      <path d="M14 5c5 0 8 3 8 8-3 0-6-1-8-3-2-2-3-5-3-8Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      <path d="M10 14l-3 3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M13 17l-3 3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function IconLeaf() {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M20 3S10 3 6 7c-4 4-3 14-3 14s10 1 14-3c4-4 3-14 3-14Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      <path d="M7 17c3-5 7-9 12-12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function IconGlobe() {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10Z" stroke="currentColor" strokeWidth="2" />
      <path d="M2 12h20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M12 2c3 3 5 7 5 10s-2 7-5 10c-3-3-5-7-5-10s2-7 5-10Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
    </svg>
  );
}

export default function AboutPage(): JSX.Element {
  return (
    <Layout title="About" description="About FOSSatMARA">
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <h1 className={styles.title}>About FOSSatMARA</h1>
          <p className={styles.subtitle}>
            At MARA Holdings, we believe that the future of digital infrastructure lies in open collaboration.
            FOSSatMARA is our commitment to sharing knowledge, tools, and innovations with the global community
            across Bitcoin mining, data centers, and high-performance computing.
          </p>
        </div>
      </header>

      <main className={styles.main}>
        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>Our Mission</h2>

          <div className={styles.grid}>
            <MissionCard
              icon={<IconRocket />}
              title="Accelerate innovation"
              body="Accelerate digital infrastructure innovation through transparent, collaborative development."
            />
            <MissionCard
              icon={<IconLeaf />}
              title="Build sustainable systems"
              body="Build sustainable, efficient solutions for Bitcoin mining, data centers, and compute."
            />
            <MissionCard
              icon={<IconGlobe />}
              title="Grow the community"
              body="Foster a global community of developers, miners, and infrastructure experts."
            />
          </div>
        </div>
      </main>
    </Layout>
  );
}