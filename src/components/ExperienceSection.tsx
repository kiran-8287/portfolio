import { useEffect, useLayoutEffect, useRef, useState, type RefObject } from 'react';
import { FiVolume2, FiVolumeX } from 'react-icons/fi';
import { portfolioData } from '../data/portfolio';
import BirdFlock from './BirdFlock';
import { loadTrainAudio } from './trainAudio';
import day from '../assets/rail-day.webp';
import night from '../assets/rail-night.webp';
import train from '../assets/rail-train.webp';
import './ExperienceSection.css';

const routes = ['Professional', 'Campus Leadership', 'Education'] as const;
type Route = typeof routes[number];
const { experience, education } = portfolioData;
const jobs = experience.filter(item => item.category === 'work');
const campus = experience.filter(item => item.category === 'campus').reverse();
const schools = [...education].reverse();

const campusNotes: Record<string, string> = {
  iac: 'I managed the conclave website in Svelte, tested it for traffic spikes and fixed issues during the event.',
  iar: 'I lead four developers building the alumni portal. Our React dashboard and Express and Firebase APIs help staff search, update and export 2,000+ alumni records.',
  ecell: 'I mentor the Entrepreneurship Cell’s web team, review code and guide architecture decisions for student initiatives and events.',
};

const stations: Record<string, [string, string]> = {
  iac: ['IAC', 'IAC'], iar: ['IAR Cell', 'IAR'], ecell: ['E-Cell', 'ECL'],
  dav: ['DAV BDL', 'DAV'], 'sri-chaitanya': ['Sri Chaitanya', 'MPC'], iit: ['IIT Palakkad', 'IIT'],
};

function Railway({ offset, position }: { offset: number; position: RefObject<HTMLDivElement | null> }) {
  return (
    <div className="rail-landscape" aria-hidden="true">
      <img className="rail-day" src={day} alt="" loading="lazy" />
      <img className="rail-night" src={night} alt="" loading="lazy" />
      <div className="rail-clouds" />
      <svg className="rail-birds" viewBox="-22 -25 119 60" fill="currentColor">
        <BirdFlock />
      </svg>
      <div className="rail-track">
        <div ref={position} className="rail-position" style={{ '--stop': offset + '%' } as React.CSSProperties}>
          <div className="rail-train"><img src={train} alt="" loading="lazy" /></div>
        </div>
      </div>
    </div>
  );
}

function TicketStamp({ label, code, year }: { label: string; code: string; year: string }) {
  return (
    <div className="rail-stub" aria-hidden="true">
      <svg viewBox="0 0 120 120">
        <defs><path id="ticket-rim" d="M15 60a45 45 0 0 1 90 0" /></defs>
        <g fill="none" stroke="currentColor">
          <circle cx="60" cy="60" r="56" strokeWidth="2.7" />
          <circle cx="60" cy="60" r="52" />
          <circle cx="60" cy="60" r="39" />
          <path d="M11 65H109M18 86H102" strokeWidth="1.7" />
        </g>
        <g fill="currentColor" textAnchor="middle" fontFamily="Consolas, monospace" fontWeight="700">
          <text fontSize="10" letterSpacing="2.2"><textPath href="#ticket-rim" startOffset="50%">{label}</textPath></text>
          <text x="60" y="82" fontSize="17" letterSpacing="3">{code}</text>
          <text x="60" y="101" fontSize="11">{year}</text>
        </g>
        <g fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinejoin="round">
          <rect x="45" y="29" width="30" height="26" rx="6" />
          <path d="M46 44h28M48 55l-6 7M72 55l6 7M47 59h26M60 33v10M52 34h16" />
          <circle cx="52" cy="49" r="1" /><circle cx="68" cy="49" r="1" />
        </g>
      </svg>
    </div>
  );
}

function Professional() {
  return jobs.map(job => job.id === 'vehant' ? (
    <article className="rail-ticket rail-feature" key={job.id}>
      <div className="rail-lead">
        <img src={job.image} alt="" loading="lazy" />
        <h3>{job.title}</h3>
        <p>Software Development Engineer Intern</p>
        <small>{job.period.replace(' - ', ' – ')} · {job.location}</small>
      </div>
      <div className="rail-story">
        <p>I built a full-stack tool that processes dual-energy X-ray data, lets users edit bag regions and generates synthetic scans in batches.</p>
        <p>Reusing Python workers reduced process startup time by <strong>up to 90%</strong>.</p>
        <small>React · TypeScript · Node.js · Python · Docker</small>
      </div>
      <TicketStamp label="INTERNSHIP" code="SDE" year="2026" />
    </article>
  ) : (
    <article key={job.id} className="rail-ticket rail-entry">
      <h3>{job.title}</h3>
      <h4>{job.role}</h4>
      <small>{job.period} · {job.location}</small>
      <p>{job.description}</p>
    </article>
  ));
}

type Stop = typeof schools[number] | typeof campus[number];

function StationTicket({ item }: { item: Stop }) {
  const school = 'institution' in item;
  const period = item.id === 'iac' ? 'Nov 2024' : item.period.replace(' - ', ' – ');
  return (
    <article className="rail-ticket rail-feature rail-arrival">
      <div className="rail-lead">
        <img src={item.image} alt="" loading="lazy" />
        <h3>{school ? item.institution : item.title}</h3>
        <p>{school ? item.degree : item.role}</p>
        <small>{period} · {item.location}</small>
      </div>
      <div className="rail-story">
        {school ? item.details.split('•').map(part => <p key={part}>{part.trim()}</p>) :
          <p>{campusNotes[item.id] ?? item.description}</p>}
      </div>
      <TicketStamp label={school ? 'EDUCATION' : 'CAMPUS'} code={stations[item.id][1]}
        year={item.period.match(/\d{4}/)?.[0] ?? ''} />
    </article>
  );
}

type Journey = { to: Route; phase: 'departing' | 'crossing' | 'entering' }
  | { to: Route; phase: 'local'; from: number };

export default function ExperienceSection() {
  const [route, setRoute] = useState<Route>(() =>
    window.location.hash === '#education' ? 'Education' : 'Professional'
  );

  const [selected, setSelected] = useState({ 'Campus Leadership': 0, Education: schools.length - 1 });
  const [soundOn, setSoundOn] = useState(false);
  const [soundLoading, setSoundLoading] = useState(false);
  const [soundError, setSoundError] = useState(false);
  const audio = useRef<AudioContext | null>(null);
  const sound = useRef<Awaited<ReturnType<typeof loadTrainAudio>> | null>(null);

  async function toggleSound() {
    if (soundOn) {
      sound.current?.stop();
      setSoundOn(false);
      return;
    }
    setSoundLoading(true);
    setSoundError(false);
    try {
      const context = audio.current ??= new AudioContext();
      await context.resume();
      sound.current ??= await loadTrainAudio(context);
      setSoundOn(true);
    } catch {
      setSoundError(true);
    } finally {
      setSoundLoading(false);
    }
  }

  useEffect(() => {
    function silence() {
      if (document.hidden) sound.current?.stop();
    }
    document.addEventListener('visibilitychange', silence);
    return () => {
      document.removeEventListener('visibilitychange', silence);
      void audio.current?.close();
      audio.current = null;
      sound.current = null;
    };
  }, []);
  const position = useRef<HTMLDivElement>(null);
  const [journey, setJourney] = useState<Journey | null>(null);
  const [facingLeft, setFacingLeft] = useState(false);
  const stops = route === 'Education' ? schools : campus;
  const active = route === 'Professional' ? 0 : selected[route];
  const ticket = journey?.phase === 'local' ? journey.from : active;
  // The train and the station buttons share the same responsive width.
  const offset = route === 'Professional' ? 0 : ((active + .5) / stops.length - .5) * 100;

  // Short legs (near an edge) take less time, keeping wheel speed continuous across routes.
  const leg = 780 + offset * (facingLeft ? -9 : 9);
  const duration = journey?.phase === 'departing' ? 1560 - leg : leg;

  function depart(next: Route, station: number) {
    const changingRoute = next !== route;
    const reverse = routes.indexOf(next) < routes.indexOf(route);
    if (journey?.phase === 'departing' && changingRoute && reverse === facingLeft) {
      // Keep moving when a new destination lies in the same direction.
      setJourney({ to: next, phase: 'departing' });
      return;
    }
    if (!changingRoute && station === active && journey?.phase !== 'departing') return;

    const animate = !position.current?.closest('[data-paused="true"]') &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (soundOn && animate) {
      const left = changingRoute ? reverse : station < active;
      const seconds = (780 + offset * (left ? 9 : -9)) / 1000;
      sound.current?.depart(changingRoute, left, offset / 100, seconds);
    }
    if (changingRoute) {
      setFacingLeft(reverse);
      if (animate) {
        setJourney({ to: next, phase: 'departing' });
        return;
      }
      setRoute(next);
    } else {
      setFacingLeft(journey?.phase === 'departing' ? !facingLeft : station < active);
    }
    if (next !== 'Professional') setSelected(prev => ({ ...prev, [next]: station }));
    setJourney(animate ? { to: next, phase: 'local', from: ticket } : null);
  }

  useLayoutEffect(() => {
    if (!journey || !position.current) return;
    // Follow the actual transition, including interruption by pause or reduced motion.
    const animations = position.current.getAnimations();
    const moves = animations.map(animation => animation.finished);
    if (journey.phase === 'entering' || journey.phase === 'local') {
      const ms = Number(animations[0]?.effect?.getComputedTiming().duration);
      if (ms > 0) sound.current?.arrive(ms / 1000, offset / 100, journey.phase === 'entering');
      else sound.current?.stop();
    }
    let superseded = false;
    void Promise.allSettled(moves).then(() => {
      if (superseded) return;
      if (journey.phase === 'departing') {
        const next = journey.to;
        setRoute(next);
        if (next !== 'Professional') setSelected(prev => ({ ...prev, [next]: next === 'Education' ? schools.length - 1 : 0 }));
        // Settle on the opposite edge without animating across the new scene.
        setJourney({ to: next, phase: 'crossing' });
      } else if (journey.phase === 'crossing') {
        setJourney({ to: journey.to, phase: 'entering' });
      } else {
        setJourney(null);
        if (position.current?.closest('[data-paused="true"]')) sound.current?.stop();
      }
    });
    return () => { superseded = true; };
  }, [journey, offset]);

  useEffect(() => {
    function selectAnchor() {
      const id = window.location.hash.slice(1);
      if (id === 'education' || id === 'experience') navigate(id);
    }
    function selectRoute(event: Event) {
      navigate((event as CustomEvent<string>).detail);
    }
    function navigate(id: string) {
      const education = id === 'education';
      sound.current?.stop();
      setJourney(null);
      setFacingLeft(false);
      setRoute(education ? 'Education' : 'Professional');
      if (education) setSelected(prev => ({ ...prev, Education: schools.length - 1 }));
    }
    window.addEventListener('portfolio:route', selectRoute);
    window.addEventListener('hashchange', selectAnchor);
    return () => {
      window.removeEventListener('hashchange', selectAnchor);
      window.removeEventListener('portfolio:route', selectRoute);
    };
  }, []);

  return (
    <section className="railway" id="experience" aria-labelledby="experience-title"
      data-route={route} data-view={journey?.to ?? route} style={{ '--leg': duration + 'ms' } as React.CSSProperties}
      data-travel={journey?.phase ?? 'stopped'} data-left={facingLeft}>
      <div className="rail-scene" id="education">
        <Railway offset={offset} position={position} />
        <div className="rail-top">
          <div className="rail-heading">
            <h2 id="experience-title">Experience</h2>
            <button className="rail-sound" type="button" aria-label="Train sound" aria-pressed={soundOn}
              disabled={soundLoading} aria-busy={soundLoading}
              title={soundError ? 'Sound unavailable. Retry' : soundOn ? 'Mute train sound' : 'Enable train sound'}
              onClick={toggleSound}>
              {soundOn ? <FiVolume2 /> : <FiVolumeX />}
            </button>
          </div>
          <div role="group" aria-label="Experience route" className="rail-routes">
            {routes.map(label => (
              <button key={label} type="button" aria-pressed={(journey?.to ?? route) === label}
                aria-controls="rail-content" onClick={() => depart(label, label === route ? active : label === 'Education' ? schools.length - 1 : 0)}>
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>
      <div id="rail-content" className="rail-content" aria-busy={!!journey}>
        {route === 'Professional' ? (
          <>
            <div className="rail-stations" aria-hidden="true"><span>Vehant Technologies</span></div>
            <Professional />
          </>
        ) : (
          <>
            <div className="rail-stations" role="group" aria-label={route + ' stations'}>
              {stops.map((item, i) => (
                <button type="button" key={item.id} aria-pressed={active === i} aria-controls="rail-ticket"
                  onClick={() => depart(route, i)}>
                  {stations[item.id][0]}
                  <small>{item.period.split(' - ')[0]}</small>
                </button>
              ))}
            </div>
            <div aria-live="polite" id="rail-ticket">
              <StationTicket key={stops[ticket].id} item={stops[ticket]} />
            </div>
          </>
        )}
      </div>
    </section>
  );
}
