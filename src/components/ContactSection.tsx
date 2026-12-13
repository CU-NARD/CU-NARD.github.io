import { FormEvent, useState } from 'react';
import { Check, Copy, ExternalLink, Loader2, Mail, Send } from 'lucide-react';
import { ScholarProfile } from '../data/scholarData';

interface ContactSectionProps {
  profile: ScholarProfile;
}

type InquiryCategory =
  | 'Research Collaboration'
  | 'Paper / Dataset Inquiry'
  | 'Seminar or Workshop Invitation'
  | 'Student / Academic Query';

const INQUIRY_CATEGORIES: InquiryCategory[] = [
  'Research Collaboration',
  'Paper / Dataset Inquiry',
  'Seminar or Workshop Invitation',
  'Student / Academic Query',
];

interface SubmissionState {
  status: 'delivered' | 'fallback';
  name: string;
  affiliation: string;
  email: string;
  category: InquiryCategory;
  message: string;
  timestamp: string;
  mailtoHref: string;
}

function buildMailtoHref(
  recipient: string,
  category: string,
  name: string,
  affiliation: string,
  senderEmail: string,
  message: string
): string {
  const subject = `[Academic Inquiry] ${category} — ${name}`;
  const body = [
    `Name: ${name}`,
    `Institution: ${affiliation || 'Not specified'}`,
    `Reply-To: ${senderEmail}`,
    `Topic: ${category}`,
    '',
    message,
  ].join('\n');
  return `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function ContactSection({ profile }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [affiliation, setAffiliation] = useState('');
  const [email, setEmail] = useState('');
  const [category, setCategory] = useState<InquiryCategory>('Research Collaboration');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submission, setSubmission] = useState<SubmissionState | null>(null);
  const [copiedField, setCopiedField] = useState<'email' | 'orcid' | 'message' | null>(null);

  const handleCopy = async (value: string, field: 'email' | 'orcid' | 'message') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 2000);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = value;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
        setCopiedField(field);
        window.setTimeout(() => setCopiedField(null), 2000);
      } finally {
        document.body.removeChild(textarea);
      }
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (honeypot) return;

    const trimmedName = name.trim();
    const trimmedAffiliation = affiliation.trim() || 'Not specified';
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setError('Please complete your name, email address, and message before sending.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid academic or institutional email address.');
      return;
    }

    setError(null);
    setIsSending(true);

    const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const mailtoHref = buildMailtoHref(
      profile.email,
      category,
      trimmedName,
      trimmedAffiliation,
      trimmedEmail,
      trimmedMessage
    );

    try {
      const response = await fetch(
        `https://formsubmit.co/ajax/${encodeURIComponent(profile.email)}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: trimmedName,
            email: trimmedEmail,
            institution: trimmedAffiliation,
            topic: category,
            message: trimmedMessage,
            _subject: `[Academic Website] ${category} — ${trimmedName}`,
            _replyto: trimmedEmail,
            _template: 'table',
          }),
        }
      );

      if (response.ok) {
        setSubmission({
          status: 'delivered',
          name: trimmedName,
          affiliation: trimmedAffiliation,
          email: trimmedEmail,
          category,
          message: trimmedMessage,
          timestamp,
          mailtoHref,
        });
        setName('');
        setAffiliation('');
        setEmail('');
        setMessage('');
      } else {
        setSubmission({
          status: 'fallback',
          name: trimmedName,
          affiliation: trimmedAffiliation,
          email: trimmedEmail,
          category,
          message: trimmedMessage,
          timestamp,
          mailtoHref,
        });
      }
    } catch {
      setSubmission({
        status: 'fallback',
        name: trimmedName,
        affiliation: trimmedAffiliation,
        email: trimmedEmail,
        category,
        message: trimmedMessage,
        timestamp,
        mailtoHref,
      });
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section id="contact" className="py-20 lg:py-28 border-t border-[#E2E1DC] bg-[#FAFAF9]">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Affiliation & Verified Academic Profiles */}
          <div className="lg:col-span-5">
            <p className="text-xs font-mono tracking-wider uppercase text-[#525866]">
              04. Correspondence
            </p>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-medium tracking-tight text-[#141619]">
              Academic Inquiries & Profiles
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#525866]">
              Researchers, industry partners, and students interested in serverless security, Denial-of-Wallet mitigation, continuous-time deep learning, or distributed consensus are welcome to get in touch.
            </p>

            <dl className="mt-8 divide-y divide-[#E2E1DC] border-y border-[#E2E1DC] text-sm">
              <div className="py-4">
                <dt className="text-xs font-mono uppercase tracking-wider text-[#525866]">
                  Institutional Address
                </dt>
                <dd className="mt-1.5 text-[#141619] leading-relaxed">
                  {profile.department}, {profile.institution}
                  <br />
                  {profile.campus}
                  <br />
                  <span className="text-[#525866]">{profile.address}</span>
                </dd>
              </div>

              <div className="py-4">
                <dt className="text-xs font-mono uppercase tracking-wider text-[#525866]">
                  Electronic Mail
                </dt>
                <dd className="mt-1.5 flex items-center justify-between gap-3">
                  <a
                    href={`mailto:${profile.email}`}
                    className="font-mono text-xs sm:text-sm text-[#1B3B6F] hover:underline break-all"
                  >
                    {profile.email}
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy(profile.email, 'email')}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium text-[#525866] hover:text-[#141619] border border-[#E2E1DC] bg-white rounded-sm transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    {copiedField === 'email' ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#1B3B6F]" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        Copy
                      </>
                    )}
                  </button>
                </dd>
              </div>

              <div className="py-4">
                <dt className="text-xs font-mono uppercase tracking-wider text-[#525866]">
                  ORCID Identifier
                </dt>
                <dd className="mt-1.5 flex items-center justify-between gap-3">
                  <span className="font-mono text-xs sm:text-sm text-[#141619] tabular-nums">
                    https://orcid.org/{profile.orcid}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopy(`https://orcid.org/${profile.orcid}`, 'orcid')}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium text-[#525866] hover:text-[#141619] border border-[#E2E1DC] bg-white rounded-sm transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    {copiedField === 'orcid' ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#1B3B6F]" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        Copy
                      </>
                    )}
                  </button>
                </dd>
              </div>
            </dl>

            {/* Clean Unboxed Scholarly Directory Links */}
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-[#141619]">
              <a
                href={`https://orcid.org/${profile.orcid}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-[#1B3B6F] transition-colors whitespace-nowrap shrink-0"
              >
                ORCID
                <ExternalLink className="w-3 h-3 text-[#525866]" />
              </a>
              <a
                href={profile.googleScholarUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-[#1B3B6F] transition-colors whitespace-nowrap shrink-0"
              >
                Google Scholar
                <ExternalLink className="w-3 h-3 text-[#525866]" />
              </a>
              <a
                href={profile.researchGateUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-[#1B3B6F] transition-colors whitespace-nowrap shrink-0"
              >
                ResearchGate
                <ExternalLink className="w-3 h-3 text-[#525866]" />
              </a>
              <a
                href={profile.dblpUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-[#1B3B6F] transition-colors whitespace-nowrap shrink-0"
              >
                DBLP
                <ExternalLink className="w-3 h-3 text-[#525866]" />
              </a>
            </div>
          </div>

          {/* Right Column: Email-Connected Academic Correspondence Form */}
          <div className="lg:col-span-7 bg-white border border-[#E2E1DC] rounded-sm p-6 sm:p-8 lg:p-10">
            <h3 className="font-serif text-2xl font-medium text-[#141619]">
              Send a Note
            </h3>
            <p className="mt-1.5 text-sm text-[#525866]">
              Messages submitted here are forwarded as email notifications to{' '}
              <span className="font-mono text-xs text-[#141619]">{profile.email}</span>.
            </p>

            {submission ? (
              <div className="mt-8 py-8 px-6 bg-[#FAFAF9] border border-[#E2E1DC] rounded-sm">
                <div className="text-xs font-mono uppercase tracking-wider text-[#1B3B6F]">
                  {submission.status === 'delivered'
                    ? `Email Notification Sent · ${submission.timestamp}`
                    : `Ready to Send via Email Client · ${submission.timestamp}`}
                </div>
                <h4 className="mt-2 font-serif text-xl font-medium text-[#141619]">
                  {submission.status === 'delivered'
                    ? `Thank you, ${submission.name}.`
                    : `Complete sending via your email app`}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-[#525866]">
                  {submission.status === 'delivered' ? (
                    <>
                      Your inquiry regarding{' '}
                      <span className="text-[#141619] font-medium">{submission.category}</span> has
                      been dispatched to{' '}
                      <span className="font-mono text-xs text-[#141619]">{profile.email}</span> with
                      your reply-to address ({submission.email}).
                    </>
                  ) : (
                    <>
                      Direct relay delivery was unavailable from this browser session. Use the button
                      below to open your pre-filled message directly in your mail app addressed to{' '}
                      <span className="font-mono text-xs text-[#141619]">{profile.email}</span>.
                    </>
                  )}
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  {submission.status === 'fallback' && (
                    <>
                      <a
                        href={submission.mailtoHref}
                        className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#1B3B6F] hover:bg-[#132A52] rounded-md transition-colors whitespace-nowrap shrink-0"
                      >
                        <Mail className="w-3.5 h-3.5" />
                        Open in Email App
                      </a>
                      <button
                        type="button"
                        onClick={() =>
                          handleCopy(
                            `To: ${profile.email}\nSubject: [Academic Inquiry] ${submission.category} — ${submission.name}\n\n${submission.message}`,
                            'message'
                          )
                        }
                        className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-[#141619] bg-white border border-[#E2E1DC] hover:bg-[#F3F2EE] rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0"
                      >
                        {copiedField === 'message' ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-[#1B3B6F]" />
                            Copied
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            Copy Message
                          </>
                        )}
                      </button>
                    </>
                  )}

                  <button
                    type="button"
                    onClick={() => setSubmission(null)}
                    className="px-4 py-2 text-xs font-semibold text-[#141619] bg-white border border-[#E2E1DC] hover:bg-[#F3F2EE] rounded-md transition-colors cursor-pointer"
                  >
                    {submission.status === 'delivered' ? 'Send Another Note' : 'Back to Form'}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-7 space-y-5" noValidate>
                {/* Hidden honeypot field for spam protection */}
                <input
                  type="text"
                  name="_honey"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                  tabIndex={-1}
                  autoComplete="off"
                  className="hidden"
                  aria-hidden="true"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium text-[#141619] mb-1.5"
                    >
                      Full Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FAFAF9] border border-[#E2E1DC] rounded-md text-[#141619] placeholder:text-[#7A818F] focus:bg-white focus:border-[#1B3B6F] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-affiliation"
                      className="block text-xs font-medium text-[#141619] mb-1.5"
                    >
                      Institution / Organization
                    </label>
                    <input
                      id="contact-affiliation"
                      type="text"
                      value={affiliation}
                      onChange={(e) => setAffiliation(e.target.value)}
                      placeholder="University or research lab"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FAFAF9] border border-[#E2E1DC] rounded-md text-[#141619] placeholder:text-[#7A818F] focus:bg-white focus:border-[#1B3B6F] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-medium text-[#141619] mb-1.5"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@institution.edu"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FAFAF9] border border-[#E2E1DC] rounded-md text-[#141619] placeholder:text-[#7A818F] focus:bg-white focus:border-[#1B3B6F] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-category"
                      className="block text-xs font-medium text-[#141619] mb-1.5"
                    >
                      Subject Matter
                    </label>
                    <select
                      id="contact-category"
                      value={category}
                      onChange={(e) => setCategory(e.target.value as InquiryCategory)}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FAFAF9] border border-[#E2E1DC] rounded-md text-[#141619] focus:bg-white focus:border-[#1B3B6F] focus:outline-none"
                    >
                      {INQUIRY_CATEGORIES.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium text-[#141619] mb-1.5"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share details regarding serverless security research, distributed consensus, or paper inquiries..."
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAFAF9] border border-[#E2E1DC] rounded-md text-[#141619] placeholder:text-[#7A818F] focus:bg-white focus:border-[#1B3B6F] focus:outline-none resize-y"
                  />
                </div>

                {error && (
                  <p role="alert" className="text-xs font-medium text-[#991B1B]">
                    {error}
                  </p>
                )}

                <div className="pt-1 flex flex-wrap items-center justify-between gap-4">
                  <a
                    href={`mailto:${profile.email}?subject=${encodeURIComponent(`[Academic Inquiry] ${category}`)}`}
                    className="text-xs text-[#525866] hover:text-[#1B3B6F] underline underline-offset-4 transition-colors"
                  >
                    Or compose directly in your email app
                  </a>
                  <button
                    type="submit"
                    disabled={isSending}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-[#1B3B6F] hover:bg-[#132A52] disabled:opacity-60 rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    {isSending ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="w-3.5 h-3.5" />
                        Send Inquiry
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
