import { useEffect } from 'react';
import { Download, Printer, X } from 'lucide-react';
import {
  COLLABORATORS,
  EDUCATION_AND_APPOINTMENTS,
  IMAGES,
  PUBLICATIONS,
  ScholarProfile,
  TECHNICAL_AREAS,
} from '../data/scholarData';
import { EditorialImage } from './EditorialImage';

interface CvModalProps {
  isOpen: boolean;
  onClose: () => void;
  profile: ScholarProfile;
}

function buildPlainTextCv(profile: ScholarProfile): string {
  const lines: string[] = [
    profile.fullName.toUpperCase(),
    `${profile.designation} | ${profile.department}, ${profile.institution}`,
    `${profile.campus}`,
    `${profile.address}`,
    `Email: ${profile.email} | ORCID: https://orcid.org/${profile.orcid}`,
    '',
    'RESEARCH INTERESTS',
    profile.researchStatement,
    '',
    'EDUCATION & APPOINTMENT',
    ...EDUCATION_AND_APPOINTMENTS.map(
      (e) => `- ${e.period}: ${e.role}, ${e.institution}\n  ${e.details}`
    ),
    '',
    'SELECTED PUBLICATIONS',
    ...PUBLICATIONS.map(
      (p, idx) =>
        `${idx + 1}. ${p.authors.join(', ')} (${p.year}). "${p.title}." ${p.venue} (${p.publisherSeries}).${p.doi ? ` DOI: ${p.doi}` : ''}`
    ),
    '',
    'RESEARCH DOMAINS & METHODS',
    ...TECHNICAL_AREAS.map((t) => `- ${t.domain}: ${t.topics}`),
    '',
    'ACADEMIC COLLABORATORS',
    ...COLLABORATORS.map(
      (c) => `- ${c.name} — ${c.role}; ${c.affiliation} (${c.location})`
    ),
  ];
  return lines.join('\n');
}

export function CvModal({ isOpen, onClose, profile }: CvModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleDownloadTxt = () => {
    const content = buildPlainTextCv(profile);
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    const slug = profile.fullName.toLowerCase().replace(/[^a-z0-9]+/g, '_');
    link.download = `${slug}_curriculum_vitae.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#141619]/65 backdrop-blur-[2px] p-4 sm:p-6 print:static print:inset-auto print:block print:bg-white print:backdrop-blur-none print:p-0"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cv-modal-title"
      onClick={onClose}
    >
      <div
        className="bg-white border border-[#E2E1DC] rounded-md max-w-4xl w-full max-h-[90vh] flex flex-col shadow-2xl print:border-0 print:rounded-none print:shadow-none print:max-w-none print:max-h-none print:block print:overflow-visible"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Action Bar (hidden when printing) */}
        <div className="px-6 py-4 border-b border-[#E2E1DC] bg-[#FAFAF9] flex flex-wrap items-center justify-between gap-4 no-print">
          <div>
            <h2 id="cv-modal-title" className="font-serif text-lg font-medium text-[#141619]">
              Curriculum Vitae
            </h2>
            <p className="text-xs text-[#525866]">
              Academic format · {profile.department}
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={handleDownloadTxt}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#141619] bg-white border border-[#E2E1DC] hover:bg-[#F3F2EE] rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Download className="w-3.5 h-3.5" />
              Export Text
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[#1B3B6F] hover:bg-[#132A52] rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Printer className="w-3.5 h-3.5" />
              Print / Save PDF
            </button>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center justify-center w-9 h-9 text-[#525866] hover:text-[#141619] hover:bg-[#F3F2EE] rounded-md cursor-pointer"
              aria-label="Close Curriculum Vitae"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Document Body */}
        <div className="p-6 sm:p-10 overflow-y-auto text-[#141619] print:p-0 print:overflow-visible">
          {/* CV Header with Portrait */}
          <div className="border-b border-[#141619] pb-6 flex flex-col-reverse sm:flex-row print:flex-row sm:items-start print:items-start justify-between gap-6">
            <div className="flex-1">
              <h1 className="font-serif text-3xl font-medium tracking-tight">{profile.fullName}</h1>
              <p className="mt-1 text-sm font-medium text-[#1B3B6F]">
                {profile.designation} · {profile.department}, {profile.institution}
              </p>
              <p className="mt-1.5 text-xs text-[#525866] leading-relaxed">
                {profile.campus} · {profile.address}
              </p>
              <p className="mt-1.5 text-xs font-mono text-[#525866]">
                {profile.email} · ORCID https://orcid.org/{profile.orcid}
              </p>
            </div>

            <div className="w-24 h-28 sm:w-28 sm:h-32 print:w-24 print:h-28 shrink-0 overflow-hidden border border-[#E2E1DC] bg-[#ECEAE4] rounded-sm">
              <EditorialImage
                src={profile.customHeroImage || IMAGES.workspace}
                alt={`Portrait of ${profile.fullName}`}
                fallbackTitle={profile.fullName}
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>

          <div className="mt-6 space-y-7 text-sm">
            <div className="cv-print-break-avoid">
              <h3 className="text-xs font-mono uppercase tracking-wider text-[#1B3B6F] pb-2 border-b border-[#E2E1DC]">
                Research Focus
              </h3>
              <p className="mt-3 text-xs sm:text-sm leading-relaxed text-[#2D323B]">
                {profile.researchStatement}
              </p>
            </div>

            <div>
              <h3 className="text-xs font-mono uppercase tracking-wider text-[#1B3B6F] pb-2 border-b border-[#E2E1DC]">
                Education & Appointment
              </h3>
              <div className="mt-3 space-y-3">
                {EDUCATION_AND_APPOINTMENTS.map((entry) => (
                  <div
                    key={`${entry.period}-${entry.role}`}
                    className="cv-print-break-avoid grid grid-cols-1 sm:grid-cols-12 print:grid-cols-12 gap-1 sm:gap-4 print:gap-4"
                  >
                    <div className="sm:col-span-3 print:col-span-3 font-mono text-xs text-[#525866] tabular-nums">
                      {entry.period}
                    </div>
                    <div className="sm:col-span-9 print:col-span-9">
                      <div className="font-semibold text-[#141619]">{entry.role}</div>
                      <div className="text-xs text-[#525866]">{entry.institution}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-xs font-mono uppercase tracking-wider text-[#1B3B6F] pb-2 border-b border-[#E2E1DC]">
                Selected Publications
              </h3>
              <ol className="mt-3 space-y-2.5 list-decimal list-inside">
                {PUBLICATIONS.map((pub) => (
                  <li key={pub.id} className="cv-print-break-avoid leading-relaxed text-[#2D323B]">
                    <span>{pub.authors.join(', ')} </span>
                    <span className="font-mono text-xs tabular-nums">({pub.year}). </span>
                    <span className="font-medium text-[#141619]">“{pub.title}.” </span>
                    <span className="italic">{pub.venue}</span> ({pub.publisherSeries}).
                    {pub.doi && (
                      <span className="font-mono text-xs text-[#525866]"> DOI: {pub.doi}</span>
                    )}
                  </li>
                ))}
              </ol>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 print:grid-cols-2 gap-6">
              <div className="cv-print-break-avoid">
                <h3 className="text-xs font-mono uppercase tracking-wider text-[#1B3B6F] pb-2 border-b border-[#E2E1DC]">
                  Research Domains & Methods
                </h3>
                <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[#2D323B]">
                  {TECHNICAL_AREAS.map((area) => (
                    <li key={area.domain}>
                      <span className="font-semibold text-[#141619]">{area.domain}:</span>{' '}
                      {area.topics}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="cv-print-break-avoid">
                <h3 className="text-xs font-mono uppercase tracking-wider text-[#1B3B6F] pb-2 border-b border-[#E2E1DC]">
                  Research Collaborators
                </h3>
                <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[#2D323B]">
                  {COLLABORATORS.map((c) => (
                    <li key={c.name}>
                      <span className="font-semibold text-[#141619]">{c.name}</span> — {c.role},{' '}
                      {c.affiliation} ({c.location})
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
