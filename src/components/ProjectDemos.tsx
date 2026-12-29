import { useEffect, useState } from 'react';
import { FiArrowRight } from 'react-icons/fi';
import './ProjectDemos.css';

export function CafeDemo() {
  const [order, setOrder] = useState<'idle' | 'kitchen' | 'ready'>('idle');
  const pending = order !== 'idle';

  useEffect(() => {
    if (order !== 'kitchen') return;
    const timer = window.setTimeout(() => setOrder('ready'), 2300);
    return () => window.clearTimeout(timer);
  }, [order]);

  return (
    <section className={pending ? 'cafe pending' : 'cafe'}>
      <div className="screenBar"><b>Nescafé IITPKD</b><span>Order demo</span></div>
      <div aria-live="polite">
        <h4 key={order}>
          {order === 'idle' && <>Study<br /><em>break?</em></>}
          {order === 'kitchen' && <>In the<br /><em>kitchen.</em></>}
          {order === 'ready' && <>Ready for<br /><em>pickup!</em></>}
        </h4>
        {pending && <p>Coffee &amp; toastie<br />Order #27</p>}
      </div>
      <button className="miniBtn" onClick={() => setOrder(pending ? 'idle' : 'kitchen')}>
        {pending ? 'Start over' : <>Try an order <FiArrowRight /></>}
      </button>
      <div className="meal" aria-hidden="true">
        <i className="work-icon cup" /><i className="work-icon toastie" />
        <svg viewBox="0 0 30 30" stroke="currentColor" fill="none" strokeWidth="2.4" strokeLinecap="round">
          <path d="M3 21l6 2M9 8l6 7M23 3l1 8" />
        </svg>
      </div>
    </section>
  );
}

const documents = [
  ['CSS grid layout', 'MDN', 'columns rows layout wrap'],
  ['How do I wrap columns in CSS Grid?', 'Stack Overflow', 'layout rows auto fit'],
  ['Promise.all()', 'MDN', 'async javascript parallel wait several promises'],
  ['How does Promise.all handle errors?', 'Stack Overflow', 'async javascript fail rejection promises'],
  ['Array.prototype.map()', 'MDN', 'array map javascript loop'],
  ['How does array.map differ from forEach?', 'Stack Overflow', 'javascript loop'],
];

export function SearchDemo() {
  const [query, setQuery] = useState('CSS grid');
  const [search, setSearch] = useState(query);
  const terms = search.toLowerCase().match(/\w+/g) ?? [];
  const results = documents
    .map(doc => ({ doc, score: terms.filter(t => doc.join(' ').toLowerCase().match(/\w+/g)?.includes(t)).length }))
    .filter(result => result.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 2);

  return (
    <section className="search">
      <div className="screenBar"><b>Tech<em>Search</em></b><span>Sample results</span></div>
      <form onSubmit={e => { e.preventDefault(); setSearch(query); }}>
        <input aria-label="Search sample documents" maxLength={64}
          value={query} onChange={e => setQuery(e.target.value)} />
        <button className="miniBtn">Search</button>
      </form>
      <div className="samples">
        {['CSS grid', 'Promise.all', 'Array.map'].map(term => (
          <button key={term} onClick={() => { setQuery(term); setSearch(term); }}>{term}</button>
        ))}
      </div>
      <div className="results" aria-live="polite">
        {results.map(({ doc: [title, source] }) => (
          <p key={title}><small>{source}</small><b>{title}</b></p>
        ))}
        {!results.length && <p>Try one of the sample queries above.</p>}
      </div>
    </section>
  );
}

// Fixed sample, so a theme change never shuffles the objects during a scan.
const grains = Array.from({ length: 63 }, (_, i) => ({
  x: 50 + (Math.floor(i / 9) - 3) * 11,
  y: 50 + (i % 9 - 4) * 9.4,
})).filter(({ x, y }) => Math.hypot(x - 50, y - 50) <= 40)
  .map((grain, i) => ({ ...grain, short: i % 8 === 2, angle: Math.sin(i * 1423) * 60 }));
const broken = grains.filter(grain => grain.short).length;
const whole = grains.length - broken;

export function GrainDemo() {
  const [done, setDone] = useState(false);
  return (
    <section className="grains">
      <div className="screenBar"><b>Grain Quality Analyzer</b><span>Simulated sample</span></div>
      <svg className={done ? 'sample done' : 'sample'} viewBox="0 0 100 100" aria-hidden="true">
        <circle cx="50" cy="50" r="49" fill="#17392e" stroke="#acbb9b" strokeWidth="2" />
        {grains.map(({ x, y, short, angle }, i) => (
          <ellipse key={i} className={short ? 'short' : 'long'} cx={x} cy={y}
            rx={short ? 2.6 : 4.6} ry="1.98" fill="#ffefce"
            transform={'rotate(' + angle + ' ' + x + ' ' + y + ')'}
            style={{ transitionDelay: done ? y * 7 + 'ms' : '0ms' }} />
        ))}
        {done && <path className="scan" d="M0 50h100" stroke="#faffa7" strokeWidth="1" />}
      </svg>
      <div className="readout">
        <div aria-live="polite">
          {done ? (
            <><h4>{grains.length} grains</h4><p>{whole} whole · {broken} broken<br />
              {Math.round(100 * whole / grains.length)}% whole grains</p></>
          ) : (
            <><h4>Rice sample</h4><p>Check for whole and broken grains.</p></>
          )}
        </div>
        <button className="miniBtn" onClick={() => setDone(!done)}>
          {done ? 'Reset sample' : 'Analyze sample'}
        </button>
      </div>
    </section>
  );
}

// BNS 2024 figures from the regional comparison in the CrimeScope gallery.
const districts = [
  { name: 'Pune Rural', cases: 11662, rank: 6, total: 45 },
  { name: 'Jaipur Rural', cases: 4356, rank: 17, total: 59 },
];

export function CrimeDemo() {
  const [ranked, setRanked] = useState(false);
  return (
    <section className="crime">
      <div className="screenBar"><b>CrimeScope</b><span>2024 · BNS</span></div>
      <div aria-live="polite">
        <h4>{ranked ? 'Rank within each state' : 'Recorded cases by district'}</h4>
        <div className="stats">
          {districts.map(({ name, cases, rank, total }) => (
            <p key={name}>{name}
              <b>{ranked ? '#' + rank + ' of ' + total : cases.toLocaleString('en-US')}</b>
              <i style={{ transform: 'scaleX(' + (ranked ? rank / total : cases / districts[0].cases) + ')' }} />
            </p>
          ))}
        </div>
      </div>
      <button className="miniBtn" onClick={() => setRanked(!ranked)}>
        {ranked ? 'Compare case counts' : 'Compare state ranks'}
      </button>
    </section>
  );
}

const plotX = (x: number) => 16 + (x - 1) * 168;
const plotY = (x: number) => 94 - 40 * (x * x - 2);
const initial = { low: 1, high: 2, step: 0 };

export function NumerixDemo() {
  const [{ low, high, step }, setBounds] = useState(initial);
  const mid = (low + high) / 2;
  const finished = step >= 17;
  function advance() {
    if (finished) return setBounds(initial);
    const lower = mid * mid < 2;
    setBounds({ low: lower ? mid : low, high: lower ? high : mid, step: step + 1 });
  }

  return (
    <section className="math">
      <div className="screenBar"><b>NUMERIX</b><span>Bisection</span></div>
      <svg className="plot" viewBox="0 0 200 150" aria-hidden="true">
        <path stroke="#446079" fill="none" d="M16 12V136M0 94H200M16 54H198M16 14H198M16 134H198M100 8V135M184 8V135" />
        <rect x={plotX(low)} width={plotX(high) - plotX(low)} height="134" fill="#3adee8" opacity=".15" />
        <path d="M16 134Q100 94 184 14" fill="none" stroke="#89dddf" strokeWidth="3" />
        <g style={{ transform: 'translateX(' + plotX(mid) + 'px)' }}>
          <path d="M0 0v134" strokeDasharray="4 3" stroke="#ffc389" />
          <circle fill="#ffc389" r="5" cy={plotY(mid)} />
        </g>
        <g fontSize="13" fill="#fff"><text x="12" y="149">1</text><text x="180" y="149">2</text></g>
      </svg>
      <div className="readout">
        <h4>x² − 2 = 0</h4>
        <p aria-live="polite">Step {String(step).padStart(2, '0')}<br />x ≈ {mid.toFixed(5)}</p>
        <button className="miniBtn" onClick={advance}>{finished ? 'Restart' : 'Next step'}</button>
        <button className="reset" onClick={() => setBounds(initial)}>Reset</button>
      </div>
    </section>
  );
}
