import { useEffect, useRef, useState } from 'react';
import { FiPause, FiPlay } from 'react-icons/fi';
import './StudioMotion.css';

interface StudioMotionProps {
  background: string;
  paused: boolean;
  onToggle: () => void;
}

export default function StudioMotion({ background, paused, onToggle }: StudioMotionProps) {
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
      <svg ref={scene} viewBox="0 0 1824 862" preserveAspectRatio="none"
        aria-hidden="true" className="studio-motion">
        <defs>
          <radialGradient id="cloud-edge">
            <stop offset=".81" stopColor="white"/>
            <stop offset="1" stopColor="white" stopOpacity="0"/>
          </radialGradient>
          {/* Feather the edges of the moving cloud bank above the ridge and below the moon. */}
          <mask id="cloud-bank" maskUnits="userSpaceOnUse" x="600" y="0" width="1224" height="400">
            <ellipse cx="1575" cy="151" rx="430" ry="210" fill="url(#cloud-edge)"/>
            <ellipse cx="1312" cy="210" rx="165" ry="125" fill="url(#cloud-edge)"/>
            <ellipse cx="1200" cy="304" rx="492" ry="94" fill="url(#cloud-edge)"/>
          </mask>
        </defs>
        <g mask="url(#cloud-bank)">
          <g className="cloud-drift">
            <image href={background} width="1824" height="862" />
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
