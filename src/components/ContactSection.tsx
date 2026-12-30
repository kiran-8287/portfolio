import { playSound } from './effects';
import { useEffect, useRef, useState } from 'react';
import { useLenis } from 'lenis/react';
import { FiCheckCircle, FiCopy, FiRotateCcw, FiSend } from 'react-icons/fi';
import { portfolioData } from '../data/portfolio';
import { RobotDrawing } from './StudioRobot';
import postbox from '../assets/contact-postbox.webp';
import train from '../assets/rail-train.webp';
import './ContactSection.css';

const { personal } = portfolioData;
const stamps = ['Train', 'Coffee', 'Night sky'];
const greetings = ['I deliver in O(1).', 'Try the stamp!', 'My shift starts at 2 AM.'];

function Postmark() {
  return (
    <svg aria-hidden="true" className="mark" viewBox="0 0 170 94">
      <g stroke="currentColor" fill="none" strokeWidth="1.8">
        <circle cx="48" cy="47" r="43" />
        <circle cx="48" cy="47" r="39" strokeWidth=".8" />
        <path id="postal-seal" d="M17 47a31 31 0 0 1 62 0" stroke="none" />
        <path d="M14 37h68M14 57h68M86 29q20 -11 40 0t40 0M89 42q20 -11 40 0t40 0M89 55q20 -11 40 0t40 0M86 68q20 -11 40 0t40 0" />
      </g>
      <g fill="currentColor" fontFamily="Consolas,monospace" textAnchor="middle" fontWeight="bold" fontSize="12">
        <text letterSpacing="1.5"><textPath href="#postal-seal" startOffset="50%">PALAKKAD</textPath></text>
        <text x="48" y="51" fontSize="13">02 AM</text>
        <text x="48" y="73">• SKV •</text>
      </g>
    </svg>
  );
}

function flyToPostbox(envelope: HTMLElement, button: HTMLElement, slot: HTMLElement) {
  const section = envelope.offsetParent as HTMLElement;
  if (!envelope.animate || section.closest('[data-paused="true"]') ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const origin = section.getBoundingClientRect();
  const start = button.getBoundingClientRect();
  const end = slot.getBoundingClientRect();
  if (start.top > innerHeight || start.bottom < 0) return;

  // Use section coordinates so the letter stays on course while scrolling.
  const x = start.left + start.width / 2 - origin.left;
  const y = start.top - origin.top;
  const tx = end.left - origin.left;
  const ty = end.top - origin.top;
  const scale = slot.parentElement!.clientWidth * .11 / envelope.offsetWidth;
  const pose = (a: number, b: number, rotation: number, w: number, h = w) => ({
    transform: `translate(${a - 67}px,${b - 43}px) rotate(${rotation}deg) scale(${w},${h})`,
  });
  return envelope.animate([
    { ...pose(x, y, 8, .1), opacity: 0 },
    { ...pose(x - 15, y - 70, -9, .86), offset: .18 },
    { ...pose((x + tx) / 2, Math.max(62, Math.min(ty, y) - 95), -18, .86), offset: .55 },
    { ...pose(tx, ty, 0, scale), offset: .86 },
    pose(tx, ty, 0, scale, 0),
  ], { duration: 1300, easing: 'ease-in-out' });
}

export default function ContactSection() {
  const lenis = useLenis();
  function frameCard(target: HTMLElement, center: boolean) {
    const reduced = target.closest('[data-paused="true"]') || matchMedia('(prefers-reduced-motion: reduce)').matches;
    const top = target.getBoundingClientRect().top + window.scrollY - (center ? Math.max(86, (innerHeight - target.clientHeight) / 2) : 100);
    if (lenis) lenis.scrollTo(top, { duration: .45, immediate: !!reduced });
    else window.scrollTo({ top, behavior: reduced ? 'instant' : 'smooth' });
  }
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [flipped, setFlipped] = useState(false);
  const [stamp, setStamp] = useState(0);
  const [speech, setSpeech] = useState('');
  const [copy, setCopy] = useState('');
  const greeting = useRef(0);
  const speechTimer = useRef<number>(0);
  const copyTimer = useRef<number>(0);
  const envelope = useRef<HTMLDivElement>(null);
  const slot = useRef<HTMLElement>(null);
  const submit = useRef<HTMLButtonElement>(null);
  const turn = useRef<HTMLButtonElement>(null);
  const back = useRef<HTMLButtonElement>(null);
  const message = useRef<HTMLTextAreaElement>(null);
  const sending = status === 'sending';
  const sent = status === 'sent';

  useEffect(() => () => {
    clearTimeout(speechTimer.current);
    clearTimeout(copyTimer.current);
  }, []);

  function say(text: string) {
    clearTimeout(speechTimer.current);
    setSpeech(text);
    speechTimer.current = window.setTimeout(() => setSpeech(''), 2800);
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(personal.email);
      setCopy('Copied!');
    } catch {
      setCopy('Copy manually');
    }
    clearTimeout(copyTimer.current);
    copyTimer.current = window.setTimeout(() => setCopy(''), 2400);
  }

  function flip() {
    const card = turn.current?.closest<HTMLElement>('.card');
    if (card && (card.getBoundingClientRect().top < 75 || card.getBoundingClientRect().bottom > innerHeight)) frameCard(card, true);
    setFlipped(!flipped);
    requestAnimationFrame(() => (flipped ? turn : back).current?.focus({ preventScroll: true }));
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending || sent || flipped) return;
    const form = event.currentTarget;
    const { VITE_EMAILJS_SERVICE_ID: service, VITE_EMAILJS_TEMPLATE_ID: template,
      VITE_EMAILJS_PUBLIC_KEY: publicKey } = import.meta.env;

    if ([service, template, publicKey].some(key => !key?.trim() || key.startsWith('YOUR_'))) {
      setStatus('error');
      return;
    }
    setStatus('sending');
    try {
      const { default: emailjs } = await import('@emailjs/browser');
      await emailjs.sendForm(service, template, form, { publicKey });
    } catch {
      setStatus('error');
      return;
    }

    playSound('slide');
    // A cancelled animation must never present a successful send as a failed one.
    try {
      if (envelope.current && submit.current && slot.current) {
        if (slot.current.getBoundingClientRect().top < 76 && submit.current.getBoundingClientRect().top < innerHeight) {
          frameCard(slot.current.parentElement ?? slot.current, false);
        }
        const letter = envelope.current;
        const flight = flyToPostbox(letter, submit.current, slot.current);
        if (flight) {
          letter.classList.add('flying');
          await flight.finished.catch(() => {});
          letter.classList.remove('flying');
        }
      }
    } finally {
      form.reset();
      setStatus('sent');
      playSound('stamp');
      say('Special delivery!');
    }
  }

  return (
    <section id="contact" aria-labelledby="contact-heading">
      <div className="world" aria-hidden="true">
        <div className="cloud" /><div className="cloud west" />
      </div>
      <div className="layout">
        <div className="intro">
          <h2 id="contact-heading">Say <em>hello.</em></h2>
          <p>I’m in IIT Palakkad’s class of 2028 and open to software engineering opportunities in 2027. Got a project in mind or a bug that only shows up at 2 AM? I’d love to hear from you.</p>
          <div className="email">
            <a href={`mailto:${personal.email}`}>{personal.email}</a>
            <button type="button" onClick={copyEmail} aria-label="Copy email address" title="Copy email address">
              <FiCopy /><span id="copied" role="status">{copy}</span>
            </button>
          </div>
          <div className="links">
            <a target="_blank" rel="noopener noreferrer" href={personal.links.github}>GitHub ↗</a>
            <a target="_blank" rel="noopener noreferrer" href={personal.links.linkedin}>LinkedIn ↗</a>
          </div>
        </div>
        <div className={`vignette ${speech ? 'speaking happy' : ''}`}>
          <img alt="" className="box" src={postbox} loading="lazy" />
          <i ref={slot} id="slot" />
          <button id="bot" type="button" aria-label="Say hello to the postbot"
            onClick={() => say(greetings[greeting.current++ % greetings.length])}>
            <RobotDrawing pose="ready" heart={false} />
          </button>
          <div className="speech" role="status">{speech}</div>
        </div>
        <div id="contact-postcard" className={`desk ${flipped ? 'flipped' : ''}`}
          onKeyDown={event => { if (flipped && event.key === 'Escape') flip(); }}>
          <div className="card">
            <div className={`face front ${sent ? 'sent' : ''}`} inert={flipped}>
              <form className="compose" onSubmit={handleSubmit} aria-busy={sending} inert={sent}>
                <div className="stationery">
                  <h3>Dear Sai Kiran,</h3>
                  <button type="button" className={`stamp type${stamp}`}
                    aria-label={`${stamps[stamp]} stamp. Change stamp`} title="Change stamp"
                    onClick={() => setStamp((stamp + 1) % stamps.length)}>
                    <span className="cut">
                      <span className="print"><img src={train} alt="" loading="lazy" /><i /></span>
                      <small>INDIA</small>
                    </span>
                    <span className="stamp-hint">Change stamp</span>
                  </button>
                  <Postmark />
                </div>
                <div className="fields">
                  <label className="message">Message
                    <textarea name="message" ref={message} required maxLength={2000} data-lenis-prevent
                      placeholder="What’s on your mind?" readOnly={sending}
                      onChange={e => e.target.setCustomValidity(e.target.value.trim() ? '' : 'Please write a message.')} />
                  </label>
                  <label>Your name
                    <input name="fullName" autoComplete="name" placeholder="Full name" required
                      pattern=".*\S.*" maxLength={120} readOnly={sending} />
                  </label>
                  <label>Your email
                    <input type="email" name="email" autoComplete="email" placeholder="you@example.com"
                      required maxLength={254} readOnly={sending} />
                  </label>
                </div>
                <div className="toolbar">
                  <button type="button" className="turn" ref={turn} onClick={flip} disabled={sending}>
                    <FiRotateCcw />Turn over
                  </button>
                  <button type="submit" className="send" ref={submit} disabled={sending}>
                    {sending ? 'Sending…' : 'Send postcard'} <FiSend />
                  </button>
                </div>
                {status === 'error' && (
                  <p className="error" role="alert">Couldn’t confirm delivery. Your draft is still here.
                    Try again or <a href={`mailto:${personal.email}`}>email me directly</a>.</p>
                )}
              </form>
              {sent && (
                <div className="thanks" role="status">
                  <FiCheckCircle />
                  <h3>Postcard sent!</h3>
                  <p>Thanks for writing. I’ll get back to you at the email you shared.</p>
                  <button type="button" className="send" onClick={() => {
                    setStatus('idle');
                    requestAnimationFrame(() => message.current?.focus());
                  }}>Write another</button>
                </div>
              )}
            </div>
            <div className="face back" inert={!flipped}>
              <div className="picture">
                <p>Greetings from <strong>Palakkad</strong></p>
                <img src={train} alt="" loading="lazy" />
              </div>
              <div className="line">
                <span>Kerala, India</span>
                <button type="button" className="turn" ref={back} onClick={flip}>
                  <FiRotateCcw />Write a note
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div ref={envelope} className="fly" aria-hidden="true">
        <svg viewBox="0 0 132 84" fill="#fff7dd" stroke="#b5976e" strokeWidth="1.5">
          <rect x="1" y="1" width="130" height="82" rx="5" />
          <path d="M3 81 65 28 129 81M2 3 66 51 130 3" />
          <circle cx="66" cy="48" r="11" fill="#bd3923" />
        </svg>
      </div>
    </section>
  );
}
