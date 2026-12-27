import { memo } from 'react';
import BirdFlock from './BirdFlock';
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
        <svg className="sky-flock" viewBox="-22 -25 119 60" fill="currentColor">
          <BirdFlock />
        </svg>
      </div>
      <div className="sky-night">
        <svg viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" fill="currentColor">
          {stars.map((layer, i) => <g key={i}>{layer}</g>)}
        </svg>
        <div className="sky-meteor" />
        <div className="sky-meteor sky-meteor-west" />
        <div className="sky-meteor sky-meteor-low" />
        <div className="sky-meteor sky-meteor-high" />
      </div>
    </div>
  );
});
