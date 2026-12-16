import techSearchResults from '../assets/projects ss/techsearch/techsearch-results.webp';
import techSearchPreview from '../assets/projects ss/techsearch/techsearch-source-preview.webp';
import techSearchLab from '../assets/projects ss/techsearch/techsearch-retrieval-lab.webp';
import grainResults from '../assets/projects ss/grain-quality-analyzer/grain-quality-analyzer-results.webp';
import grainInspector from '../assets/projects ss/grain-quality-analyzer/grain-quality-analyzer-object-inspector.webp';
import grainUpload from '../assets/projects ss/grain-quality-analyzer/grain-quality-analyzer-upload.webp';
import crimeScopeOverview from '../assets/projects ss/crimescope/crimescope-overview.webp';
import crimeScopeComparison from '../assets/projects ss/crimescope/crimescope-regional-comparison.webp';
import crimeScopePca from '../assets/projects ss/crimescope/crimescope-pca.webp';
import crimeScopeClusters from '../assets/projects ss/crimescope/crimescope-clusters.webp';
import numerixOverview from '../assets/projects ss/numerix/numerix-showcase-overview.webp';
import numerixBisection from '../assets/projects ss/numerix/numerix-bisection-execution.webp';
import numerixShowcase from '../assets/projects ss/numerix/numerix-expression-showcase.webp';
import termsGuardResults from '../assets/projects ss/termsguard/termsguard-results.webp';
import termsGuardSource from '../assets/projects ss/termsguard/termsguard-source-review.webp';
import termsGuardInput from '../assets/projects ss/termsguard/termsguard-policy-input.webp';
import vehantLogo from '../assets/organizations/vehant.webp';

interface ProjectScreenshot {
    src: string;
    alt: string;
    fit?: 'contain';
}

export interface Project {
    id: string;
    name: string;
    category: string;
    description: string;
    fullDescription?: string;
    highlights?: string[];
    technologies: string[];
    image: string | ProjectScreenshot;
    images: (string | ProjectScreenshot)[];
    status: string;
    links: {
        github?: string;
        githubLinks?: { label: string; url: string }[];
        video?: string;
        demo?: string;
    };
}

const techSearchCover = {
    src: techSearchResults,
    alt: 'TechSearch results for CSS grid with ranked MDN and Stack Overflow links',
};

const grainCover = {
    src: grainInspector,
    alt: 'Annotated rice sample with colored masks for whole and broken grains and foreign objects, plus an isolated grain mask',
};

const crimeScopeCover = {
    src: crimeScopeOverview,
    alt: 'CrimeScope overview with reporting-year filters, recorded crime totals, and category charts',
};

const numerixCover = {
    src: numerixOverview,
    alt: 'NUMERIX showcase landing page with the title “Numerical work. Made explicit.” and an illustrated function',
};

const termsGuardCover = {
    src: termsGuardResults,
    alt: 'TermsGuard review of a sample policy with clause labels, filters, and document text',
};

export const newProjects: Project[] = [
    {
        id: 'techsearch',
        name: 'TechSearch',
        category: 'Information Retrieval',
        description: 'Search MDN and Stack Overflow, then compare how different retrieval methods rank the same query.',
        fullDescription: 'TechSearch is a local search engine for web development. It brings MDN documentation and Stack Overflow answers into one interface with source filters and previews. Its IR Lab lets users run the same query against two retrieval configurations and inspect where the results differ.',
        highlights: [
            'Ranks a fielded inverted index with BM25 and TF-IDF. Phrase queries use token positions to check word order.',
            'Scores passages with a local sentence encoder and combines semantic and BM25 results using reciprocal rank fusion.',
            'Lets users compare term-at-a-time and document-at-a-time traversal and inspect postings compression in the IR Lab.',
        ],
        technologies: ['Python', 'FastAPI', 'NumPy', 'Sentence Transformers', 'JavaScript'],
        image: techSearchCover,
        images: [
            techSearchCover,
            { src: techSearchPreview, alt: 'TechSearch result list with an MDN Promise.all excerpt open in the source preview' },
            { src: techSearchLab, alt: 'IR Lab comparing semantic and hybrid rankings for a JavaScript promises query' },
        ],
        status: 'completed',
        links: { github: 'https://github.com/kiran-8287/search-engine' },
    },
    {
        id: 'grain-quality-analyzer',
        name: 'Grain Quality Analyzer',
        category: 'Computer Vision',
        description: 'Analyze a rice sample photo to count grains and foreign objects, then inspect each detection.',
        fullDescription: 'Grain Quality Analyzer turns an uploaded or camera-captured photo into a count and an annotated view of the sample. Users can inspect individual masks and pixel measurements or export the results as an image and CSV. Whole and broken grain counts are photo-based estimates.',
        highlights: [
            'Uses classical computer vision to segment a green background, distinguish rice from foreign matter, and split touching grains.',
            'Processes a downscaled image and maps the detected masks back to source-image coordinates for inspection.',
            'Estimates a reference grain length from each sample and uses a 75% length threshold to classify whole and broken grains.',
        ],
        technologies: ['Python', 'OpenCV', 'scikit-image', 'FastAPI', 'React', 'TypeScript'],
        image: grainCover,
        images: [
            grainCover,
            { src: grainResults, alt: 'Rice sample analysis with grain and foreign-object counts and a table of pixel measurements' },
            { src: grainUpload, alt: 'Grain Quality Analyzer upload screen with a preview of the selected rice sample photo' },
        ],
        status: 'completed',
        links: {
            github: 'https://github.com/kiran-8287/grain-quality-analyzer',
            demo: 'https://grain-quality-analyzer.vercel.app/',
        },
    },
    {
        id: 'crimescope',
        name: 'CrimeScope',
        category: 'Data Analytics',
        description: 'Explore NCRB-reported crime counts by district, compare regions, and inspect statistical patterns.',
        fullDescription: 'CrimeScope makes India’s district-level NCRB tables easier to explore. Its dashboard covers reported counts from 2021 through 2024 and includes comparisons across reporting units, data-quality notes, and saved statistical analyses for the 2024 administrative-district cohort.',
        highlights: [
            'Transforms wide source tables into canonical observations with geography and category crosswalks and tracks missing values.',
            'Serves frozen data and analysis snapshots through an Express API with read-only SQLite access.',
            'Shows principal component analysis, K-means and Ward clusters, cross-sectional anomalies, and association rules.',
            'Keeps 2023 IPC and 2024 BNS out of the same trend and shows where cohort choices affect comparisons.',
        ],
        technologies: ['Python', 'scikit-learn', 'SQLite', 'Express', 'React', 'TypeScript'],
        image: crimeScopeCover,
        images: [
            crimeScopeCover,
            { src: crimeScopeComparison, alt: 'CrimeScope regional comparison with selected reporting units and horizontal count bars' },
            { src: crimeScopePca, alt: 'CrimeScope principal component analysis showing district scores and explained variance' },
            { src: crimeScopeClusters, alt: 'CrimeScope cluster profiles with membership sizes and clustering run details' },
        ],
        status: 'completed',
        links: { github: 'https://github.com/kiran-8287/crimescope' },
    },
    {
        id: 'numerix',
        name: 'NUMERIX',
        category: 'Numerical Computing',
        description: 'A C11 numerical library with automatic solver selection, convergence diagnostics, and runnable C examples.',
        fullDescription: 'NUMERIX is a team-built static C11 library and CLI for solving numerical problems and inspecting how the solvers converge. It covers root finding, linear algebra, differentiation, interpolation, integration, optimization, and ordinary differential equations. My documented contributions include the bisection, Newton–Raphson, and secant root-finding methods and maintaining the project repository.',
        highlights: [
            'Accepts C callbacks and compiled expressions for supported methods and analyzes boundaries of piecewise functions.',
            'Recommends solvers, can try alternative methods after a failure, and reports residuals, convergence, and unresolved intervals in multiple-root searches.',
            'Checks interpolation inputs for repeated sample points and reports numerical overflow in interpolation and dense matrix operations.',
            'Includes a standalone C demo pack and a browsable showcase with build commands, alongside benchmark reports for selected methods.',
        ],
        technologies: ['C11', 'CMake', 'CTest', 'Python'],
        image: numerixCover,
        images: [
            numerixCover,
            { src: numerixBisection, alt: 'NUMERIX showcase explaining the bisection loop with a step diagram and sample execution output' },
            { src: numerixShowcase, alt: 'NUMERIX showcase comparing expression strings and C callbacks, with the expression root-finding example selected' },
        ],
        status: 'release candidate',
        links: { github: 'https://github.com/kiran-8287/numerix' },
    },
    {
        id: 'termsguard',
        name: 'TermsGuard',
        category: 'Applied NLP',
        description: 'Screen terms of service and privacy policies for clauses worth a closer read.',
        fullDescription: 'TermsGuard accepts a policy document or pasted text and assigns Safe, Neutral, or Risky labels to the extracted clauses. Reviewers can filter the predictions and jump back to the wording in the document. The labels help prioritize reading and are intended for educational screening.',
        highlights: [
            'Extracts text from PDF, DOCX, and TXT files and segments it into clauses for review in context.',
            'Classifies word unigram and bigram TF-IDF features with a class-weighted linear support vector machine.',
            'Checks the hashes of frozen model artifacts at startup and documents the model’s results on held-out service groups.',
        ],
        technologies: ['Python', 'scikit-learn', 'FastAPI', 'React', 'Vite'],
        image: termsGuardCover,
        images: [
            termsGuardCover,
            { src: termsGuardSource, alt: 'TermsGuard showing a selected clause highlighted in the sample policy alongside its prediction' },
            { src: termsGuardInput, alt: 'TermsGuard analysis form with sample policy text entered in the Paste text tab' },
        ],
        status: 'completed',
        links: { github: 'https://github.com/kiran-8287/tos-risk-flagging' },
    },
    {
        id: 'vehant-xray',
        name: 'Synthetic X-Ray Scan Generation',
        category: 'Vehant Technologies Internship',
        description: 'Built a data pipeline and an internal tool for preparing X-ray data and generating synthetic scans.',
        fullDescription: 'During my software engineering internship at Vehant Technologies, I built and debugged an X-ray ingestion pipeline and developed an internal application for generating synthetic scans. The application connects bulk intake, a reusable scan library, and an editing interface to a batch processing pipeline.',
        highlights: [
            'Converted raw dual-energy scan data into 16-bit images and numerical arrays for downstream processing.',
            'Built a React and TypeScript workspace for bulk ingestion, library management, and interactive region editing.',
            'Used a worker pool with batched dispatch and bounded concurrency to process generation tasks.',
        ],
        technologies: ['Python', 'NumPy', 'OpenCV', 'Node.js', 'Express', 'React', 'TypeScript', 'Docker'],
        image: { src: vehantLogo, alt: 'Vehant Technologies', fit: 'contain' },
        images: [],
        status: 'completed',
        links: {},
    },
];
