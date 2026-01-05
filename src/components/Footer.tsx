
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container footer-container">
                <div className="footer-brand">
                    <a href="#" className="footer-logo">
                        DIRTY<span className="text-accent">4</span>MEDIA
                    </a>
                    <p className="footer-desc">
                        Premium digital experiences.
                    </p>
                </div>

                <div className="footer-links">
                    <div className="footer-col">
                        <h4>Menu</h4>
                        <a href="#services">Services</a>
                        <a href="#portfolio">Portfolio</a>
                        <a href="#about">About</a>
                        <a href="#contact">Contact</a>
                    </div>
                    <div className="footer-col">
                        <h4>Follow Us</h4>
                        <a href="#">Instagram</a>
                        <a href="#">LinkedIn</a>
                        <a href="#">Twitter</a>
                    </div>
                    <div className="footer-col">
                        <h4>Legal</h4>
                        <a href="#">Privacy Policy</a>
                        <a href="#">Terms of Service</a>
                    </div>
                </div>
            </div>

            <div className="container footer-bottom">
                <p>&copy; {new Date().getFullYear()} Dirty4Media. All rights reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;
