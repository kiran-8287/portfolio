import { useEffect, useState } from 'react';
import type { Ref } from 'react';
import './StudioRobot.css';

type Pose = 'ready' | 'fall' | 'down' | 'rise' | 'happy';
const sequence = {
  fall: [540, 'down'],
  down: [1500, 'rise'],
  rise: [680, 'happy'],
  happy: [850, 'ready'],
} as const;

function Expression({ pose, heart }: { pose: Pose; heart: boolean }) {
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
          <g className="robot-eyes" fill="url(#bot-pixel)">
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

function RobotDrawing({ pose, heart }: { pose: Pose; heart: boolean }) {
  return (
    <svg viewBox="0 0 150 190" aria-hidden="true">
      <defs>
        <radialGradient id="shell" cx=".79" cy=".14" r=".87">
          <stop stopColor="#fff9d7"/>
          <stop offset=".34" stopColor="#ffd080"/>
          <stop offset=".67" stopColor="#ce8350"/>
          <stop offset=".9" stopColor="#805147"/>
          <stop offset="1" stopColor="#373345"/>
        </radialGradient>
        <linearGradient id="visor" x2=".32" y2="1">
          <stop stopColor="#2d2523"/><stop offset=".32" stopColor="#050809"/>
          <stop offset=".8" stopColor="#090809"/><stop offset="1" stopColor="#251810"/>
        </linearGradient>
        <linearGradient id="bot-pixel" x2="0" y2="1">
          <stop stopColor="#07bbb9"/><stop offset="1" stopColor="#35fff2"/>
        </linearGradient>
        <radialGradient id="bot-shadow">
          <stop stopColor="#241018" stopOpacity=".95"/><stop offset="1" stopColor="#451614" stopOpacity="0"/>
        </radialGradient>
        <path id="brain-outline" d="M73 37V12C68 0 50 3 51 17C36 14 33 36 46 35H99C111 35 110 15 95 18C98 5 81 0 73 12M51 17L55 19M95 18L91 20"/>
      </defs>
      <ellipse className="robot-shadow" cx="71" cy="177" rx="80" ry="14" fill="url(#bot-shadow)"/>
      <g className="robot-body" stroke="#43262b" strokeWidth="1.6" fill="url(#shell)">
        <ellipse cx="112" cy="144" rx="11" ry="25" transform="rotate(-28 112 144)"/>
        <path d="M44 130Q51 111 79 112Q103 110 110 139L108 169Q87 186 50 175Q35 166 44 130Z"/>
        <path d="M59 119Q81 128 100 118" stroke="#583434" strokeWidth="3" fill="none"/>
        <ellipse cx="88" cy="134" rx="2.5" ry="3" fill="#35d7cc" strokeWidth=".7"/>
        <g className="robot-foot">
          <rect x="100" y="149" width="42" height="34" rx="17"/>
          <ellipse cx="126" cy="166" rx="15" ry="17"/>
        </g>
        <rect x="50" y="152" width="43" height="35" rx="17"/>
        <ellipse cx="77" cy="170" rx="16" ry="18"/>
        <path d="M65 162Q71 151 83 156M114 156Q121 146 132 152" fill="none" stroke="#ffe6b0"/>
        <g className="robot-arm">
          <rect x="29" y="122" width="27" height="54" rx="14" transform="rotate(12 42 149)"/>
          <path d="M50 131Q52 144 47 152" stroke="#ffdb99" strokeWidth="2.6" fill="none"/>
        </g>
        <g className="robot-head">
          <g transform="rotate(-3 75 82)">
            <g className="robot-crest" fill="none" strokeLinejoin="round" strokeLinecap="round">
              <use href="#brain-outline" stroke="#63fffc" strokeWidth="6"/>
              <use href="#brain-outline" stroke="#049899" strokeWidth="2.7"/>
            </g>
            <rect x="9" y="38" width="127" height="82" rx="38"/>
            <path d="M14 63Q23 39 57 39H96Q117 40 127 53" stroke="#fff2c7" fill="none"/>
            <path d="M13 64Q23 42 54 39" fill="none" stroke="#87bcea" strokeWidth="2"/>
            <ellipse cx="16" cy="84" rx="12" ry="18" fill="#704733"/>
            <ellipse cx="12" cy="84" rx="7" ry="14" fill="#10202a" stroke="#3bffff" strokeWidth="2.4"/>
            <rect x="42" y="52" width="89" height="58" rx="25" fill="url(#visor)" stroke="#e39a53"/>
            <path d="M109 55Q123 57 126 72Q119 60 109 55" fill="#ffcd7c" stroke="none"/>
            <Expression pose={pose} heart={heart}/>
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
  ref: Ref<HTMLButtonElement>;
  heart: boolean;
  paused: boolean;
}

export default function StudioRobot({ ref, heart, paused }: RobotProps) {
  const [pose, setPose] = useState<Pose>('ready');

  useEffect(() => {
    if (pose === 'ready') return;
    const [duration, next] = sequence[pose];
    const timer = window.setTimeout(() => setPose(next), duration);
    return () => window.clearTimeout(timer);
  }, [pose]);

  const label = pose === 'down' ? 'Help the robot up' : 'Play with the robot';
  return (
    <button type="button" ref={ref} className="studio-robot" aria-label={label} data-pose={pose}
      onClick={() => {
        if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
          setPose('happy');
        } else if (pose === 'down') {
          setPose('rise');
        } else if (pose === 'ready' || pose === 'happy') {
          setPose('fall');
        }
      }}>
      <RobotDrawing pose={pose} heart={heart}/>
    </button>
  );
}
