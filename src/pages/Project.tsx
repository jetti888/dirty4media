import { useEffect } from 'react';
import '../components/Project.css';

const Project = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="project-page">
            <div className="container project-content">
                <h1 className="project-title">Our <span className="text-accent">Projects</span></h1>
                <p className="project-description">
                    Explore our latest work and creative solutions.
                    <br />Coming soon.
                </p>
                <a href="/#contact" className="btn btn-primary">Start a Project</a>
            </div>
        </div>
    );
};

export default Project;
