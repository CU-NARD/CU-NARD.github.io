import { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  scholarName: string;
  onOpenCv: () => void;
}

const NAV_LINKS = [
  { label: 'Research', href: '#research' },
  { label: 'Publications', href: '#publications' },
  { label: 'Education', href: '#trajectory' },
  { label: 'Collaborators', href: '#collaborators' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar({ scholarName, onOpenCv }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#FAFAF9]/95 backdrop-blur-sm border-b border-[#E2E1DC]">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#top"
          className="font-serif text-lg sm:text-xl font-medium tracking-tight text-[#141619] hover:text-[#1B3B6F] transition-colors whitespace-nowrap shrink-0"
        >
          {scholarName}
        </a>

        {/* Zone 2: 5 concise single-line text links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7 text-sm font-medium text-[#525866]">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="py-1 text-[#525866] hover:text-[#141619] transition-colors border-b border-transparent hover:border-[#1B3B6F] whitespace-nowrap shrink-0"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action (+ compact mobile menu trigger on small screens) */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenCv}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs font-semibold tracking-wide text-white bg-[#1B3B6F] hover:bg-[#132A52] rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            Download CV
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 text-[#141619] hover:bg-[#F3F2EE] rounded-md transition-colors cursor-pointer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#E2E1DC] bg-[#FAFAF9] px-6 py-4">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-2.5 text-sm font-medium text-[#141619] hover:text-[#1B3B6F] border-b border-[#E2E1DC]/60 last:border-b-0"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenCv();
              }}
              className="mt-3 w-full py-2.5 px-4 text-sm font-semibold text-white bg-[#1B3B6F] hover:bg-[#132A52] rounded-md transition-colors cursor-pointer"
            >
              Download CV
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
