import { useEffect } from 'react';
import aiBg from '../assets/ai-bg.jpg';

const AI = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="section" style={{
            minHeight: '100vh',
            padding: '150px 0',
            backgroundImage: `linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url(${aiBg})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundAttachment: 'fixed',
            display: 'flex',
            alignItems: 'center'
        }}>
            <div className="container">
                <h1 className="hero-title text-center">Artificial <span className="text-accent">Intelligence</span></h1>
                <p className="text-center lead-text" style={{ maxWidth: '800px', margin: '0 auto' }}>
                    The power of AI is here. We use the power of AI to generate content, automate processes, and analyze data.
                    You can try creating your own website or app using AI.
                </p>

                <div className="text-center" style={{ marginTop: 'var(--spacing-12)' }}>
                    <button className="btn btn-primary" style={{ minWidth: '200px' }}>
                        make web app
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AI;
