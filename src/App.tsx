import { useCallback, useState } from 'react';
import { DEFAULT_PROFILE } from './data/scholarData';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ResearchSection } from './components/ResearchSection';
import { PublicationsSection } from './components/PublicationsSection';
import { CurriculumSection } from './components/CurriculumSection';
import { ContactSection } from './components/ContactSection';
import { CvModal } from './components/CvModal';

function getInitialProfile() {
  if (typeof window === 'undefined') return DEFAULT_PROFILE;
  try {
    const raw =
      window.localStorage.getItem('cu_cse_srf_scholar_profile_v4') ||
      window.localStorage.getItem('cu_cse_srf_scholar_profile_v3');
    if (!raw) return DEFAULT_PROFILE;
    const parsed = JSON.parse(raw) as { customHeroImage?: string };
    if (parsed.customHeroImage) {
      return { ...DEFAULT_PROFILE, customHeroImage: parsed.customHeroImage };
    }
  } catch {
    // Ignore storage errors
  }
  return DEFAULT_PROFILE;
}

export default function App() {
  const [profile] = useState(() => getInitialProfile());
  const [cvModalOpen, setCvModalOpen] = useState(false);
  const [highlightedPubId, setHighlightedPubId] = useState<string | null>(null);

  const handleJumpToPublication = useCallback((pubId: string) => {
    setHighlightedPubId(pubId);
  }, []);

  const handleClearHighlight = useCallback(() => {
    setHighlightedPubId(null);
  }, []);

  const lastName = profile.fullName.trim().split(/\s+/).pop() || 'Mitra';

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAF9] text-[#141619]">
      <div className={`min-h-screen flex flex-col ${cvModalOpen ? 'no-print' : ''}`}>
        <Navbar scholarName={profile.fullName} onOpenCv={() => setCvModalOpen(true)} />

        <main className="flex-1">
          <HeroSection profile={profile} />
          <ResearchSection
            profile={profile}
            onJumpToPublication={handleJumpToPublication}
          />
          <PublicationsSection
            highlightedPubId={highlightedPubId}
            onClearHighlight={handleClearHighlight}
            scholarLastName={lastName}
          />
          <CurriculumSection
            profile={profile}
            onOpenCv={() => setCvModalOpen(true)}
          />
          <ContactSection profile={profile} />
        </main>

        <footer className="border-t border-[#E2E1DC] bg-white py-8">
          <div className="max-w-[1200px] mx-auto px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#525866]">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <span className="font-medium text-[#141619]">© 2026 {profile.fullName}</span>
              <span aria-hidden="true">·</span>
              <span>{profile.department}, {profile.institution}</span>
              <span aria-hidden="true">·</span>
              <span>Kolkata, India</span>
            </div>

            <div className="flex items-center gap-6">
              <button
                type="button"
                onClick={() => setCvModalOpen(true)}
                className="hover:text-[#141619] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                Curriculum Vitae
              </button>
              <a
                href="#top"
                className="hover:text-[#141619] transition-colors whitespace-nowrap shrink-0"
              >
                Back to Top ↑
              </a>
            </div>
          </div>
        </footer>
      </div>

      <CvModal
        isOpen={cvModalOpen}
        onClose={() => setCvModalOpen(false)}
        profile={profile}
      />
    </div>
  );
}
