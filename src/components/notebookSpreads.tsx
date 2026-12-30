import { FiArrowLeft, FiArrowRight } from 'react-icons/fi';
import kiran from '../data/kiran.json';
import { portfolioData } from '../data/portfolio';

export function notebookSpreads(rested: boolean, toggleRest: () => void, compact = false) {
  return [
    {
      title: 'About',
      next: 'Open my sketchbook',
      leftStyle: '',
      rightStyle: '',
      left: (
        <>
          <figure><img alt={portfolioData.personal.name} src={portfolioData.personal.avatar} loading="lazy" /><figcaption>IIT Palakkad, Class of ’28</figcaption></figure>
          <svg className="doodle" viewBox="0 0 92 82" aria-hidden="true"><path d="M12 64Q41 60 78 66Q89 70 73 73Q33 78 10 71Q3 67 12 64M21 37Q39 39 63 36Q63 55 53 63Q46 68 31 63Q22 58 21 37ZM63 40Q81 35 74 49Q70 56 58 55M22 37Q25 31 45 32Q60 32 63 36"/><path className="steam" d="M35 28C27 20 44 17 37 9M48 26C40 21 57 13 49 4"/><path d="M26 43Q27 54 33 57M28 45L33 43M29 48L34 46M31 51L35 49"/></svg>
          <span className="fuel">Powered by coffee &amp;<br />Hyderabadi biryani.</span>
        </>
      ),
      right: (
        <>
          <h2>Hi, I’m <em>Sai Kiran<svg aria-hidden="true" viewBox="0 0 200 12" preserveAspectRatio="none"><path d="M3 9Q85 -2 197 5M34 10Q111 4 168 8"/></svg></em>.</h2>
          {compact ? <>
            <p>I study Data Science and Engineering at <strong>IIT Palakkad</strong>.</p>
            <p>Two students tap “buy” on the last sandwich. Who gets it?</p>
            <p>I build software to answer questions like that.</p>
          </> : <>
          <p>I’m a B.Tech student in Data Science and Engineering at <strong>IIT Palakkad</strong>.</p>
          <p>I like questions that sound a little ridiculous. How do you tell two grains of rice apart when they’re touching? What if two people order the last sandwich at the same time?</p>
          <p>I lead the tech team behind a platform for <strong>2,000+ alumni</strong>. At <strong>Vehant Technologies</strong>, I built tools to generate synthetic X-ray scans.</p>
          </>}
          <div className="metrics">
            <span><strong>{kiran.cgpa}<small> / 10</small></strong>CGPA</span>
            <span><strong>{kiran.leetcode}</strong>{compact ? 'LeetCode' : 'LeetCode solves'}</span>
            <span><strong>{portfolioData.projects.length}</strong>Projects</span>
          </div>
        </>
      ),
    },
    {
      title: 'Rice and sandwiches',
      next: 'Next sketch',
      leftStyle: 'case illustrated',
      rightStyle: 'case illustrated',
      left: (
        <>
          <h3>Two grains in a<br />trench coat.</h3>
          <div className="cartoon rice" role="img" aria-label="Two suspicious grains of rice sharing a trench coat."></div>
          <p>{compact ? 'One long grain or two short ones? My rice analyzer checks.' : 'Two grains touching in a photo can look like one very long grain. I taught my rice analyzer to separate them, then outline each one so you can check its work.'}</p>
        </>
      ),
      right: (
        <>
          <h3>One sandwich.<br />Two optimists.</h3>
          <div className="cartoon sandwich" role="img" aria-label="Two very determined coffee mugs racing for a sandwich."></div>
          {compact ? <p>Two taps, one sandwich. I made sure the café can only sell it once.</p> : <>
          <p>Imagine two students tapping Order at the same time. Both screens say there’s one sandwich left. Both students are right.</p>
          <p>For the campus café app, I made the stock check and update a single database transaction. Only one order goes through.</p>
          <div className="hand">Who gets the bigger half is a social problem.</div>
          </>}
        </>
      ),
    },
    {
      title: 'The cube and the door',
      next: 'Field notes',
      leftStyle: 'case illustrated',
      rightStyle: 'case illustrated',
      left: (
        <>
          <h3>The cube needed<br />a moment.</h3>
          <div className="cartoon cube" role="img" aria-label="A scrambled cube studying its own instruction manual."></div>
          <p>{compact ? 'A Web Worker solves the cube so the page stays responsive.' : 'I gave my Rubik’s Cube solver a Web Worker so it can puzzle over a solution while the page still responds to clicks. We all need a little space to think.'}</p>
        </>
      ),
      right: (
        <>
          <h3>A door walks<br />out of a wall.</h3>
          <div className="cartoon door" role="img" aria-label="A wooden door in sneakers escaping from its brick wall."></div>
          {compact ? <p>Move a wall in Planora and the door comes along. No more doors in the garden.</p> : <>
          <p>Drawing a door is easy. Move the wall, though, and you’ve got a much more interesting question. Who tells the door?</p>
          <p>In Planora, each opening belongs to a wall. I can rearrange a room without leaving a perfectly good door out in the garden.</p>
          </>}
        </>
      ),
    },
    {
      title: 'Search and data',
      next: 'Debug notes',
      leftStyle: 'case',
      rightStyle: 'case illustrated',
      left: (
        <>
          <div className="tag">TechSearch</div>
          <h3>I wanted a second opinion. From me.</h3>
          {compact ? <p>Search for “wait for several promises”. Can my engine find <strong>Promise.all()</strong>?</p> : <>
          <p>Imagine searching for “wait for several promises”. An excellent answer might just say <strong>Promise.all()</strong>.</p>
          <p>I built a search engine that looks at both the words and their meaning. Then I built a lab to see where the two disagree.</p>
          </>}
          <div className="trace">Exact words <FiArrowRight aria-hidden /> Ranked list <FiArrowLeft aria-hidden /> Meaning</div>
        </>
      ),
      right: (
        <>
          <div className="tag">CrimeScope</div>
          <h3>When is nothing<br />actually something?</h3>
          <svg role="img" className="scribble" viewBox="0 0 330 120" aria-label="Two spreadsheet cells, a recorded zero and a missing value">
          <g fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round"><path d="M45 61L43 9L124 7L123 61L45 62M205 61L204 8L285 10L284 62L204 61M84 82L84 68L78 74M84 68L89 74M245 84L245 68L238 75M245 68L250 75"/><ellipse cx="83" cy="34" rx="10" ry="16" transform="rotate(12 83 34)"/></g>
          <text x="83" y="107" textAnchor="middle">zero recorded</text><text x="245" y="107" textAnchor="middle">no data</text></svg>
          {compact ? <p>Zero cases and missing data can look identical on a map. I gave each its own meaning in CrimeScope.</p> : <>
          <p>On a map, a district with zero recorded cases can look just like a district where the data is missing.</p>
          <p>In CrimeScope, I kept the gaps visible. Otherwise, a blank spreadsheet cell could tell a story the data never did.</p>
          </>}
        </>
      ),
    },
    {
      title: 'Debug notes',
      next: 'After hours',
      leftStyle: 'case',
      rightStyle: 'case',
      left: (
        <>
          <div className="tag">Nescafe IITPKD &nbsp;·&nbsp; 02:00 AM</div>
          <h3>It worked until we<br />tried hostel Wi-Fi.</h3>
          {compact ? <p>Campus orders timed out on hostel Wi-Fi. A small proxy got them moving again.</p> : <>
          <p>We were launching campus ordering when requests to Supabase started timing out on the hostel network.</p>
          <p>I routed the database calls through a small Node.js and Express proxy. Students could order again.</p>
          </>}
          <div className="trace">Hostel Wi-Fi <FiArrowRight aria-hidden /> Proxy <FiArrowRight aria-hidden /> Supabase</div>
        </>
      ),
      right: (
        <>
          <div className="tag">Vehant Technologies &nbsp;·&nbsp; Internship</div>
          <h3>Why were the scans<br />taking so long?</h3>
          {compact ? <p>Starting Python over and over took longer than generating the scans. Reusing workers cut startup time by <strong>up to 90%</strong>.</p> : <>
          <p>When I ran a batch of synthetic X-ray scans, the generator spent most of its time starting new Python processes.</p>
          <p>I kept a pool of workers running, sent jobs in batches and capped how many could run at once.</p>
          <p>That cut the time spent starting processes by <strong>up to 90%</strong>.</p>
          </>}
          <div className="trace">Job queue <FiArrowRight aria-hidden /> Worker pool <FiArrowRight aria-hidden /> Scans</div>
        </>
      ),
    },
    {
      title: 'After hours',
      next: 'Back to About',
      leftStyle: 'case',
      rightStyle: 'case illustrated',
      left: (
        <>
          <h3>“I’ll just look up<br />one thing.”</h3>
          <p>{compact ? 'Three questions later, I’ve started a side project.' : 'That’s usually how I end up with three more questions and the beginnings of a side project.'}</p>
          <svg role="img" className="scribble" viewBox="0 0 340 156" aria-label="Three overlapping tabs, each leading to a new question."><g stroke="currentColor" fill="#f8f1e6" strokeLinejoin="round" strokeWidth="1.6">
          <path d="M4 7L251 3L253 75L5 77Z"/><path d="M38 44L289 46L286 121L35 119Z"/><path d="M79 86L332 82L336 149L78 152Z"/>
          <path fill="none" d="M226 19l10 9m-10 1l10-11M265 59l9 10m-10 1l10-12M305 98l10 10m-10 0l10-10M148 133q38-7 107-3" /></g>
          <text x="20" y="31">How does this work?</text><text x="53" y="72">Could I build one?</text><text x="97" y="115">New repository</text></svg>
          <div className="hand">The first tab is still open.</div>
        </>
      ),
      right: (
        <>
          <h3>My most underrated debugging tool.</h3>
          <svg viewBox="0 0 300 154" className="scribble" aria-hidden="true">
          <g fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
          <path d="M112 133l-10 13M188 132l11 13M119 16l-8-10Q80 5 76 37l10 7q14-24 33-28M184 17l9-11q27 4 31 30l-10 9q-12-23-30-28"/>
          <circle cx="150" cy="77" r="66"/><circle cx="150" cy="77" r="59"/>
          <path d="M150 24v6M150 125v6M98 77h6M196 77h6M150 77L149 34" />
          <path className="clock-hand" d="M150 77l26-16" strokeWidth="5"/><circle cx="150" cy="77" r="3" fill="currentColor"/>
          <path d="M62 16l-12 2 4-12M233 20l10 4-3-11M56 36l-13 5 3-10M239 38l15 9-1-13"/></g>
          {rested ? <g><text x="15" y="89">aha!</text><text x="236" y="105">8 AM</text></g> : <g><text x="34" y="96">z</text><text x="12" y="76" fontSize="26">Z</text><text x="238" y="105">2 AM</text></g>}
          </svg>
          {compact ? <p>{rested ? '8 AM. Ten minutes later, the bug is fixed.' : '2 AM. Three hours on one bug. More coffee, or a little sleep?'}</p> : <>
          <p aria-live="polite">
            {rested
              ? 'Ten minutes into the morning and there’s the fix. I’m delighted for nine of those minutes. The last one is for wondering why I stayed up.'
              : 'It’s 2 AM. I’ve spent three hours staring at the same bug. I could make more coffee. Or I could try something radical.'}
          </p>
          <button type="button" className="nap" onClick={toggleRest}>
            {rested ? 'Back to 2 AM' : 'Sleep on it'}
          </button>
          </>}
        </>
      ),
    },
  ];
}
