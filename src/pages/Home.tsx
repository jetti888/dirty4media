import Hero from '../components/Hero';
import Services from '../components/Services';
import About from '../components/About';
import Portfolio from '../components/Portfolio';
import Testimonials from '../components/Testimonials';
import Clients from '../components/Clients';
import Contact from '../components/Contact';

const Home = () => {
    return (
        <>
            <Hero />
            <Services />
            <About />
            <Portfolio />
            <Testimonials />
            <Clients />
            <Contact />
        </>
    );
};

export default Home;
