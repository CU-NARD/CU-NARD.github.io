import {
  COLLABORATORS,
  EDUCATION_AND_APPOINTMENTS,
  ScholarProfile,
  TECHNICAL_AREAS,
} from '../data/scholarData';

interface CurriculumSectionProps {
  profile: ScholarProfile;
  onOpenCv: () => void;
}

export function CurriculumSection({ onOpenCv }: CurriculumSectionProps) {
  return (
    <section id="trajectory" className="py-20 lg:py-28 border-t border-[#E2E1DC] bg-white">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
        {/* Asymmetric 2-Column Editorial Layout: Education (Left) & Collaborations/Expertise (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16">
          {/* Left Column (7 cols): Education & Research Areas */}
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-end justify-between gap-4 pb-6 border-b border-[#E2E1DC]">
              <div>
                <p className="text-xs font-mono tracking-wider uppercase text-[#525866]">
                  03. Academic Background
                </p>
                <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-[#141619]">
                  Education & Fellowship
                </h2>
              </div>

              <button
                type="button"
                onClick={onOpenCv}
                className="text-xs font-semibold text-[#1B3B6F] hover:text-[#132A52] border-b border-[#1B3B6F]/30 hover:border-[#1B3B6F] pb-0.5 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                Open Full Printable CV →
              </button>
            </div>

            <dl className="divide-y divide-[#E2E1DC]">
              {EDUCATION_AND_APPOINTMENTS.map((entry) => (
                <div
                  key={`${entry.period}-${entry.role}`}
                  className="py-6 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6"
                >
                  <dt className="sm:col-span-3 font-mono text-xs text-[#525866] pt-1 tabular-nums">
                    {entry.period}
                  </dt>
                  <dd className="sm:col-span-9">
                    <div className="font-serif text-lg font-medium text-[#141619] leading-snug">
                      {entry.role}
                    </div>
                    <div className="mt-1 text-sm font-medium text-[#1B3B6F]">
                      {entry.institution}
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-[#525866]">
                      {entry.details}
                    </p>
                  </dd>
                </div>
              ))}
            </dl>

            {/* Core Technical & Research Competencies */}
            <div className="mt-14">
              <h3 className="pb-4 border-b border-[#E2E1DC] font-serif text-2xl font-medium text-[#141619]">
                Research Domains & Methods
              </h3>
              <dl className="divide-y divide-[#E2E1DC]">
                {TECHNICAL_AREAS.map((area) => (
                  <div
                    key={area.domain}
                    className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-6"
                  >
                    <dt className="sm:col-span-4 text-sm font-semibold text-[#141619]">
                      {area.domain}
                    </dt>
                    <dd className="sm:col-span-8 text-sm leading-relaxed text-[#525866]">
                      {area.topics}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          {/* Right Column (5 cols): Research Collaborations */}
          <div id="collaborators" className="lg:col-span-5 scroll-mt-24">
            <div className="pb-6 border-b border-[#E2E1DC]">
              <p className="text-xs font-mono tracking-wider uppercase text-[#525866]">
                Research Network
              </p>
              <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-[#141619]">
                Academic Collaborators
              </h2>
            </div>

            <div className="divide-y divide-[#E2E1DC]">
              {COLLABORATORS.map((collab) => (
                <div key={collab.name} className="py-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-serif text-lg font-medium text-[#141619]">
                      {collab.name}
                    </h3>
                    <span className="font-mono text-[11px] text-[#525866]">
                      {collab.location}
                    </span>
                  </div>
                  <p className="mt-1 text-xs font-medium text-[#1B3B6F] leading-relaxed">
                    {collab.role}
                  </p>
                  <p className="mt-0.5 text-xs text-[#3F4550]">
                    {collab.affiliation}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#525866]">
                    {collab.focus}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
