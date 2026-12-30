import { playSound } from './effects';
import { useId, useEffect, useRef, useState } from 'react';
import type { RefObject } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import './StudioRobot.css';

gsap.registerPlugin(useGSAP);

type Pose = 'ready' | 'fall' | 'down' | 'rise' | 'happy';

function Expression({ pose, heart, prefix }: { prefix: string; pose: Pose; heart: boolean }) {
  if (pose === 'down') {
    return <path d="M60 76l12 12m0-12L60 88m38-12 12 12m0-12L98 88M76 99q5-6 9-2t9-2"
      fill="none" stroke="#78fff7" strokeWidth="4" strokeLinecap="round"/>;
  }
  if (pose === 'fall') {
    return <g fill="#78fff7" stroke="none">
      <circle cx="66" cy="77" r="7"/><circle cx="107" cy="77" r="7"/>
      <ellipse cx="86" cy="97" rx="4" ry="5"/>
    </g>;
  }
  return (
    <g className="robot-face" stroke="none">
      {heart ? [66, 108].map(x => (
        <path key={x} transform={`translate(${x} 83)`} fill="#21c9c9"
          d="M0 10C-23-5-7-16 0-7C7-16 23-5 0 10Z"/>
      )) : (
        <>
          <g className="robot-eyes" fill={'url(#' + prefix + '-bot-pixel)'}>
            <rect x="60" y="76" width="12" height="14" rx="3.5"/>
            <rect x="103" y="76" width="12" height="14" rx="3.5"/>
          </g>
          <path className="robot-grin" d="M58 80q8-13 16 0m27 0q8-13 16 0M77 93q10 12 20 0"
            stroke="#56fdf6" strokeWidth="4.5" strokeLinecap="round" fill="none"/>
        </>
      )}
    </g>
  );
}

export function RobotDrawing({ pose, heart, dizzy }: { pose: Pose; heart: boolean; dizzy?: boolean }) {
  const prefix = useId();
  return (
    <svg viewBox="0 0 150 190" aria-hidden="true">
      <defs>
        <radialGradient id={prefix + '-shell'} cx=".79" cy=".14" r=".87">
          <stop stopColor="#fff9d7"/>
          <stop offset=".34" stopColor="#ffd080"/>
          <stop offset=".67" stopColor="#ce8350"/>
          <stop offset=".9" stopColor="#805147"/>
          <stop offset="1" stopColor="#373345"/>
        </radialGradient>
        <linearGradient id={prefix + '-visor'} x2=".32" y2="1">
          <stop stopColor="#2d2523"/><stop offset=".32" stopColor="#050809"/>
          <stop offset=".8" stopColor="#090809"/><stop offset="1" stopColor="#251810"/>
        </linearGradient>
        <linearGradient id={prefix + '-bot-pixel'} x2="0" y2="1">
          <stop stopColor="#07bbb9"/><stop offset="1" stopColor="#35fff2"/>
        </linearGradient>
        <radialGradient id={prefix + '-bot-shadow'}>
          <stop stopColor="#241018" stopOpacity=".95"/><stop offset="1" stopColor="#451614" stopOpacity="0"/>
        </radialGradient>
        <path id={prefix + '-brain-outline'} d="M73 37V12C68 0 50 3 51 17C36 14 33 36 46 35H99C111 35 110 15 95 18C98 5 81 0 73 12M51 17L55 19M95 18L91 20"/>
      </defs>
      <ellipse className="robot-shadow" cx="71" cy="177" rx="80" ry="14" fill={'url(#' + prefix + '-bot-shadow)'}/>
      <g className="robot-body" stroke="#43262b" strokeWidth="1.6" fill={'url(#' + prefix + '-shell)'}>
        <ellipse cx="112" cy="144" rx="11" ry="25" transform="rotate(-28 112 144)"/>
        <path d="M44 130Q51 111 79 112Q103 110 110 139L108 169Q87 186 50 175Q35 166 44 130Z"/>
        <path d="M59 119Q81 128 100 118" stroke="#583434" strokeWidth="3" fill="none"/>
        <ellipse cx="88" cy="134" rx="2.5" ry="3" fill="#35d7cc" strokeWidth=".7"/>
        <g className="robot-foot">
          <rect x="100" y="149" width="42" height="34" rx="17"/>
          <ellipse cx="126" cy="166" rx="15" ry="17"/>
          <path d="M114 156Q121 146 132 152" fill="none" stroke="#ffe6b0"/>
        </g>
        <rect x="50" y="152" width="43" height="35" rx="17"/>
        <ellipse cx="77" cy="170" rx="16" ry="18"/>
        <path d="M65 162Q71 151 83 156" fill="none" stroke="#ffe6b0"/>
        <g className="robot-arm">
          <rect x="29" y="122" width="27" height="54" rx="14" transform="rotate(12 42 149)"/>
          <path d="M50 131Q52 144 47 152" stroke="#ffdb99" strokeWidth="2.6" fill="none"/>
        </g>
        <g className="robot-neck">
          <g className="robot-head">
            <g transform="rotate(-3 75 82)">
              <g className="robot-crest" fill="none" strokeLinejoin="round" strokeLinecap="round">
                <use href={'#' + prefix + '-brain-outline'} stroke="#63fffc" strokeWidth="6"/>
                <use href={'#' + prefix + '-brain-outline'} stroke="#049899" strokeWidth="2.7"/>
              </g>
              <rect x="9" y="38" width="127" height="82" rx="38"/>
              <path d="M14 63Q23 39 57 39H96Q117 40 127 53" stroke="#fff2c7" fill="none"/>
              <path d="M13 64Q23 42 54 39" fill="none" stroke="#87bcea" strokeWidth="2"/>
              <ellipse cx="16" cy="84" rx="12" ry="18" fill="#704733"/>
              <ellipse cx="12" cy="84" rx="7" ry="14" fill="#10202a" stroke="#3bffff" strokeWidth="2.4"/>
              <rect x="42" y="52" width="89" height="58" rx="25" fill={'url(#' + prefix + '-visor)'} stroke="#e39a53"/>
              <path d="M109 55Q123 57 126 72Q119 60 109 55" fill="#ffcd7c" stroke="none"/>
              {dizzy ? [66, 108].map(x => (
                <path key={x} transform={`translate(${x} 83)`} fill="none" stroke="#78fff7" strokeWidth="3" strokeLinecap="round"
                  d="M0 0c-5-3-6 6 0 6 10 0 10-15 0-15-9 0-13 8-10 15" />
              )) : <Expression prefix={prefix} pose={pose} heart={heart}/>}
            </g>
          </g>
        </g>
      </g>
      {pose === 'down' && (
        <g className="robot-sparks" fill="#ffdc77" stroke="#9c531a" strokeWidth="1.3">
          <path d="M-8 11L-5 1L5-3L-5-6L-8-17L-12-6L-22-3L-12 1Z"/>
          <path transform="translate(35 -11) scale(.72)" d="M0-14L4-4L15 0L4 4L0 15L-4 4L-15 0L-4-4Z"/>
        </g>
      )}
    </svg>
  );
}

interface RobotProps {
  ref: RefObject<HTMLButtonElement | null>;
  heart: boolean;
  hello: boolean;
  paused: boolean;
}

export default function StudioRobot({ ref, heart, hello, paused }: RobotProps) {
  const [pose, setPose] = useState<Pose>('ready');
  const motion = useRef<gsap.core.Timeline | null>(null);
  const help = useRef(false);
  const taps = useRef<number[]>([]);
  const [dizzy, setDizzy] = useState(false);
  const [message, setMessage] = useState('');
  const [greeting, setGreeting] = useState(false);
  const [late, setLate] = useState(false);
  const noteIndex = useRef(0);

  useEffect(() => {
    if (!dizzy) return;
    const id = window.setTimeout(() => setDizzy(false), 2200);
    return () => clearTimeout(id);
  }, [dizzy]);

  useEffect(() => {
    const bot = ref.current;
    if (!bot || paused) return;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const notes = ['Have a good day!', 'Small wins count too.', 'Glad you stopped by!', 'You’ve got this.', 'Hope something makes you smile today.'];
    let timer = 0;
    let hide = 0;
    let visible = false;
    function schedule() {
      const night = new Date().getHours() === 2;
      const delay = noteIndex.current ? 75000 + Math.random() * 30000 : night ? 1800 : 8500;
      timer = window.setTimeout(() => {
        if (!visible) return;
        if (!reduced.matches && !document.hidden && bot?.dataset.pose === 'ready' && !document.querySelector('dialog[open],textarea:focus,input:focus')) {
          const special = new Date().getHours() === 2 && !noteIndex.current;
          setLate(special);
          setMessage(special ? '2 AM crew! Sleep soon?' : notes[noteIndex.current % notes.length]);
          noteIndex.current++;
          hide = window.setTimeout(() => { setMessage(''); setLate(false); }, 4300);
        }
        schedule();
      }, delay);
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.intersectionRatio >= .8;
      clearTimeout(timer);
      if (visible) schedule();
      else { setMessage(''); setLate(false); }
    }, { threshold: .8 });
    observer.observe(bot);
    return () => {
      observer.disconnect();
      clearTimeout(timer);
      clearTimeout(hide);
      setMessage('');
      setLate(false);
    };
  }, [paused, ref]);

  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.set('.robot-body', { svgOrigin: '75 177' });
      gsap.set('.robot-shadow', { svgOrigin: '71 177' });
      gsap.set('.robot-neck', { svgOrigin: '75 119' });
      gsap.set('.robot-arm', { svgOrigin: '42 129' });
      gsap.set('.robot-foot', { svgOrigin: '105 154' });
      motion.current = gsap.timeline({ paused: true });
      return () => {
        motion.current = null;
        setPose('ready');
      };
    }, ref);
    return () => media.revert();
  }, { scope: ref });

  useGSAP(() => {
    motion.current?.paused(paused);
  }, [paused]);

  useEffect(() => {
    if (pose !== 'happy') return;
    const timer = window.setTimeout(() => setPose('ready'), 850);
    return () => window.clearTimeout(timer);
  }, [pose]);

  function wave(greet: boolean) {
    const timeline = motion.current;
    if (!timeline || paused || pose !== 'ready') return;
    const arm = ref.current!.querySelector('.robot-arm');
    // Clearing leaves the arm at its current angle, even on a quick pointer exit.
    timeline.clear();
    if (greet) {
      timeline
        .to(arm, { rotation: 101, x: -7, duration: .38, ease: 'power2.out' })
        .to(arm, { rotation: 65, duration: .24, ease: 'sine.inOut' })
        .to(arm, { rotation: 98, duration: .25, ease: 'sine.inOut' });
    }
    timeline.to(arm, { rotation: 0, x: 0, duration: .46, ease: 'power2.inOut' }).restart();
  }

  useGSAP(() => {
    if (!hello) return;
    wave(true);
    setGreeting(true);
    const id = window.setTimeout(() => setGreeting(false), 3200);
    return () => { clearTimeout(id); setGreeting(false); };
  }, [hello]);

  function play() {
    setMessage('');
    setLate(false);
    const now = performance.now();
    taps.current = [...taps.current.filter(time => now - time < 5000), now];
    if (taps.current.length === 5) {
      taps.current = [];
      setDizzy(true);
      playSound('chirp');
    }

    const timeline = motion.current;
    if (!timeline || paused) {
      if (pose === 'ready') setPose('happy');
      return;
    }
    if (pose === 'fall' || pose === 'down') {
      help.current = true;
      if (pose === 'down' && timeline.time() >= timeline.labels.rest) timeline.play('rise');
      return;
    }
    if (pose === 'rise') return;

    const select = gsap.utils.selector(ref);
    const [neck] = select('.robot-neck');
    const [body] = select('.robot-body');
    const [arm] = select('.robot-arm');
    const [foot] = select('.robot-foot');
    const [shadow] = select('.robot-shadow');
    const offset = Number(getComputedStyle(ref.current!).getPropertyValue('--landing-x'));
    // A second tap lets the current kick finish before pushing off.
    const checkHelp = () => {
      if (help.current) timeline.play('rise');
    };
    help.current = false;
    setPose('fall');
    timeline.clear()
      .to(body, { rotation: 7, y: -3, duration: .17, ease: 'power2.out' })
      .to(arm, { rotation: 78, x: 0, duration: .29, ease: 'sine.out' }, 0)
      .to(body, { rotation: -70, x: offset, y: -36, duration: .41, ease: 'power1.in' }, .17)
      .to(shadow, { x: offset - 52, scaleX: 1.24, duration: .41, ease: 'power1.in' }, .17)
      .to(arm, { rotation: -14, duration: .29, ease: 'power1.inOut' }, .29)
      .to(neck, { rotation: 6, duration: .32, ease: 'sine.inOut' }, .17)
      .to(neck, { rotation: -3, duration: .13, ease: 'power1.in' }, .49)
      .to(neck, { rotation: 0, duration: .23, ease: 'sine.out' })
      .call(() => { playSound('thud'); }, [], .58)
      .to(body, { rotation: -63, y: -42, duration: .12, ease: 'power1.out' }, .58)
      .to(body, { rotation: -70, y: -36, duration: .15, ease: 'power1.in' }, .7)
      .call(() => {
        if (!help.current) setPose('down');
        checkHelp();
      })
      .to(foot, { rotation: -35, duration: .2, repeat: 1, yoyo: true, ease: 'sine.inOut' })
      .call(checkHelp)
      .to(foot, { rotation: -24, duration: .24, repeat: 1, yoyo: true, ease: 'sine.inOut' })
      .addLabel('rest')
      .call(checkHelp)
      .addLabel('rise', '+=.62')
      .to(body, { rotation: -74, duration: .16, ease: 'sine.inOut', onStart: () => setPose('rise') }, 'rise')
      .to(arm, { rotation: 65, duration: .36, ease: 'power2.out' }, 'rise')
      .to(foot, { rotation: -14, duration: .33, ease: 'sine.inOut' }, 'rise')
      .to(body, { x: 0, rotation: 5, duration: .46, ease: 'power1.out' }, 'rise+=.16')
      .to(body, { y: -59, duration: .18, ease: 'power1.out' }, 'rise+=.16')
      .to(body, { y: 0, duration: .28, ease: 'power1.in' })
      .to(neck, { rotation: -7, duration: .22, ease: 'sine.inOut' }, 'rise+=.16')
      .to(neck, { rotation: 4, y: 2, duration: .26, ease: 'sine.inOut' }, 'rise+=.38')
      .to(neck, { rotation: 0, y: 0, duration: .3, ease: 'sine.out' }, 'rise+=.64')
      .to(shadow, { opacity: .55, duration: .23, repeat: 1, yoyo: true, ease: 'sine.inOut' }, 'rise+=.16')
      .to(shadow, { x: 0, scaleX: 1, duration: .46, ease: 'sine.inOut' }, 'rise+=.16')
      .to(arm, { rotation: 0, duration: .44, ease: 'sine.inOut' }, 'rise+=.36')
      .to(foot, { rotation: 0, duration: .29, ease: 'power1.in' }, 'rise+=.33')
      .to(body, { rotation: 0, duration: .32, ease: 'back.out(2)' }, 'rise+=.62')
      .call(() => setPose('happy'))
      .restart();
  }

  const label = pose === 'down' ? 'Help the robot up' : 'Play with the robot';
  return (
    <button type="button" ref={ref} className="studio-robot" aria-label={label} data-pose={pose} data-dizzy={dizzy}
      onPointerEnter={event => { if (event.pointerType !== 'touch') wave(true); }}
      onPointerLeave={() => wave(false)}
      onFocus={event => { if (event.currentTarget.matches(':focus-visible')) wave(true); }}
      onBlur={() => wave(false)}
      onClick={play}>
      <RobotDrawing pose={pose} heart={heart || late} dizzy={dizzy}/>
      {!paused && (dizzy || greeting || (message && pose === 'ready')) && (
        <span className="robot-note">{dizzy ? "Whoa, easy!" : greeting ? "Hey there!" : message}</span>
      )}
    </button>
  );
}
