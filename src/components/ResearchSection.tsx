import { useState, useEffect } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import {
  PUBLICATIONS,
  RESEARCH_PILLARS,
  ResearchPillar,
  ScholarProfile,
} from '../data/scholarData';
import { EditorialImage, NeuralOdeDiagramFigure } from './EditorialImage';

interface ResearchSectionProps {
  profile: ScholarProfile;
  onJumpToPublication: (pubId: string) => void;
}

export function ResearchSection({ profile, onJumpToPublication }: ResearchSectionProps) {
  const [selectedPillar, setSelectedPillar] = useState<ResearchPillar | null>(null);

  useEffect(() => {
    if (!selectedPillar) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedPillar(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedPillar]);

  const relatedPubs = selectedPillar
    ? PUBLICATIONS.filter((p) => selectedPillar.relatedPubIds.includes(p.id))
    : [];

  return (
    <section id="research" className="py-20 lg:py-28 border-t border-[#E2E1DC] bg-white">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
        {/* Editorial Asymmetric Statement Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-4">
            <p className="text-xs font-mono tracking-wider uppercase text-[#525866]">
              01. Research Agenda
            </p>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-medium tracking-tight text-[#141619] leading-[1.18]">
              From continuous-time neural dynamics to resilient distributed protocols.
            </h2>
          </div>

          <div className="lg:col-span-8 max-w-2xl">
            <p className="text-[16px] leading-[1.8] text-[#2D323B] first-letter:font-serif first-letter:text-5xl first-letter:font-medium first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-[0.85] first-letter:text-[#1B3B6F]">
              {profile.researchStatement}
            </p>

            {/* Clean Editorial Pull Quote (Hairline top/bottom dividers) */}
            <blockquote className="mt-8 py-6 border-y border-[#E2E1DC]">
              <p className="font-serif italic text-lg sm:text-xl text-[#141619] leading-relaxed">
                “Decoupling long-horizon workload context from rapid transient anomalies makes it possible to detect stealthy Denial-of-Wallet attacks in serverless architectures without overwhelming operators with false alarms.”
              </p>
              <footer className="mt-3 text-xs text-[#525866]">
                Doctoral Research Focus · {profile.department}, {profile.institution}
              </footer>
            </blockquote>
          </div>
        </div>

        {/* 3-Column Research Pillars Showcase */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
          {RESEARCH_PILLARS.map((pillar) => (
            <article
              key={pillar.id}
              className="group flex flex-col justify-between border-t border-[#E2E1DC] pt-6"
            >
              <div>
                <div className="flex items-baseline justify-between gap-4 mb-4">
                  <span className="font-mono text-xs text-[#1B3B6F] tabular-nums">
                    Research Area {pillar.index}
                  </span>
                  <span className="text-xs text-[#525866]">{pillar.focusDomain}</span>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedPillar(pillar)}
                  className="block w-full text-left cursor-pointer focus-visible:outline-2"
                >
                  <div className="overflow-hidden border border-[#E2E1DC] bg-[#F3F2EE] rounded-sm">
                    {pillar.visualType === 'photo' && pillar.image ? (
                      <EditorialImage
                        src={pillar.image}
                        alt={pillar.imageAlt || pillar.title}
                        fallbackTitle={pillar.title}
                        aspectClassName="aspect-[4/3]"
                        className="w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                      />
                    ) : (
                      <NeuralOdeDiagramFigure className="transition-transform duration-300 ease-out group-hover:scale-[1.01]" />
                    )}
                  </div>
                </button>

                <h3 className="mt-5 font-serif text-xl font-medium text-[#141619] leading-snug group-hover:text-[#1B3B6F] transition-colors">
                  <button
                    type="button"
                    onClick={() => setSelectedPillar(pillar)}
                    className="text-left cursor-pointer"
                  >
                    {pillar.title}
                  </button>
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-[#525866]">
                  {pillar.summary}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#E2E1DC]/70 flex items-center justify-between">
                <span className="text-xs text-[#525866] font-mono tabular-nums">
                  {pillar.relatedPubIds.length} linked papers
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedPillar(pillar)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#1B3B6F] hover:text-[#132A52] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  Read Overview
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Research Overview Detail Modal */}
      {selectedPillar && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#141619]/60 backdrop-blur-[2px] p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="monograph-title"
          onClick={() => setSelectedPillar(null)}
        >
          <div
            className="bg-[#FAFAF9] border border-[#E2E1DC] rounded-md max-w-3xl w-full max-h-[88vh] overflow-y-auto shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 bg-[#FAFAF9] border-b border-[#E2E1DC] px-6 sm:px-8 py-4 flex items-center justify-between gap-4">
              <div className="text-xs font-mono text-[#525866]">
                Research Area {selectedPillar.index} · {profile.department}
              </div>
              <button
                type="button"
                onClick={() => setSelectedPillar(null)}
                className="inline-flex items-center justify-center w-9 h-9 text-[#525866] hover:text-[#141619] hover:bg-[#F3F2EE] rounded-md transition-colors cursor-pointer"
                aria-label="Close research overview"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8">
              <h3 id="monograph-title" className="font-serif text-2xl sm:text-3xl font-medium text-[#141619] leading-tight">
                {selectedPillar.title}
              </h3>
              <p className="mt-2 text-sm text-[#525866]">{selectedPillar.subtitle}</p>

              <div className="mt-6 overflow-hidden border border-[#E2E1DC] rounded-sm">
                {selectedPillar.visualType === 'photo' && selectedPillar.image ? (
                  <EditorialImage
                    src={selectedPillar.image}
                    alt={selectedPillar.imageAlt || selectedPillar.title}
                    fallbackTitle={selectedPillar.title}
                    className="w-full max-h-[340px] object-cover"
                  />
                ) : (
                  <NeuralOdeDiagramFigure />
                )}
              </div>

              <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h4 className="text-xs font-mono uppercase tracking-wider text-[#1B3B6F]">
                    Methodology
                  </h4>
                  <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#2D323B]">
                    {selectedPillar.methodology.map((item) => (
                      <li key={item} className="flex gap-2.5">
                        <span className="font-mono text-[#525866] select-none">—</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-xs font-mono uppercase tracking-wider text-[#1B3B6F]">
                    Key Contributions
                  </h4>
                  <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#2D323B]">
                    {selectedPillar.keyFindings.map((item) => (
                      <li key={item} className="flex gap-2.5">
                        <span className="font-mono text-[#525866] select-none">—</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <dl className="mt-8 pt-6 border-t border-[#E2E1DC] grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div>
                  <dt className="text-xs font-mono uppercase tracking-wider text-[#525866]">
                    Collaborators
                  </dt>
                  <dd className="mt-1 text-[#141619]">{selectedPillar.collaborators}</dd>
                </div>
                <div>
                  <dt className="text-xs font-mono uppercase tracking-wider text-[#525866]">
                    Research Domain
                  </dt>
                  <dd className="mt-1 text-[#141619]">{selectedPillar.focusDomain}</dd>
                </div>
              </dl>

              {relatedPubs.length > 0 && (
                <div className="mt-8 pt-6 border-t border-[#E2E1DC]">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-[#525866]">
                    Associated Publications
                  </h4>
                  <div className="mt-3 divide-y divide-[#E2E1DC]">
                    {relatedPubs.map((pub) => (
                      <div key={pub.id} className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div>
                          <div className="text-sm font-medium text-[#141619]">{pub.title}</div>
                          <div className="mt-0.5 text-xs text-[#525866]">
                            {pub.venue} · {pub.year}
                            {pub.doi ? ` · DOI ${pub.doi}` : ''}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedPillar(null);
                            onJumpToPublication(pub.id);
                          }}
                          className="text-xs font-semibold text-[#1B3B6F] hover:text-[#132A52] whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-center"
                        >
                          View in Archive →
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
