import { useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { FiChevronDown } from 'react-icons/fi';
import { portfolioData } from '../data/portfolio';

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

const DEBUG_NOTES = [
  {
    title: 'Nescafe IITPKD · Campus Network Block',
    when: '02:00 AM',
    symptom: 'Supabase requests timed out on hostel Wi-Fi mid-launch.',
    fix: 'Built a lightweight Node.js/Express reverse proxy to tunnel database calls through an unblocked endpoint, keeping campus ordering online.',
  },
  {
    title: 'Vehant Technologies · Process Spawn Bottleneck',
    when: 'Internship',
    symptom: 'Batch X-ray scan generation spent most of its runtime spawning cold Python workers.',
    fix: 'Replaced one-off spawns with a persistent worker pool, batched task dispatch, and bounded concurrency. That cut overhead by up to 90%.',
  },
];

const AboutSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const readingRef = useRef<HTMLDivElement>(null);
  const [openNote, setOpenNote] = useState<number | null>(0);
  const projectCount = portfolioData.projects.length;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      let split: SplitText | undefined;

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        if (!readingRef.current) return;
        document.fonts.ready.then(() => {
          if (!readingRef.current) return;
          split = SplitText.create(readingRef.current, { type: 'words' });
          gsap.fromTo(
            split.words,
            { opacity: 0.28 },
            {
              opacity: 1,
              stagger: 0.04,
              ease: 'none',
              scrollTrigger: {
                trigger: readingRef.current,
                start: 'top 78%',
                end: 'bottom 58%',
                scrub: 0.6,
              },
            }
          );
        });
      });

      return () => {
        split?.revert();
        mm.revert();
      };
    },
    { scope: sectionRef }
  );

  const ledger = [
    { label: 'Institution', value: "IIT Palakkad '28" },
    { label: 'Degree', value: 'B.Tech Data Science & Eng' },
    { label: 'CGPA', value: '8.2 (compiles w/ warnings)' },
    { label: 'LeetCode', value: '270+ in C++' },
    { label: 'Shipped', value: `${projectCount} systems & tools` },
    { label: 'Fuel', value: 'Hyderabad biryani, coffee' },
  ];

  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-20 md:py-28 border-b border-hairline scroll-mt-16"
    >
      <div className="mx-auto max-w-6xl px-5 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Sticky Ledger */}
          <div className="lg:col-span-4 lg:sticky lg:top-24">
            <h2 className="font-display text-2xl md:text-3xl font-bold tracking-tight text-ink mb-6">
              About
            </h2>
            <img
              src={portfolioData.personal.avatar}
              alt={portfolioData.personal.name}
              loading="lazy"
              className="mb-6 w-full max-w-sm aspect-[5/4] object-cover object-[50%_91%] rounded-[4px]"
            />
            <dl className="border-t border-hairline divide-y divide-hairline">
              {ledger.map((row) => (
                <div
                  key={row.label}
                  className="py-3 flex items-baseline justify-between gap-4 text-sm"
                >
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-ink-muted shrink-0">
                    {row.label}
                  </dt>
                  <dd className="text-ink font-medium text-right tabular-nums">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Right Editorial Reading Spread */}
          <div className="lg:col-span-8 space-y-12">
            <div
              ref={readingRef}
              className="space-y-6 font-display font-medium text-[clamp(1.25rem,2.3vw,1.75rem)] leading-[1.42] tracking-[-0.015em] text-ink"
            >
              <p>
                I do my clearest thinking when everything goes quiet and a stubborn
                architecture problem finally clicks. Usually that looks like getting
                stuck on a bug for three hours, sleeping on it, fixing it in ten
                minutes the next morning, and feeling unreasonably happy about it.
              </p>
              <p>
                So far I have interned at Vehant Technologies building X-ray data
                pipelines and a synthetic scan generator, led the tech team for
                IAR Cell serving 2,000+ alumni, and shipped full-stack tools ranging
                from a hybrid search engine to a voice-first banking assistant in
                English, Hindi, and Telugu.
              </p>
            </div>

            {/* Real 2 AM Engineering Notes */}
            <div className="border-t border-hairline pt-8">
              <div className="flex items-baseline justify-between mb-4">
                <h3 className="font-mono text-xs uppercase tracking-wider text-ink-muted">
                  Field Notes &amp; Trade-offs
                </h3>
                <span className="font-mono text-[11px] text-ink-muted">
                  Real incidents
                </span>
              </div>

              <div className="border-t border-hairline divide-y divide-hairline">
                {DEBUG_NOTES.map((note, idx) => {
                  const isOpen = openNote === idx;
                  return (
                    <div key={note.title}>
                      <button
                        type="button"
                        onClick={() => setOpenNote(isOpen ? null : idx)}
                        className="w-full py-4 flex items-center justify-between gap-4 text-left cursor-pointer group"
                        aria-expanded={isOpen}
                      >
                        <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4">
                          <span className="font-mono text-[11px] text-accent tabular-nums shrink-0">
                            {note.when}
                          </span>
                          <span className="font-medium text-ink group-hover:text-accent transition-colors duration-150">
                            {note.title}
                          </span>
                        </div>
                        <FiChevronDown
                          className={`w-4 h-4 text-ink-muted shrink-0 transition-transform duration-200 ${
                            isOpen ? 'rotate-180 text-accent' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                      {isOpen && (
                        <div className="pb-5 pl-0 sm:pl-24 space-y-2 text-sm leading-relaxed text-ink-muted max-w-[65ch]">
                          <p>
                            <span className="font-mono text-xs text-ink">Problem: </span>
                            {note.symptom}
                          </p>
                          <p>
                            <span className="font-mono text-xs text-signal">Fix: </span>
                            {note.fix}
                          </p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
