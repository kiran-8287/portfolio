import { useState } from 'react';
import { useLenis } from 'lenis/react';
import {
  FiArrowUp,
  FiArrowUpRight,
  FiCheck,
  FiCopy,
  FiFileText,
  FiMail,
  FiMapPin,
} from 'react-icons/fi';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa6';
import { portfolioData } from '../data/portfolio';

const NAV_LINKS = [
  { label: 'About', id: 'about' },
  { label: 'Selected Work', id: 'projects' },
  { label: 'Experience', id: 'experience' },
  { label: 'Stack', id: 'skills' },
  { label: 'Contact', id: 'contact' },
];

const Footer = () => {
  const { personal } = portfolioData;
  const lenis = useLenis();
  const [copied, setCopied] = useState(false);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (lenis) {
      lenis.scrollTo(el, { offset: -72, duration: 0.9 });
    } else {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollTop = () => {
    if (lenis) {
      lenis.scrollTo(0, { duration: 0.9 });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personal.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failures
    }
  };

  const socialLinks = [
    {
      label: 'GitHub',
      handle: '@kiran-8287',
      href: personal.links.github,
      icon: FaGithub,
      external: true,
    },
    {
      label: 'LinkedIn',
      handle: 'saikiran-vullengala',
      href: personal.links.linkedin,
      icon: FaLinkedinIn,
      external: true,
    },
    {
      label: 'Email',
      handle: personal.email,
      href: `mailto:${personal.email}`,
      icon: FiMail,
      external: false,
    },
    {
      label: 'Resume',
      handle: 'PDF · 2026',
      href: personal.links.resume,
      icon: FiFileText,
      external: true,
    },
  ];

  return (
    <footer className="border-t border-hairline bg-surface/45">
      <div className="mx-auto max-w-6xl px-5 md:px-10 pt-14 pb-8">
        {/* Main 12-col footer grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 pb-12">
          {/* Identity column */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center justify-center w-9 h-9 rounded-[4px] bg-ink text-canvas font-display font-extrabold text-sm tracking-tight shrink-0">
                SK
              </span>
              <div>
                <div className="font-display font-bold text-lg text-ink leading-tight">
                  {personal.name}
                </div>
                <div className="font-mono text-[11px] text-ink-muted leading-tight mt-0.5">
                  Full-stack systems &amp; data engineering
                </div>
              </div>
            </div>

            <p className="text-sm text-ink-muted leading-relaxed max-w-[40ch]">
              B.Tech Data Science &amp; Engineering student at IIT Palakkad.
              Open to 2027 SWE and Data Engineering opportunities.
            </p>

            <div className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-muted">
              <FiMapPin className="w-3.5 h-3.5 text-accent shrink-0" aria-hidden="true" />
              <span>Palakkad / Hyderabad, India</span>
            </div>
          </div>

          {/* Navigation column */}
          <div className="md:col-span-2 space-y-4">
            <h3 className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
              Navigate
            </h3>
            <nav aria-label="Footer navigation" className="flex flex-col items-start gap-2.5">
              {NAV_LINKS.map((link) => (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => scrollTo(link.id)}
                  className="text-sm text-ink-muted hover:text-accent transition-colors duration-150 cursor-pointer"
                >
                  {link.label}
                </button>
              ))}
            </nav>
          </div>

          {/* Connect column with crisp icons */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                Connect
              </h3>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 font-mono text-[11px] text-ink-muted hover:text-ink transition-colors cursor-pointer"
                aria-label="Copy email address"
              >
                {copied ? (
                  <>
                    <FiCheck className="w-3 h-3 text-signal" aria-hidden="true" />
                    <span className="text-signal">Email copied</span>
                  </>
                ) : (
                  <>
                    <FiCopy className="w-3 h-3" aria-hidden="true" />
                    <span>Copy email</span>
                  </>
                )}
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {socialLinks.map(({ label, handle, href, icon: Icon, external }) => (
                <a
                  key={label}
                  href={href}
                  {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="group flex items-center gap-3 p-3 rounded-[4px] border border-hairline bg-canvas hover:border-ink transition-colors duration-150"
                >
                  <span className="w-8 h-8 rounded-[3px] border border-hairline bg-surface flex items-center justify-center text-ink group-hover:bg-accent group-hover:text-accent-ink group-hover:border-accent transition-colors duration-150 shrink-0">
                    <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-medium text-ink leading-tight flex items-center justify-between gap-1">
                      <span>{label}</span>
                      <FiArrowUpRight
                        className="w-3.5 h-3.5 text-ink-muted group-hover:text-accent transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0"
                        aria-hidden="true"
                      />
                    </div>
                    <div className="font-mono text-[10px] text-ink-muted truncate mt-0.5">
                      {handle}
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-6 border-t border-hairline flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="font-mono text-xs text-ink-muted tabular-nums">
            © {new Date().getFullYear()} {personal.name}
          </p>

          <button
            type="button"
            onClick={scrollTop}
            className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-muted hover:text-accent transition-colors cursor-pointer self-start sm:self-auto"
          >
            <span>Back to top</span>
            <FiArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
