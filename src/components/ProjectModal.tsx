import { useLayoutEffect, useRef, useState } from 'react';
import { FiArrowLeft, FiArrowRight, FiArrowUpRight, FiMaximize2, FiMinimize2, FiX } from 'react-icons/fi';
import { usePortfolioDialog } from '../hooks/usePortfolioDialog';
import './ProjectModal.css';
import type { Project } from '../data/projects';

interface ProjectModalProps {
  project: Project;
  projects: Project[];
  onSelect: (project: Project) => void;
  onClose: () => void;
}

function renderFormattedDescription(text: string) {
  const blocks = text.split(/\n\n+/).map((b) => b.trim()).filter(Boolean);

  return blocks.map((block, idx) => {
    if (block.startsWith('•') || block.startsWith('- ')) {
      const clean = block.replace(/^[•-]\s*/, '');
      const colonIdx = clean.indexOf(':');
      if (colonIdx > 0 && colonIdx < 48) {
        const heading = clean.slice(0, colonIdx);
        const body = clean.slice(colonIdx + 1).trim();
        return (
          <div key={idx} className="border-l-2 border-accent pl-3.5 py-0.5 text-sm leading-relaxed text-ink-muted">
            <span className="font-semibold text-ink">{heading}: </span>
            {body}
          </div>
        );
      }
      return (
        <p key={idx} className="border-l-2 border-hairline pl-3.5 text-sm leading-relaxed text-ink-muted">
          {clean}
        </p>
      );
    }

    return (
      <p key={idx} className="text-sm leading-relaxed text-ink-muted">
        {block}
      </p>
    );
  });
}

function Gallery({ project }: { project: Project }) {
  const [index, setIndex] = useState(0);
  const [zoom, setZoom] = useState(false);
  const strip = useRef<HTMLDivElement>(null);
  const count = project.images.length;
  const frame = project.images[index];
  const src = typeof frame === 'string' ? frame : frame?.src;

  useLayoutEffect(() => {
    const list = strip.current;
    const thumb = list?.children[index] as HTMLElement | undefined;
    if (list && thumb) list.scrollLeft = thumb.offsetLeft - (list.clientWidth - thumb.offsetWidth) / 2;
  }, [index]);

  function step(delta: number) {
    setIndex(i => (i + delta + count) % count);
  }

  if (!src) return (
    <div className="case-process">
      <img src={typeof project.image === 'string' ? project.image : project.image.src} alt={project.category} />
      <h3>From scan to dataset</h3>
      <ol>{['Import dual-energy scans', 'Edit regions of interest', 'Generate batches with reusable workers'].map((text, i) =>
        <li key={text}><b>0{i + 1}</b>{text}</li>)}</ol>
    </div>
  );

  return (
    <section className="case-gallery" data-zoom={zoom} aria-label="Project gallery"
      onKeyDown={e => {
        if (e.key === 'Escape' && zoom) { e.preventDefault(); setZoom(false); }
        if (e.key === 'ArrowLeft') step(-1);
        if (e.key === 'ArrowRight') step(1);
      }}>
      <button className="case-photo" aria-label={zoom ? 'Restore screenshot' : 'Enlarge screenshot'}
        aria-expanded={zoom} onClick={() => setZoom(!zoom)}>
        <img key={src} src={src} alt={typeof frame === 'string' ? project.name + ' screenshot ' + (index + 1) : frame.alt} />
        {zoom ? <FiMinimize2 /> : <FiMaximize2 />}
      </button>
      <div className="case-reel">
        <button aria-label="Previous image" onClick={() => step(-1)}><FiArrowLeft /></button>
        <div ref={strip} className="case-thumbs">
          {project.images.map((image, i) => (
            <button key={i} aria-label={'View screenshot ' + (i + 1)} aria-pressed={index === i} onClick={() => setIndex(i)}>
              <img src={typeof image === 'string' ? image : image.src} alt="" loading="lazy" />
            </button>
          ))}
        </div>
        <small aria-live="polite">{index + 1} / {count}</small>
        <button aria-label="Next image" onClick={() => step(1)}><FiArrowRight /></button>
      </div>
    </section>
  );
}

export default function ProjectModal({ project, projects, onSelect, onClose }: ProjectModalProps) {
  const dialog = usePortfolioDialog(true);
  const index = projects.indexOf(project);
  const next = projects[(index + 1) % projects.length];
  const { links } = project;
  const actions = [
    { label: 'Live demo', url: links.demo },
    ...(links.githubLinks ?? [{ label: 'Source code', url: links.github }]),
    { label: 'Demo video', url: links.video },
  ].filter(item => item.url);

  return (
    <dialog ref={dialog} className="casebook" aria-labelledby="case-name" data-lenis-prevent
      onCancel={e => { e.preventDefault(); onClose(); }}
      onClick={e => { if (e.target === e.currentTarget) onClose(); }}
      onKeyDown={e => {
        if ((e.target as HTMLElement).closest('.case-gallery')) return;
        if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
          dialog.current?.querySelector<HTMLButtonElement>(e.key === 'ArrowLeft' ?
            '[aria-label="Previous image"]' : '[aria-label="Next image"]')?.click();
        }
      }}>
      <div className="case-shell">
        <header>
          <small>Project notes &nbsp; / &nbsp; {String(index + 1).padStart(2, '0')} of {projects.length}</small>
          <button aria-label="Close modal" onClick={onClose}><FiX /></button>
        </header>
        <div className="case-spread">
          <Gallery key={project.id} project={project} />
          <article key={'notes-' + project.id} tabIndex={0}>
            <small>{project.category} · {project.status}</small>
            <h2 id="case-name">{project.name}</h2>
            {!!actions.length && <div className="case-links">{actions.map(item =>
              <a key={item.url} target="_blank" rel="noopener noreferrer" href={item.url}>{item.label} <FiArrowUpRight /></a>)}</div>}
            {renderFormattedDescription(project.fullDescription || project.description)}
            {!!project.highlights?.length && <>
              <h3>How I built it</h3>
              <ul>{project.highlights.map(text => <li key={text}>{text}</li>)}</ul>
            </>}
            <h3>Tools</h3>
            <p>{project.technologies.join(' · ')}</p>
          </article>
        </div>
        <div className="case-turn">
          <button aria-label="Previous project" onClick={() => onSelect(projects[(index + projects.length - 1) % projects.length])}><FiArrowLeft /> Previous</button>
          <button onClick={() => onSelect(next)}>Next <span>{next.name}</span> <FiArrowRight /></button>
        </div>
      </div>
    </dialog>
  );
}
