import React, { useEffect, useMemo, useState } from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import styles from './projects.module.css';

type Repo = {
  id: number;
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  topics?: string[];
  updated_at: string;
};

const ORG = 'fossatmara';
const API_URL = `https://api.github.com/orgs/${ORG}/repos?per_page=100&type=public&sort=updated`;

function formatCompact(n: number) {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M+`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K+`;
  return `${n}`;
}

function formatDate(iso: string) {
  const d = new Date(iso);
  return d.toLocaleDateString(undefined, { year: 'numeric', month: 'numeric', day: 'numeric' });
}

function Stat(props: { value: string; label: string }) {
  return (
    <div className={styles.stat}>
      <div className={styles.statValue}>{props.value}</div>
      <div className={styles.statLabel}>{props.label}</div>
    </div>
  );
}

function RepoCard({ repo }: { repo: Repo }) {
  const topics = (repo.topics || []).slice(0, 3);
  const extraTopics = Math.max(0, (repo.topics?.length || 0) - topics.length);

  return (
    <a className={styles.card} href={repo.html_url} target="_blank" rel="noreferrer">
      <div className={styles.cardHeader}>
        <span className={styles.repoIcon} aria-hidden="true">⟠</span>
        <div className={styles.repoName}>{repo.name}</div>
      </div>

      <div className={styles.repoDesc}>
        {repo.description || 'No description provided.'}
      </div>

      {(topics.length > 0) && (
        <div className={styles.topicRow}>
          {topics.map((t) => (
            <span key={t} className={styles.topic}>{t}</span>
          ))}
          {extraTopics > 0 && <span className={styles.topic}>+{extraTopics}</span>}
        </div>
      )}

      <div className={styles.metaRow}>
        <div className={styles.metaLeft}>
          {repo.language && (
            <span className={styles.langPill}>
              <span className={styles.langDot} aria-hidden="true" />
              {repo.language}
            </span>
          )}

          <span className={styles.metaItem}>
            <span className={styles.metaIcon} aria-hidden="true">★</span>
            {repo.stargazers_count}
          </span>

          <span className={styles.metaItem}>
            <span className={styles.metaIcon} aria-hidden="true">⑂</span>
            {repo.forks_count}
          </span>
        </div>

        <div className={styles.metaRight}>
          <span className={styles.metaIcon} aria-hidden="true">🗓</span>
          {formatDate(repo.updated_at)}
        </div>
      </div>
    </a>
  );
}

export default function ProjectsPage(): JSX.Element {
  const [repos, setRepos] = useState<Repo[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        setLoading(true);
        setErrorMsg(null);

        const res = await fetch(API_URL, {
          headers: {
            'Accept': 'application/vnd.github+json',
            'X-GitHub-Api-Version': '2022-11-28',
          },
        });

        if (!res.ok) {
          throw new Error(`GitHub API error: ${res.status}`);
        }

        const data = (await res.json()) as Repo[];

        if (!cancelled) {
          setRepos(data);
        }
      } catch (e: any) {
        if (!cancelled) {
          setErrorMsg(e?.message || 'Failed to load repositories.');
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    void load();
    return () => {
      cancelled = true;
    };
  }, []);

  const stats = useMemo(() => {
    const publicRepos = repos.length;
    const totalStars = repos.reduce((acc, r) => acc + (r.stargazers_count || 0), 0);
    const totalForks = repos.reduce((acc, r) => acc + (r.forks_count || 0), 0);

    return {
      publicRepos,
      totalStars,
      totalForks,
    };
  }, [repos]);

  return (
    <Layout title="Projects" description="Explore our open source projects.">
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <h1 className={styles.title}>Open Source Projects</h1>
          <p className={styles.subtitle}>
            Explore our growing collection of open source tools and libraries that power Bitcoin mining operations worldwide.
            Join our community of developers and contribute to the future of decentralized mining.
          </p>

          <div className={styles.ctaRow}>
            <a className={styles.primaryCta} href={`https://github.com/orgs/${ORG}/repositories`} target="_blank" rel="noopener noreferrer">
              View All Repositories
            </a>
            <a className={styles.secondaryCta} href={`https://github.com/${ORG}`} target="_blank" rel="noopener noreferrer">
              GitHub Organization
            </a>
          </div>

          <div className={styles.statsRow}>
            <Stat value={`${stats.publicRepos}+`} label="Public Repositories" />
            <Stat value={formatCompact(stats.totalStars)} label="Total Stars" />
            <Stat value={`${stats.totalForks}`} label="Total Forks" />
            <Stat value="Apache-2.0" label="Default License" />
          </div>
        </div>
      </header>

      <main className={styles.main}>
        <div className={styles.grid}>
          {loading && (
            <div className={styles.stateMsg}>Loading repositories…</div>
          )}

          {!loading && errorMsg && (
            <div className={styles.stateMsg}>
              Could not load repositories. {errorMsg}
              <div className={styles.stateHint}>
                This can happen if you hit GitHub’s unauthenticated rate limit. Refresh in a minute.
              </div>
            </div>
          )}

          {!loading && !errorMsg && repos.map((r) => (
            <RepoCard key={r.id} repo={r} />
          ))}
        </div>
      </main>
    </Layout>
  );
}
