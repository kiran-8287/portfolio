import { memo } from 'react';
import './PortfolioSky.css';

// A stable scatter prevents stars from jumping when changing themes.
function starLayer(seed: number, count: number) {
  const sample = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
  return Array.from({ length: count }, (_, i) => (
    <circle key={i} cx={sample() * 1600} cy={sample() * 1000}
      r={.55 + sample() ** 3 * 1.25} opacity={.3 + sample() * .7} />
  ));
}

const stars = [starLayer(439, 160), starLayer(87, 54), starLayer(1657, 38)];

export default memo(function PortfolioSky() {
  return (
    <div aria-hidden="true" className="portfolio-sky">
      <div className="sky-day">
        <div className="cloud cloud-east" />
        <div className="cloud cloud-west" />
        <div className="cloud cloud-far" />
        <svg className="sky-flock" viewBox="0 0 110 45" fill="currentColor">
          <path d="M0 11Q10 10 17 17Q28 8 39 11Q28 12 17 21Q9 14 0 11Z" />
          <path d="M42 30Q50 28 56 34Q63 28 73 29Q65 30 56 37Q50 32 42 30Z" />
          <path d="M79 4Q86 3 91 8Q98 2 106 3Q99 4 91 11Q85 6 79 4Z" />
        </svg>
      </div>
      <div className="sky-night">
        <svg viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" fill="currentColor">
          {stars.map((layer, i) => <g key={i}>{layer}</g>)}
        </svg>
        <div className="sky-meteor" />
        <div className="sky-meteor sky-meteor-west" />
      </div>
    </div>
  );
});
