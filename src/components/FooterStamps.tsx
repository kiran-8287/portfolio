import { RobotDrawing } from './StudioRobot';
import laptop from '../assets/work-laptop.webp';
import train from '../assets/rail-train.webp';
import postbox from '../assets/contact-postbox.webp';

function Sketchbook() {
  return (
    <svg className="stamp-book" viewBox="0 0 160 160" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <defs>
        <linearGradient id="book-paper">
          <stop stopColor="#fbe5b7" />
          <stop offset=".36" stopColor="#fff9e2" />
          <stop offset=".5" stopColor="#d8b484" />
          <stop offset=".55" stopColor="#fff0c8" />
          <stop offset="1" stopColor="#fffbea" />
        </linearGradient>
      </defs>
      <g transform="rotate(-9 80 80)">
        <path fill="#532619" opacity=".24" d="M13 55Q49 44 80 55Q113 45 149 54L148 138Q110 131 80 140Q45 130 13 139Z" />
        <path fill="#28566b" stroke="#203646" strokeWidth="3"
          d="M9 47Q45 39 80 49Q115 39 151 47V132Q117 126 80 135Q43 125 9 132Z" />
        <path fill="#ecd5aa" stroke="#a47e52" strokeWidth="2"
          d="M12 43Q47 34 80 45Q110 34 148 43V128Q114 121 80 131Q47 121 12 128Z" />
        <path fill="url(#book-paper)" stroke="#956338" strokeWidth="1.5"
          d="M15 39Q48 29 80 42Q112 29 145 39V122Q111 115 80 128Q49 115 15 122Z" />
        <path stroke="#976d4a" opacity=".6" d="M80 43V127" />
        <path fill="#b53725" d="M88 42L97 39V69L92 64L88 70Z" />
        <circle cx="38" cy="68" r="11" fill="#ef9e35" />
        <path fill="#92bec7" d="M20 89L37 76L45 82L59 62L74 80V103H20Z" />
        <path fill="#fff9e8" d="M49 76L59 62L69 74L60 71L57 75L55 72Z" />
        <path fill="#397288" d="M20 82L31 76L58 93L74 81V105H20Z" />
        <path fill="#285a50" d="M20 96Q32 89 50 98L74 88V112Q46 105 20 112Z" />
        <path stroke="#fff1c4" strokeWidth="2" d="M45 96Q60 99 47 102T46 108" />
        <path stroke="#435664" strokeWidth="2" d="M48 53q4 -2 7 2q3 -5 8 -4M24 55q3 -1 5 2l4 -3" />
        <g stroke="#48748b" strokeWidth="2.5">
          <path d="M89 82l42 -3M89 91l49 -3M89 100l39 -3M89 109l26 -2" />
        </g>
        <path fill="#c95933" stroke="#993420" strokeWidth="1.5" d="M102 57l34 -10 -11 25 -9 -10 -7 6 1 -8Z" />
        <path fill="#ffe9ba" d="M110 60l24 -12 -18 14 -7 6Z" />
      </g>
      <g className="stamp-pencil">
        <g transform="translate(133 69) rotate(25)" stroke="#643923" strokeWidth="1.5">
          <rect x="-5" y="0" width="10" height="57" rx="2" fill="#ed692e" />
          <path fill="#f7ce81" d="M-5 56L0 69L5 56Z" />
          <path stroke="#203344" strokeWidth="3" d="M0 65v4" />
          <path stroke="#ffa63b" strokeWidth="4" d="M-2 11V54" />
          <path fill="#bdc6bf" d="M-5 5H5V12H-5Z" />
        </g>
      </g>
    </svg>
  );
}

const stampArt = {
  home: <span className="stamp-robot"><RobotDrawing pose="ready" heart={false} /></span>,
  about: <Sketchbook />,
  projects: (
    <>
      <img className="stamp-laptop" src={laptop} alt="" loading="lazy" />
      <svg className="stamp-code" viewBox="0 0 100 100" strokeLinecap="round" strokeLinejoin="round" fill="none">
        <path d="M40 40l-9 8 9 8m20 -16 9 8 -9 8" stroke="#8cefe1" strokeWidth="3.8" />
        <path d="M54 36l-8 24" stroke="#ffc16a" strokeWidth="3.6" />
      </svg>
    </>
  ),
  experience: (
    <>
      <span className="stamp-rails" />
      <img className="stamp-train" src={train} alt="" loading="lazy" />
    </>
  ),
  skills: (
    <>
      <span className="stamp-orbit" />
      <span className="stamp-sun" />
    </>
  ),
  contact: (
    <>
      <img className="stamp-postbox" src={postbox} alt="" loading="lazy" />
      <svg className="stamp-letter" viewBox="0 0 40 26" fill="#fff3d4" stroke="#aa693b" strokeWidth="1.5">
        <rect x="1" y="1" width="38" height="24" rx="2" />
        <path d="M2 2l18 13 18-13" />
        <circle cx="20" cy="15" r="3" fill="#b93021" />
      </svg>
    </>
  ),
};

export function FooterStamp({ chapter }: { chapter: keyof typeof stampArt }) {
  return stampArt[chapter];
}
