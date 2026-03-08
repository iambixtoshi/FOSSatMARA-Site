import React from 'react';
import styles from './styles.module.css';

type ValueCard = {
  title: string;
  description: string;
  icon: React.ReactNode;
};

function IconCode() {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M9 18L3 12L9 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M15 6L21 12L15 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function IconPeople() {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M16 11C17.6569 11 19 9.65685 19 8C19 6.34315 17.6569 5 16 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M8 11C9.65685 11 11 9.65685 11 8C11 6.34315 9.65685 5 8 5C6.34315 5 5 6.34315 5 8C5 9.65685 6.34315 11 8 11Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M2 19C2.5 16.5 5 15 8 15C11 15 13.5 16.5 14 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M14.5 14.5C15.1 14.3 15.6 14.2 16 14.2C18.2 14.2 19.9 15.2 20.6 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function IconBolt() {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M13 2L3 14H11L9 22L21 10H13L13 2Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
    </svg>
  );
}

const values: ValueCard[] = [
  {
    title: 'Transparency',
    description: 'Open development processes, clear documentation, and accessible code for all community members.',
    icon: <IconCode />,
  },
  {
    title: 'Collaboration',
    description: 'Building together with the global community to create better solutions for everyone.',
    icon: <IconPeople />,
  },
  {
    title: 'Innovation',
    description: 'Pushing the boundaries of what’s possible in digital infrastructure and Bitcoin technology.',
    icon: <IconBolt />,
  },
];

export default function HomepageFeatures(): JSX.Element {
  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <h2 className={styles.title}>Our Values</h2>
        <p className={styles.subtitle}>
          The principles that guide our open source initiatives and community engagement.
        </p>

        <div className={styles.grid}>
          {values.map((v) => (
            <div key={v.title} className={styles.card}>
              <div className={styles.iconWrap}>{v.icon}</div>
              <h3 className={styles.cardTitle}>{v.title}</h3>
              <p className={styles.cardDesc}>{v.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}