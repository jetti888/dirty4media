import './Hero.css';
import heroBg from '../assets/hero-bg.jpg';

const Hero = () => {
    return (
        <section className="hero" style={{
            backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.7)), url(${heroBg})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
        }}>
            <div className="container hero-container">
                <h1 className="hero-title">
                    Bringing <span className="text-accent">Vision</span> <br />
                    To Reality.
                </h1>
                <p className="hero-subtitle">
                    Professional media production, web design and creative solutions for your brand. We create content that will engage.
                </p>
                <div className="hero-actions">
                    <a href="#contact" className="btn btn-primary">Work with us</a>
                    <a href="#portfolio" className="btn btn-outline">Our Work</a>
                </div>
            </div>

            {/* Abstract background elements could go here - removed in favor of image */}
        </section>
    );
};

export default Hero;
