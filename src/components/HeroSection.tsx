import { ArrowRight } from 'lucide-react';
import { IMAGES, SCHOLAR_METRICS, ScholarProfile } from '../data/scholarData';
import { EditorialImage } from './EditorialImage';

interface HeroSectionProps {
  profile: ScholarProfile;
}

export function HeroSection({ profile }: HeroSectionProps) {
  return (
    <section id="top" className="pt-12 pb-16 lg:pt-20 lg:pb-20">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
        {/* Split-Screen Editorial Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Left Typographic Column */}
          <div className="lg:col-span-7 flex flex-col justify-between py-1">
            <div>
              <p className="text-xs font-medium tracking-wider uppercase text-[#1B3B6F]">
                {profile.fellowshipLine}
              </p>

              <h1 className="mt-5 font-serif text-[clamp(2.25rem,4.1vw,3.6rem)] font-medium leading-[1.12] tracking-[-0.02em] text-[#141619]">
                {profile.heroHeadline}
              </h1>

              <p className="mt-6 text-base sm:text-[17px] leading-[1.7] text-[#3F4550] max-w-2xl">
                {profile.heroBio}
              </p>

              {/* Institutional Affiliation Line (Unboxed metadata) */}
              <div className="mt-7 pt-6 border-t border-[#E2E1DC] flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm text-[#525866]">
                <span className="font-medium text-[#141619]">{profile.campus}</span>
                <span aria-hidden="true">·</span>
                <span>{profile.institution} (Est. 1857)</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono text-xs tabular-nums">ORCID {profile.orcid}</span>
              </div>
            </div>

            {/* Single Dominant Primary CTA + Quiet Secondary Link */}
            <div className="mt-9 flex flex-wrap items-center gap-6">
              <a
                href="#publications"
                className="inline-flex items-center gap-2.5 px-6 py-3 text-sm font-semibold text-white bg-[#1B3B6F] hover:bg-[#132A52] rounded-md transition-colors whitespace-nowrap shrink-0"
              >
                Explore Selected Publications
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 py-2 text-sm font-medium text-[#141619] hover:text-[#1B3B6F] border-b border-[#141619]/30 hover:border-[#1B3B6F] transition-colors whitespace-nowrap shrink-0"
              >
                Academic Correspondence
              </a>
            </div>
          </div>

          {/* Right Editorial Visual */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="flex-1 overflow-hidden bg-[#ECEAE4] border border-[#E2E1DC] rounded-sm">
              <EditorialImage
                src={profile.customHeroImage || IMAGES.workspace}
                alt={`Academic workspace of ${profile.fullName} at ${profile.institution}`}
                fallbackTitle={profile.fullName}
                className="w-full h-full object-cover object-center min-h-[380px] lg:min-h-0"
              />
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Academic Proof Strip below the Split */}
        <div className="mt-14 lg:mt-20 border-y border-[#E2E1DC] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#E2E1DC]">
          {SCHOLAR_METRICS.map((metric) => (
            <div key={metric.label} className="py-6 sm:px-6 first:sm:pl-0 last:sm:pr-0">
              <div className="font-mono text-2xl sm:text-3xl font-medium tracking-tight text-[#141619] tabular-nums">
                {metric.value}
              </div>
              <div className="mt-1.5 text-sm font-semibold text-[#141619]">{metric.label}</div>
              <div className="mt-1 text-xs leading-relaxed text-[#525866]">{metric.context}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
