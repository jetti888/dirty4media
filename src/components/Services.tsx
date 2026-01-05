import './Services.css';

const servicesList = [
    {
        title: 'Media Production',
        description: 'Complete video and photo production for your campaign. From concept to post-production.',
        icon: '🎥'
    },
    {
        title: 'Brand Identity',
        description: 'We create visual identities that people remember. Logo, colors, typography.',
        icon: '✨'
    },
    {
        title: 'Web Development',
        description: 'Modern, fast, and responsive websites built on the latest technologies.',
        icon: '💻'
    },
    {
        title: 'Digital Marketing',
        description: 'Strategy that sells. Social media management and PPC campaigns.',
        icon: '📈'
    }
];

const Services = () => {
    return (
        <section id="services" className="section services">
            <div className="container">
                <h2 className="section-title text-center">Our <span className="text-accent">Services</span></h2>
                <div className="services-grid">
                    {servicesList.map((service, index) => (
                        <div
                            key={index}
                            className="service-card"
                            onClick={() => window.location.href = '#contact'}
                            role="button"
                            tabIndex={0}
                        >
                            <div className="service-icon">{service.icon}</div>
                            <h3 className="service-title">{service.title}</h3>
                            <p className="service-desc">{service.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
