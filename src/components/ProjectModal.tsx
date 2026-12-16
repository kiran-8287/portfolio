import { useState, useEffect } from 'react';
import { technologyLogos } from '../data/portfolio';
import type { Project } from '../data/projects';
import GooeyButton from './GooeyButton';

interface ProjectModalProps {
    project: Project;
    onClose: () => void;
}

const ProjectModal = ({ project, onClose }: ProjectModalProps) => {
    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const [isImageLoading, setIsImageLoading] = useState(true);

    useEffect(() => {
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        return () => { document.body.style.overflow = previousOverflow; };
    }, []);

    const image = project.images[currentImageIndex];
    const slide = typeof image === 'string' ? { src: image, alt: project.name } : image;

    const handleNextImage = () => {
        setIsImageLoading(true);
        setCurrentImageIndex((prev) => (prev === project.images.length - 1 ? 0 : prev + 1));
    };

    const handlePrevImage = () => {
        setIsImageLoading(true);
        setCurrentImageIndex((prev) => (prev === 0 ? project.images.length - 1 : prev - 1));
    };

    const getStatusColor = (status: string) => {
        switch (status.toLowerCase()) {
            case 'completed': return 'bg-green-500/10 text-green-500 border-green-500/20';
            case 'in-progress': return 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20';
            default: return 'bg-muted text-muted-foreground border-border';
        }
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 md:p-8" aria-modal="true" aria-label={project.name} role="dialog">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity"
                onClick={onClose}
            />

            {/* Modal Container */}
            <div className={`relative w-full h-[85vh] bg-background rounded-2xl shadow-2xl overflow-hidden flex flex-col md:flex-row animate-in fade-in zoom-in-95 duration-300 border border-border/40 ${slide ? 'max-w-[95vw]' : 'max-w-2xl'}`}>
                {/* Global Close Button */}
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 z-[60] p-2.5 rounded-full text-black bg-white/90 hover:bg-white border-2 border-gray-300 hover:border-gray-500 transition-all active:scale-90 shadow-md cursor-pointer"
                    aria-label="Close modal"
                >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" /></svg>
                </button>

                {/* LEFT SIDE: Image Gallery (Dark Background) */}
                {slide && <div className="w-full md:w-[65%] h-[32vh] md:h-full bg-black relative flex items-center justify-center p-4 shrink-0">
                    {/* Navigation Buttons */}
                    {project.images.length > 1 && (
                        <>
                            <button
                                onClick={(e) => { e.stopPropagation(); handlePrevImage(); }}
                                className="absolute left-4 z-10 p-2.5 rounded-full bg-white/90 hover:bg-white text-black hover:scale-105 transition-all shadow-lg active:scale-95 border border-white/20 cursor-pointer"
                                aria-label="Previous image"
                            >
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" /></svg>
                            </button>
                            <button
                                onClick={(e) => { e.stopPropagation(); handleNextImage(); }}
                                className="absolute right-4 z-10 p-2.5 rounded-full bg-white/90 hover:bg-white text-black hover:scale-105 transition-all shadow-lg active:scale-95 border border-white/20 cursor-pointer"
                                aria-label="Next image"
                            >
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" /></svg>
                            </button>
                        </>
                    )}

                    {/* Main Image */}
                    <div className="relative w-full h-full flex items-center justify-center">
                        {isImageLoading && (
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="w-10 h-10 border-4 border-white/20 border-t-white rounded-full animate-spin"></div>
                            </div>
                        )}
                        <img
                            key={currentImageIndex}
                            src={slide.src}
                            alt={slide.alt}
                            className={`max-w-full max-h-full object-contain transition-opacity duration-300 ${isImageLoading ? 'opacity-0' : 'opacity-100'}`}
                            onLoad={() => setIsImageLoading(false)}
                        />
                    </div>

                    {/* Image Counter */}
                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/50 backdrop-blur text-white text-xs px-3 py-1 rounded-full">
                        {currentImageIndex + 1} / {project.images.length}
                    </div>
                </div>}

                {/* RIGHT SIDE: Content (Scrollable) */}
                <div className={`w-full flex-1 min-h-0 md:h-full bg-white text-card-foreground flex flex-col dark:text-gray-900 relative ${slide ? 'md:w-[35%] border-t md:border-t-0 md:border-l border-border/60' : ''}`}>
                    <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-8">
                        <div>
                            <h2 className="text-3xl font-bold mb-3 pr-12">{project.name}</h2>
                            <span className="inline-block px-3 py-1 text-sm font-medium rounded-full bg-secondary text-secondary-foreground">
                                {project.category}
                            </span>
                        </div>

                        <div>
                            <h3 className="text-lg font-semibold mb-2">Description</h3>
                            <div className="prose prose-sm dark:prose-invert max-w-none text-muted-foreground leading-relaxed">
                                {project.fullDescription || project.description}
                            </div>
                        </div>

                        {/* Links Section */}
                        {(project.links.github || project.links.githubLinks || project.links.demo) && (
                            <div className="flex flex-wrap gap-3">
                                {project.links.github && !project.links.githubLinks && (
                                    <GooeyButton
                                        href={project.links.github}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-white border-2 border-gray-200 hover:border-gray-300 text-gray-800 font-medium transition-all shadow-sm hover:shadow-md"
                                    >
                                        <img
                                            src={technologyLogos['GitHub']}
                                            alt="GitHub"
                                            className="w-5 h-5"
                                        />
                                        GitHub
                                    </GooeyButton>
                                )}
                                {project.links.githubLinks?.map((link, idx) => (
                                    <GooeyButton
                                        key={idx}
                                        href={link.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-white border-2 border-gray-200 hover:border-gray-300 text-gray-800 font-medium transition-all shadow-sm hover:shadow-md"
                                    >
                                        <img
                                            src={technologyLogos['GitHub']}
                                            alt="GitHub"
                                            className="w-5 h-5"
                                        />
                                        {link.label}
                                    </GooeyButton>
                                ))}
                                {project.links.video && (
                                    <GooeyButton
                                        href={project.links.video}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-pink-600 hover:bg-pink-700 text-white font-medium transition-colors shadow-sm"
                                    >
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                                        Demo Video
                                    </GooeyButton>
                                )}
                                {project.links.demo && (
                                    <GooeyButton
                                        href={project.links.demo}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-primary text-primary-foreground hover:opacity-90 font-medium transition-all shadow-sm"
                                    >
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
                                        <span>Live Demo</span>
                                    </GooeyButton>
                                )}
                            </div>
                        )}

                        {project.highlights && (
                            <div>
                                <h3 className="text-lg font-semibold mb-2">Technical Highlights</h3>
                                <ul className="list-disc space-y-2 pl-5 text-muted-foreground leading-relaxed">
                                    {project.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
                                </ul>
                            </div>
                        )}

                        {/* Technologies */}
                        <div>
                            <h3 className="text-lg font-semibold mb-3">Technologies</h3>
                            <div className="flex flex-wrap gap-2">
                                {project.technologies.map(tech => (
                                    <span key={tech} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-secondary/50 border border-border text-secondary-foreground text-sm font-medium">
                                        {technologyLogos[tech] && (
                                            <img
                                                src={technologyLogos[tech]}
                                                alt={tech}
                                                className="w-4 h-4 object-contain"
                                            />
                                        )}
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        </div>

                        {/* Project Info Table */}
                        <div className="border-t pt-6 mt-auto">
                            <h3 className="text-lg font-semibold mb-4">Project Info</h3>
                            <div className="grid grid-cols-1 gap-y-4">
                                <div className="flex justify-between items-center group">
                                    <span className="text-muted-foreground font-medium">Category</span>
                                    <span className="font-semibold text-foreground">{project.category}</span>
                                </div>
                                {slide && <div className="flex justify-between items-center group">
                                    <span className="text-muted-foreground font-medium">Images</span>
                                    <span className="font-semibold text-foreground">{project.images.length}</span>
                                </div>}
                                <div className="flex justify-between items-center group">
                                    <span className="text-muted-foreground font-medium">Status</span>
                                    <span className={`px-3 py-1 rounded-full text-xs font-bold border ${getStatusColor(project.status)}`}>
                                        {project.status}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProjectModal;
