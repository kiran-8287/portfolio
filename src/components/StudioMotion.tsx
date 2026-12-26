import { useEffect, useRef, useState } from 'react';
import { FiPause, FiPlay } from 'react-icons/fi';
import './StudioMotion.css';

interface StudioMotionProps {
  background: string;
  night: boolean;
  paused: boolean;
  onToggle: () => void;
}

export default function StudioMotion({ background, night, paused, onToggle }: StudioMotionProps) {
  const scene = useRef<SVGSVGElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const svg = scene.current!;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(svg);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const svg = scene.current!;
    const motion = window.matchMedia('(prefers-reduced-motion: no-preference)');
    function update() {
      const play = visible && !paused && motion.matches;
      svg.getAnimations({ subtree: true }).forEach(anim => play ? anim.play() : anim.pause());
    }
    update();
    motion.addEventListener('change', update);
    return () => motion.removeEventListener('change', update);
  }, [paused, visible]);

  return (
    <>
      <svg ref={scene} viewBox="0 0 1672 941" preserveAspectRatio="none"
        aria-hidden="true" className="studio-motion">
        <defs>
          <radialGradient id="cloud-edge">
            <stop offset=".81" stopColor="white"/>
            <stop offset="1" stopColor="white" stopOpacity="0"/>
          </radialGradient>
          <radialGradient id="moon-sky">
            <stop offset=".47" stopColor="#031d40"/>
            <stop offset="1" stopColor="#031d40" stopOpacity="0"/>
          </radialGradient>
          {/* Feather the edges of the moving cloud bank above the ridge and below the moon. */}
          <mask id="cloud-bank" maskUnits="userSpaceOnUse" x="570" y="0" width="1102" height="438">
            <ellipse cx="1450" cy="155" rx="405" ry="226" fill="url(#cloud-edge)"/>
            <ellipse cx="1070" cy="321" rx="422" ry="111" fill="url(#cloud-edge)"/>
            <circle cx="1044" cy="153" r="35" fill="black" />
          </mask>
        </defs>
        <g mask="url(#cloud-bank)">
          <g className="cloud-drift">
            <image href={background} width="1672" height="941" />
            {night && <circle cx="1044" cy="153" r="72" fill="url(#moon-sky)" />}
          </g>
        </g>
      </svg>
      <button type="button" className="studio-playback" data-paused={paused} aria-label={paused ? 'Play scene' : 'Pause scene'}
        onClick={onToggle}>
        {paused ? <FiPlay /> : <FiPause />}
      </button>
    </>
  );
}
