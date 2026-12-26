import React, { useEffect, useState } from 'react';
import { siteConfig } from '../config/site';
import { 
  Star, 
  GitFork, 
  ExternalLink, 
  Code2
} from 'lucide-react';
import { Github } from '../components/Icons';
import ScrollReveal from '../components/ScrollReveal';

export default function GithubFeed() {
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (!siteConfig.githubFeed.enabled) {
      setLoading(false);
      return;
    }

    const fetchRepos = async () => {
      try {
        setLoading(true);
        setError(false);
        const username = siteConfig.githubFeed.username;
        const res = await fetch(
          `https://api.github.com/users/${username}/repos?sort=updated&per_page=${siteConfig.githubFeed.limit || 4}`,
          { headers: { Accept: 'application/vnd.github.v3+json' } }
        );

        if (!res.ok) {
          throw new Error(`GitHub API status: ${res.status}`);
        }

        const data = await res.json();
        if (Array.isArray(data) && data.length > 0) {
          setRepos(data);
        } else {
          setError(true);
        }
      } catch (err) {
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchRepos();
  }, []);

  if (!siteConfig.githubFeed.enabled) {
    return null;
  }

  return (
    <section className="bg-white border-t border-[#E2E8F0] py-14 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Sub-header */}
        <ScrollReveal className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-2 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.14em] text-[#2563EB]">
              <Github className="w-3.5 h-3.5" />
              <span>Open Source &amp; Code</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-extrabold text-[#0F172A] tracking-[-0.025em] mt-1">
              Latest GitHub Activity
            </h3>
          </div>

          <a
            href={siteConfig.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] hover:border-blue-300 hover:bg-[#EFF6FF] text-xs font-semibold text-[#334155] hover:text-[#2563EB] active:scale-[0.98] transition-all duration-200 self-start sm:self-auto"
          >
            <span>Visit @{siteConfig.githubFeed.username}</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </ScrollReveal>

        {/* Loading Skeleton */}
        {loading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((n) => (
              <div key={n} className="p-4 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] animate-pulse space-y-3">
                <div className="h-4 bg-slate-200 rounded w-2/3" />
                <div className="h-3 bg-slate-200 rounded w-full" />
                <div className="h-3 bg-slate-200 rounded w-1/2" />
              </div>
            ))}
          </div>
        )}

        {/* Loaded Repos */}
        {!loading && !error && repos.length > 0 && (
          <ScrollReveal delay={80}>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {repos.map((repo) => (
                <a
                  key={repo.id}
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group p-4 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] hover:bg-white hover:border-blue-300 hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300 ease-smooth flex flex-col justify-between space-y-3"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs font-medium text-[#64748B]">
                      <span className="flex items-center gap-1">
                        <Code2 className="w-3.5 h-3.5 text-[#2563EB]" />
                        <span>{repo.language || 'Embedded C'}</span>
                      </span>
                      <ExternalLink className="w-3.5 h-3.5 text-[#2563EB] opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                    </div>
                    <h4 className="font-mono text-[13px] font-semibold text-[#0F172A] group-hover:text-[#2563EB] transition-colors truncate">
                      {repo.name}
                    </h4>
                    <p className="text-xs font-normal text-[#64748B] line-clamp-2 leading-relaxed">
                      {repo.description || 'Hardware source code, schematics, and embedded firmware repository.'}
                    </p>
                  </div>

                  <div className="flex items-center gap-3 text-xs font-medium text-[#64748B] pt-2 border-t border-[#E2E8F0] tabular-nums">
                    <span className="flex items-center gap-1">
                      <Star className="w-3 h-3 text-amber-500" />
                      <span>{repo.stargazers_count}</span>
                    </span>
                    <span className="flex items-center gap-1">
                      <GitFork className="w-3 h-3" />
                      <span>{repo.forks_count}</span>
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </ScrollReveal>
        )}

        {/* Graceful Fallback if offline / rate-limited / username not found */}
        {!loading && error && (
          <ScrollReveal delay={80}>
            <div className="p-5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <h4 className="text-sm font-bold text-[#0F172A] flex items-center gap-2">
                  <Github className="w-4 h-4 text-[#2563EB]" />
                  Hardware Code Repositories on GitHub
                </h4>
                <p className="text-xs font-normal text-[#64748B] leading-relaxed">
                  Access embedded firmware repositories, EasyEDA/KiCad hardware designs, Verilog work, and documentation on GitHub.
                </p>
              </div>
              <a
                href={siteConfig.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-xs font-semibold text-white shadow-sm active:scale-[0.98] transition-all duration-200 whitespace-nowrap"
              >
                <Github className="w-4 h-4" />
                <span>Open GitHub Profile</span>
              </a>
            </div>
          </ScrollReveal>
        )}

      </div>
    </section>
  );
}
