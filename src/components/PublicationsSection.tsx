import { useState, useEffect, useMemo } from 'react';
import { Check, ChevronDown, ChevronUp, Copy, Quote, Search, X } from 'lucide-react';
import {
  PUBLICATIONS,
  Publication,
  PublicationCategory,
  formatApa,
  formatBibtex,
  formatIeee,
} from '../data/scholarData';

interface PublicationsSectionProps {
  highlightedPubId: string | null;
  onClearHighlight: () => void;
  scholarLastName: string;
}

type FilterOption = 'all' | PublicationCategory;
type CitationFormat = 'bibtex' | 'apa' | 'ieee';

const FILTER_TABS: { id: FilterOption; label: string }[] = [
  { id: 'all', label: 'All Publications' },
  { id: 'serverless-security', label: 'Serverless & Cloud Security' },
  { id: 'distributed-systems', label: 'Distributed Systems & Ledgers' },
  { id: 'algorithms-heuristics', label: 'Algorithms & Heuristics' },
];

const CATEGORY_LABELS: Record<PublicationCategory, string> = {
  'serverless-security': 'Serverless & Cloud Security',
  'distributed-systems': 'Distributed Systems',
  'algorithms-heuristics': 'Algorithms & Heuristics',
};

export function PublicationsSection({
  highlightedPubId,
  onClearHighlight,
  scholarLastName,
}: PublicationsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});
  const [citingPub, setCitingPub] = useState<Publication | null>(null);
  const [citationFormat, setCitationFormat] = useState<CitationFormat>('bibtex');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  useEffect(() => {
    if (!highlightedPubId) return;
    setActiveFilter('all');
    setSearchQuery('');
    setExpandedIds((prev) => ({ ...prev, [highlightedPubId]: true }));
    const element = document.getElementById(highlightedPubId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    const timer = window.setTimeout(() => {
      onClearHighlight();
    }, 3200);
    return () => window.clearTimeout(timer);
  }, [highlightedPubId, onClearHighlight]);

  useEffect(() => {
    if (!citingPub) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setCitingPub(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [citingPub]);

  const counts = useMemo(() => {
    return {
      all: PUBLICATIONS.length,
      'serverless-security': PUBLICATIONS.filter((p) => p.category === 'serverless-security').length,
      'distributed-systems': PUBLICATIONS.filter((p) => p.category === 'distributed-systems').length,
      'algorithms-heuristics': PUBLICATIONS.filter((p) => p.category === 'algorithms-heuristics').length,
    };
  }, []);

  const filteredPublications = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return PUBLICATIONS.filter((pub) => {
      const matchesFilter = activeFilter === 'all' || pub.category === activeFilter;
      if (!matchesFilter) return false;
      if (!query) return true;
      return (
        pub.title.toLowerCase().includes(query) ||
        pub.venue.toLowerCase().includes(query) ||
        pub.authors.some((a) => a.toLowerCase().includes(query)) ||
        String(pub.year).includes(query) ||
        (pub.doi && pub.doi.toLowerCase().includes(query))
      );
    });
  }, [activeFilter, searchQuery]);

  const toggleAbstract = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const getFormattedCitation = (pub: Publication, format: CitationFormat): string => {
    if (format === 'apa') return formatApa(pub);
    if (format === 'ieee') return formatIeee(pub);
    return formatBibtex(pub);
  };

  const handleCopyText = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
        setCopiedKey(key);
        window.setTimeout(() => setCopiedKey(null), 2000);
      } finally {
        document.body.removeChild(textarea);
      }
    }
  };

  return (
    <section id="publications" className="py-20 lg:py-28 border-t border-[#E2E1DC] bg-[#FAFAF9]">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#E2E1DC]">
          <div>
            <p className="text-xs font-mono tracking-wider uppercase text-[#525866]">
              02. Publications
            </p>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-medium tracking-tight text-[#141619]">
              Selected Bibliography
            </h2>
            <p className="mt-2.5 text-sm text-[#525866] max-w-xl">
              Peer-reviewed journal articles and international conference publications in serverless cloud-edge security, continuous-time deep learning, lightweight SLMs, and distributed consensus. Click any paper to expand its abstract or export a formatted citation.
            </p>
          </div>

          <div className="text-xs font-mono text-[#525866] tabular-nums">
            Showing {filteredPublications.length} of {PUBLICATIONS.length} works · 2021–2026
          </div>
        </div>

        {/* Interactive Filter Bar & Search */}
        <div className="py-6 flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#E2E1DC]">
          <div
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#EFECE6] rounded-md self-start"
            role="tablist"
            aria-label="Filter publications by research area"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-sm transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-white text-[#141619] shadow-xs'
                      : 'text-[#525866] hover:text-[#141619]'
                  }`}
                >
                  {tab.label}{' '}
                  <span className="font-mono text-[11px] opacity-75 tabular-nums">
                    ({counts[tab.id]})
                  </span>
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-72">
            <Search
              className="w-4 h-4 text-[#525866] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter by title, co-author, venue..."
              aria-label="Search publications"
              className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-[#E2E1DC] rounded-md text-[#141619] placeholder:text-[#7A818F] focus:border-[#1B3B6F] focus:outline-none"
            />
          </div>
        </div>

        {/* Chronological Archival Rows */}
        {filteredPublications.length === 0 ? (
          <div className="py-16 text-center border-b border-[#E2E1DC]">
            <p className="font-serif text-lg text-[#141619]">No matching publications found.</p>
            <p className="mt-1 text-sm text-[#525866]">
              Try clearing your search query or switching to All Publications.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveFilter('all');
                setSearchQuery('');
              }}
              className="mt-4 px-4 py-2 text-xs font-semibold text-[#1B3B6F] border border-[#1B3B6F]/30 hover:bg-[#1B3B6F]/5 rounded-md transition-colors cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="divide-y divide-[#E2E1DC] border-b border-[#E2E1DC]">
            {filteredPublications.map((pub) => {
              const isExpanded = Boolean(expandedIds[pub.id]);
              const isHighlighted = highlightedPubId === pub.id;
              return (
                <article
                  key={pub.id}
                  id={pub.id}
                  className={`py-7 transition-colors ${
                    isHighlighted ? 'bg-[#1B3B6F]/[0.05] -mx-4 px-4 rounded-sm' : ''
                  }`}
                >
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 items-start">
                    {/* Left Year Margin */}
                    <div className="md:col-span-2 flex md:flex-col items-baseline justify-between md:justify-start gap-1.5">
                      <span className="font-mono text-sm font-medium text-[#141619] tabular-nums">
                        {pub.year}
                      </span>
                      <span className="text-xs text-[#525866]">
                        {CATEGORY_LABELS[pub.category]}
                      </span>
                    </div>

                    {/* Center Bibliographic Record */}
                    <div className="md:col-span-10">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#525866]">
                        <span className="italic font-serif text-[13px] text-[#2D323B]">
                          {pub.venue}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono text-[11px]">{pub.publisherSeries}</span>
                      </div>

                      <h3 className="mt-2 font-serif text-lg sm:text-[21px] font-medium text-[#141619] leading-snug">
                        <button
                          type="button"
                          onClick={() => toggleAbstract(pub.id)}
                          className="text-left hover:text-[#1B3B6F] transition-colors cursor-pointer"
                          aria-expanded={isExpanded}
                        >
                          {pub.title}
                        </button>
                      </h3>

                      <p className="mt-2 text-sm text-[#3F4550]">
                        {pub.authors.map((author, idx) => {
                          const isSelf =
                            author.toLowerCase().includes(scholarLastName.toLowerCase()) ||
                            author === 'Deepanjan Mitra';
                          return (
                            <span key={`${pub.id}-${author}`}>
                              <span
                                className={
                                  isSelf
                                    ? 'font-semibold text-[#141619] underline decoration-[#1B3B6F]/40 underline-offset-4'
                                    : ''
                                }
                              >
                                {author}
                              </span>
                              {idx < pub.authors.length - 1 ? ', ' : ''}
                            </span>
                          );
                        })}
                      </p>

                      {/* Inline Action Bar */}
                      <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs">
                        <button
                          type="button"
                          onClick={() => toggleAbstract(pub.id)}
                          className="inline-flex items-center gap-1 font-semibold text-[#141619] hover:text-[#1B3B6F] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                          aria-expanded={isExpanded}
                        >
                          {isExpanded ? (
                            <>
                              Hide Abstract
                              <ChevronUp className="w-3.5 h-3.5" />
                            </>
                          ) : (
                            <>
                              Read Abstract
                              <ChevronDown className="w-3.5 h-3.5" />
                            </>
                          )}
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            setCitingPub(pub);
                            setCitationFormat('bibtex');
                          }}
                          className="inline-flex items-center gap-1 font-semibold text-[#1B3B6F] hover:text-[#132A52] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                        >
                          <Quote className="w-3.5 h-3.5" />
                          Cite (BibTeX / APA / IEEE)
                        </button>

                        {pub.doi && (
                          <button
                            type="button"
                            onClick={() =>
                              handleCopyText(`https://doi.org/${pub.doi}`, `doi-${pub.id}`)
                            }
                            className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#525866] hover:text-[#141619] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                            title="Copy DOI link"
                          >
                            {copiedKey === `doi-${pub.id}` ? (
                              <>
                                <Check className="w-3.5 h-3.5 text-[#1B3B6F]" />
                                <span className="text-[#1B3B6F]">DOI Copied</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3 h-3" />
                                <span>DOI: {pub.doi}</span>
                              </>
                            )}
                          </button>
                        )}
                      </div>

                      {isExpanded && (
                        <div className="mt-5 pt-5 border-t border-[#E2E1DC] bg-white p-5 rounded-sm">
                          <h4 className="text-xs font-mono uppercase tracking-wider text-[#525866]">
                            Abstract
                          </h4>
                          <p className="mt-2 text-sm leading-[1.75] text-[#2D323B] max-w-3xl">
                            {pub.abstract}
                          </p>

                          <h4 className="mt-5 text-xs font-mono uppercase tracking-wider text-[#525866]">
                            Key Highlights
                          </h4>
                          <ul className="mt-2 space-y-1.5 text-sm text-[#2D323B]">
                            {pub.keyTakeaways.map((point) => (
                              <li key={point} className="flex gap-2.5">
                                <span className="font-mono text-[#1B3B6F] select-none">—</span>
                                <span>{point}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {/* Citation Modal */}
      {citingPub && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#141619]/60 backdrop-blur-[2px] p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cite-modal-title"
          onClick={() => setCitingPub(null)}
        >
          <div
            className="bg-[#FAFAF9] border border-[#E2E1DC] rounded-md max-w-2xl w-full shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-4 border-b border-[#E2E1DC] flex items-center justify-between gap-4">
              <h3 id="cite-modal-title" className="font-serif text-lg font-medium text-[#141619]">
                Export Citation
              </h3>
              <button
                type="button"
                onClick={() => setCitingPub(null)}
                className="inline-flex items-center justify-center w-9 h-9 text-[#525866] hover:text-[#141619] hover:bg-[#F3F2EE] rounded-md cursor-pointer"
                aria-label="Close citation dialog"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6">
              <p className="text-sm font-medium text-[#141619] leading-snug">{citingPub.title}</p>
              <p className="mt-1 text-xs text-[#525866]">
                {citingPub.venue} · {citingPub.year}
              </p>

              <div className="mt-5 inline-flex items-center gap-1 p-1 bg-[#EFECE6] rounded-md">
                {(['bibtex', 'apa', 'ieee'] as CitationFormat[]).map((fmt) => (
                  <button
                    key={fmt}
                    type="button"
                    onClick={() => setCitationFormat(fmt)}
                    className={`px-3 py-1.5 text-xs font-medium uppercase tracking-wide rounded-sm transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      citationFormat === fmt
                        ? 'bg-white text-[#141619] shadow-xs'
                        : 'text-[#525866] hover:text-[#141619]'
                    }`}
                  >
                    {fmt}
                  </button>
                ))}
              </div>

              <pre className="mt-4 p-4 bg-white border border-[#E2E1DC] rounded-sm text-xs font-mono text-[#141619] overflow-x-auto whitespace-pre-wrap leading-relaxed">
                {getFormattedCitation(citingPub, citationFormat)}
              </pre>

              <div className="mt-5 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setCitingPub(null)}
                  className="px-4 py-2 text-xs font-medium text-[#525866] hover:text-[#141619] cursor-pointer"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() =>
                    handleCopyText(
                      getFormattedCitation(citingPub, citationFormat),
                      `cite-${citingPub.id}-${citationFormat}`
                    )
                  }
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#1B3B6F] hover:bg-[#132A52] rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  {copiedKey === `cite-${citingPub.id}-${citationFormat}` ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      Copied to Clipboard
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      Copy {citationFormat.toUpperCase()}
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
