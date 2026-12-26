import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';
import { portfolioData } from '../data/portfolio';

gsap.registerPlugin(useGSAP, ScrollTrigger, DrawSVGPlugin);

const EXP_METRICS: Record<string, string[]> = {
  vehant: ['-90% spawn overhead', '16-bit dual-energy X-ray', 'Docker worker pool'],
  ecell: ['Tech Team Mentor', 'Code reviews & architecture', 'IIT Palakkad'],
  iar: ['Team lead · 4 devs', '2,000+ alumni records', 'RBAC + cursor pagination'],
  iac: ['Svelte', 'Traffic-spike tested'],
};

const ExperienceSection = () => {
  const { experience, education } = portfolioData;
  const workExperience = experience.filter((exp) => exp.category === 'work');
  const collegeExperience = experience.filter((exp) => exp.category === 'campus');
  const sectionRef = useRef<HTMLElement>(null);
  const spineRef = useRef<SVGLineElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        if (spineRef.current) {
          gsap.fromTo(
            spineRef.current,
            { drawSVG: '0%' },
            {
              drawSVG: '100%',
              ease: 'none',
              scrollTrigger: {
                trigger: '.college-timeline',
                start: 'top 78%',
                end: 'bottom 68%',
                scrub: 0.5,
              },
            }
          );
        }

        gsap.from('.exp-entry', {
          y: 18,
          opacity: 0,
          duration: 0.55,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
            once: true,
          },
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  const renderEntry = (exp: (typeof experience)[number], withNode = false) => {
    const metrics = EXP_METRICS[exp.id] || [];
    return (
      <article key={exp.id} className="exp-entry relative py-8 first:pt-0 last:pb-0">
        {withNode && (
          <span
            aria-hidden="true"
            className="absolute -left-[25px] md:-left-[37px] top-[10px] w-2.5 h-2.5 rounded-full bg-canvas border-2 border-accent"
          />
        )}

        <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-2 mb-3">
          <div className="flex items-center gap-3.5">
            {exp.image && (
              <img
                src={exp.image}
                alt={exp.title}
                className="w-10 h-10 rounded-[4px] object-contain border border-hairline bg-white p-1 shrink-0"
              />
            )}
            <div>
              <h3 className="font-display text-xl font-bold text-ink">{exp.title}</h3>
              <p className="text-sm text-ink-muted font-medium">{exp.role}</p>
            </div>
          </div>

          <div className="font-mono text-xs text-ink-muted tabular-nums md:text-right shrink-0">
            <div>{exp.period}</div>
            <div className="opacity-75">{exp.location}</div>
          </div>
        </div>

        <p className="text-sm md:text-[15px] text-ink-muted leading-relaxed max-w-[72ch]">
          {exp.description}
        </p>

        {metrics.length > 0 && (
          <div className="flex flex-wrap gap-x-5 gap-y-1.5 mt-4 font-mono text-[11px] text-signal">
            {metrics.map((m) => (
              <span key={m}>{m}</span>
            ))}
          </div>
        )}
      </article>
    );
  };

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="py-20 md:py-28 border-b border-hairline scroll-mt-16"
    >
      <div className="mx-auto max-w-6xl px-5 md:px-10 space-y-20">
        {/* Work Experience */}
        <div>
          <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-ink mb-10">
            Work Experience
          </h2>
          <div className="border-t border-hairline divide-y divide-hairline pt-8">
            {workExperience.map((exp) => renderEntry(exp, false))}
          </div>
        </div>

        {/* College Experience (IIT Palakkad) */}
        <div className="pt-12 border-t border-hairline">
          <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 mb-12">
            <h2 className="font-display text-2xl md:text-3xl font-bold tracking-tight text-ink">
              College Experience
            </h2>
            <span className="font-mono text-xs text-ink-muted">
              IIT Palakkad
            </span>
          </div>

          <div className="college-timeline relative pl-7 md:pl-10">
            <svg
              aria-hidden="true"
              className="absolute left-0 top-2 bottom-2 w-4 h-[calc(100%-16px)] overflow-visible"
              viewBox="0 0 16 100"
              preserveAspectRatio="none"
            >
              <line
                x1="8"
                y1="0"
                x2="8"
                y2="100"
                stroke="var(--border)"
                strokeWidth="1.5"
                vectorEffect="non-scaling-stroke"
              />
              <line
                ref={spineRef}
                x1="8"
                y1="0"
                x2="8"
                y2="100"
                stroke="var(--accent)"
                strokeWidth="2"
                vectorEffect="non-scaling-stroke"
              />
            </svg>

            <div className="divide-y divide-hairline">
              {collegeExperience.map((exp) => renderEntry(exp, true))}
            </div>
          </div>
        </div>

        {/* Education Editorial Layout */}
        <div id="education" className="pt-12 border-t border-hairline scroll-mt-20">
          <h2 className="font-display text-2xl md:text-3xl font-bold tracking-tight text-ink mb-8">
            Education
          </h2>

          <div className="border-t border-hairline divide-y divide-hairline">
            {education.map((edu) => {
              const parts = edu.details.split('•').map((p) => p.trim()).filter(Boolean);
              const scorePart = parts[0] || '';
              const extraPart = parts.slice(1).join(' ');
              const isCoursework = extraPart.toLowerCase().startsWith('relevant coursework:');
              const courseworkItems = isCoursework
                ? extraPart
                    .replace(/^relevant coursework:\s*/i, '')
                    .split(',')
                    .map((c) => c.trim())
                    .filter(Boolean)
                : [];
              const otherNote = !isCoursework && extraPart ? extraPart : '';

              return (
                <div
                  key={edu.id}
                  className="py-7 grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-8 items-start"
                >
                  {/* Left: logo + institution + degree */}
                  <div className="md:col-span-6 flex items-start gap-3.5">
                    {edu.image && (
                      <img
                        src={edu.image}
                        alt={edu.institution}
                        className="w-10 h-10 rounded-[4px] object-contain border border-hairline bg-white p-1 shrink-0 mt-0.5"
                      />
                    )}
                    <div className="space-y-1">
                      <h3 className="font-display text-lg md:text-xl font-bold text-ink leading-snug">
                        {edu.institution}
                      </h3>
                      <p className="text-sm font-medium text-accent">{edu.degree}</p>
                      <p className="font-mono text-[11px] text-ink-muted tabular-nums pt-0.5">
                        {edu.period} &nbsp;·&nbsp; {edu.location}
                      </p>
                    </div>
                  </div>

                  {/* Right: score callout + clean separated coursework/note */}
                  <div className="md:col-span-6 space-y-3 md:pl-6 md:border-l border-hairline">
                    {scorePart && (
                      <div className="font-mono text-sm font-semibold text-ink tabular-nums">
                        {scorePart}
                      </div>
                    )}

                    {courseworkItems.length > 0 && (
                      <div className="space-y-2">
                        <div className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                          Relevant Coursework
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {courseworkItems.map((course) => (
                            <span
                              key={course}
                              className="px-2.5 py-1 rounded-[3px] border border-hairline bg-surface-muted font-mono text-[11px] text-ink"
                            >
                              {course}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {otherNote && (
                      <p className="text-xs text-ink-muted leading-relaxed">
                        {otherNote}
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
