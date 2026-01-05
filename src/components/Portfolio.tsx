import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Portfolio.css';
import urbanLifeVideo from '../assets/urban-life.mp4';

// Placeholder project data
const projects = [
    {
        id: 1,
        title: 'Neon City',
        category: 'Photography',
        image: 'https://images.unsplash.com/photo-1555685812-4b943f3db990?auto=format&fit=crop&q=80&w=800',
        description: 'A futuristic vision of the urban landscape captured in neon lights. The project focuses on the atmosphere of nightlife.'
    },
    {
        id: 2,
        title: 'Future Tech',
        category: 'Web Design',
        image: 'https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?auto=format&fit=crop&q=80&w=800',
        description: 'User interface design study for a tech startup. Emphasis on cleanliness and futurism.'
    },
    {
        id: 3,
        title: 'Urban Life',
        category: 'Video',
        image: 'https://images.unsplash.com/photo-1449824913929-2b3a3e357926?auto=format&fit=crop&q=80&w=800',
        description: 'Documentary series about life in the big city. Raw footage, authentic stories.',
        video: urbanLifeVideo
    },
    {
        id: 4,
        title: 'Abstract Art',
        category: 'Branding',
        image: 'https://images.unsplash.com/photo-1549490349-8643362247b5?auto=format&fit=crop&q=80&w=800',
        description: 'Experimental branding for an art gallery. Playing with shapes and colors.'
    },
    {
        id: 5,
        title: 'Cyber Punk',
        category: 'Development',
        image: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&q=80&w=800',
        description: 'Development of an interactive web application with a cyberpunk theme. WebGL and 3D elements.'
    },
    {
        id: 6,
        title: 'Minimalist',
        category: 'Design',
        image: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&q=80&w=800',
        description: 'Minimalist design for a lifestyle magazine. Less is more.'
    },
];

interface Project {
    id: number;
    title: string;
    category: string;
    image: string;
    description: string;
    video?: string;
}

const Portfolio = () => {
    const [selectedProject, setSelectedProject] = useState<Project | null>(null);

    const openModal = (project: Project) => {
        setSelectedProject(project);
        document.body.style.overflow = 'hidden'; // Prevent scrolling when modal is open
    };

    const closeModal = () => {
        setSelectedProject(null);
        document.body.style.overflow = 'auto'; // Restore scrolling
    };

    // Close on Escape key
    useEffect(() => {
        const handleEsc = (e: KeyboardEvent) => {
            if (e.key === 'Escape') closeModal();
        };
        window.addEventListener('keydown', handleEsc);
        return () => window.removeEventListener('keydown', handleEsc);
    }, []);

    return (
        <>
            <section id="portfolio" className="section portfolio">
                <div className="container">
                    <h2 className="section-title text-center">Selected <span className="text-accent">Work</span></h2>

                    <div className="portfolio-grid">
                        {projects.map((project) => (
                            <div key={project.id} className="portfolio-item" onClick={() => openModal(project)}>
                                {project.video ? (
                                    <video
                                        src={project.video}
                                        className="portfolio-image" // reuse image class for styling
                                        muted
                                        preload="metadata"
                                        onMouseOver={(e) => e.currentTarget.play()}
                                        onMouseOut={(e) => {
                                            e.currentTarget.pause();
                                            e.currentTarget.currentTime = 0;
                                        }}
                                    />
                                ) : (
                                    <img src={project.image} alt={project.title} loading="lazy" />
                                )}
                                <div className="portfolio-overlay">
                                    <div className="portfolio-content">
                                        <h3>{project.title}</h3>
                                        <span>{project.category}</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="text-center" style={{ marginTop: 'var(--spacing-12)' }}>
                        <button className="btn btn-outline">View All</button>
                    </div>
                </div>
            </section>

            {/* Project Modal */}
            {selectedProject && (
                <div className="modal-overlay" onClick={closeModal}>
                    <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                        <button className="modal-close" onClick={closeModal}>&times;</button>
                        {selectedProject.video ? (
                            <video
                                src={selectedProject.video}
                                controls
                                autoPlay
                                className="modal-image" // reusing the image class for sizing
                                style={{ backgroundColor: 'black' }}
                            />
                        ) : (
                            <img src={selectedProject.image} alt={selectedProject.title} className="modal-image" />
                        )}
                        <div className="modal-details">
                            <h2>{selectedProject.title}</h2>
                            <span className="modal-category">{selectedProject.category}</span>
                            <p>{selectedProject.description}</p>
                            <Link to="/project" className="btn btn-primary">View Full Project</Link>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default Portfolio;
