import type { ReactNode } from 'react';

const ink = '#233545';
const paper = '#fff2d2';
const gold = '#ffbd4a';
const red = '#f16a4b';
const teal = '#45b6a6';
const sky = '#9ed9ef';
const blue = '#417ca9';

const illustrations: Record<string, ReactNode> = {
  'nescafe-iitpkd': (
    <g transform="rotate(-8 28 28)">
      <path fill={red} d="M11 15h34l-4 33q-12 5-26 0z" />
      <path fill="#ae3829" stroke="none" d="M37 19h7l-4 28-10 2q6-11 7-30" />
      <path fill={paper} d="M11 12l2-6q15-3 30 0l2 6M8 12q20-4 40 0v6q-20-3-40 0z" />
      <path stroke={paper} d="M16 22l1 10" />
      <g transform="rotate(36 28 33)">
        <ellipse fill={gold} cx="28" cy="33" rx="7" ry="10" />
        <path d="M28 24c-7 9 7 9 0 18" />
      </g>
    </g>
  ),
  techsearch: (
    <>
      <path fill={gold} d="M30 36l6-6 14 13q4 5-2 8-3 1-6-2z" />
      <path d="M36 41l6-6" />
      <circle cx="22" cy="22" r="18" fill={blue} />
      <circle cx="22" cy="22" r="14" fill={sky} />
      <path stroke={paper} strokeWidth="3" d="M12 18q2-6 10-6" />
      <path d="M18 19l-4 4 4 4m8-8 4 4-4 4m-3-10-3 12" />
    </>
  ),
  'grain-quality-analyzer': (
    <g transform="rotate(19 28 28)">
      <path d="M26 50Q25 26 28 9" />
      <path fill={teal} d="M26 48Q10 44 7 28q16 5 19 20Zm1 1q5-17 22-23-4 16-22 23Z" />
      <g fill={gold}>
        <path d="M28 17Q19 11 28 2q8 8 0 15Z" />
        {[0, 10, 20].map(y => (
          <path key={y} transform={`translate(0 ${y})`} d="M27 22Q16 22 15 9q11 2 12 13Zm1 0q11 0 12-13-11 2-12 13Z" />
        ))}
      </g>
    </g>
  ),
  crimescope: (
    <>
      <path fill={paper} d="M6 19l15-5 14 5 13-4 5 30-17 5-16-5-17 5z" />
      <path fill={teal} stroke="none" d="M6 39l9-8 5 2-1 11-15 5zm29-8 13-9 2 13-14 8z" />
      <path d="M21 15l-1 30m15-25 1 30M9 25l11 7 15 6 13 4" strokeWidth="1.5" />
      <path fill={red} d="M30 36C26 31 17 22 17 16a13 13 0 0 1 26 0q0 7-13 20Z" />
      <circle cx="30" cy="16" r="5" fill={paper} />
    </>
  ),
  numerix: (
    <>
      <path stroke={blue} strokeWidth="3" d="M5 44q21 13 46-1" />
      <path fill={sky} d="M25 4h6v10h-6zM25 14 9 42l-1 9 7-6 15-27z" />
      <path fill={gold} d="M31 14l16 27 1 10-8-6-15-27z" />
      <path d="M13 33h30m-15-4v8" />
      <circle cx="28" cy="15" r="8" fill={red} />
      <circle cx="28" cy="15" r="2" fill={paper} />
    </>
  ),
  termsguard: (
    <>
      <path fill={paper} d="M7 5h26l10 10v33H7z" />
      <path fill={gold} d="M33 5v11h10" />
      <path d="M14 15h11m-11 7h15m-15 7h6m-6 7h5" />
      <path fill={teal} d="M38 21l14 6q0 20-14 25-14-5-14-25Z" />
      <path fill="#237a74" stroke="none" d="M38 23v27q11-5 12-22z" />
      <path stroke={paper} strokeWidth="3.5" d="M31 35l5 5 9-10" />
    </>
  ),
  'vehant-xray': (
    <>
      <rect x="4" y="7" width="48" height="38" rx="5" fill={blue} />
      <rect x="9" y="12" width="38" height="28" rx="2" fill={ink} />
      <g stroke="#86f1de">
        <path d="M23 21v-4h10v4m-18 0h26v13H15zM20 21v13m16-13v13" />
      </g>
      <path stroke={gold} strokeWidth="3" d="M4 27h48" />
      <path fill={paper} d="M21 45h14l4 5H17z" />
    </>
  ),
  planora: (
    <g transform="rotate(-7 28 28)">
      <path fill={blue} d="M6 7h40v43H6z" />
      <path stroke={paper} d="M12 13h28v30H12zM25 13v15H12m13 0h6m-2 15v-8" />
      <path fill={gold} d="M24 45l2-10L45 9l7 5-19 26z" />
      <path fill={red} d="M42 13l4-6q3-3 7 2l-1 5-3 4z" />
      <path fill={paper} d="M24 45l2-10 7 5z" />
    </g>
  ),
  'fin-voice': (
    <>
      <rect x="9" y="4" width="21" height="32" rx="10" fill={red} />
      <path d="M10 16h6m-6 6h6m7-6h6m-6 6h6M4 24q1 17 16 17 16 0 16-17M20 41v9m-9 0h18" strokeWidth="3" />
      <circle cx="39" cy="36" r="14" fill={gold} />
      <path d="M33 29h12m-12 5h11m-9-5q6 0 6 5t-7 5l8 6" />
    </>
  ),
  'aarogya-hms': (
    <>
      <path fill={teal} d="M16 17v-7q0-4 4-4h16q4 0 4 4v7h-6v-5H22v5Z" />
      <rect x="4" y="16" width="48" height="33" rx="6" fill={paper} />
      <path fill={red} d="M24 22h8v7h7v7h-7v7h-8v-7h-7v-7h7z" />
      <path d="M10 17v31m36-31v31" />
    </>
  ),
  'lumina-crm': (
    <>
      <rect x="4" y="10" width="42" height="35" rx="5" fill={paper} />
      <path fill={teal} d="M4 20v-5q0-5 5-5h32q5 0 5 5v5z" />
      <circle cx="17" cy="29" r="4" fill={gold} />
      <path fill={gold} d="M10 40a7 6 0 0 1 14 0z" />
      <path d="M29 27h10m-10 6h6" />
      <path fill={red} d="M27 47l12-12-4-4 17-1-1 17-5-5-12 11z" />
    </>
  ),
  rubiks: (
    <>
      <path fill={gold} d="M28 3l23 12-23 12L5 15Z" />
      <path fill={red} d="M5 15l23 12v26L5 41Z" />
      <path fill={teal} d="M51 15 28 27v26l23-12Z" />
      <path d="M13 11l23 12v26M20 7l23 12v26M43 11 20 23v26M36 7 13 19v26M5 24l23 12 23-12M5 32l23 12 23-12" strokeWidth="1.7" />
    </>
  ),
};

export default function ProjectIcon({ id }: { id: string }) {
  return (
    <svg className="project-icon" aria-hidden="true" viewBox="0 0 56 56" fill="none"
      stroke={ink} strokeWidth="2.25" strokeLinejoin="round" strokeLinecap="round">
      {illustrations[id] ?? <path fill={paper} d="M5 12h17l6 6h23v28H5z" />}
    </svg>
  );
}
