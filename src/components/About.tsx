import './About.css';

const teamMembers = [
    {
        name: 'Alex D.',
        role: 'Creative Director',
        image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400',
    },
    {
        name: 'Sarah M.',
        role: 'Lead Photographer',
        image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=400',
    },
    {
        name: 'David K.',
        role: 'Video Editor',
        image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=400',
    }
];

const About = () => {
    return (
        <section id="about" className="section about">
            <div className="container">
                <div className="about-content">
                    <div className="about-text">
                        <h2 className="section-title">Who <span className="text-accent">We Are</span></h2>
                        <p className="lead-text">
                            We are a collective of creatives, tech enthusiasts, and visionaries.
                            At Dirty4Media, we believe that every frame counts and every pixel matters.
                        </p>
                        <p>
                            Since 2020, we have been helping brands tell their stories through powerful visual experiences.
                            Our approach combines cinematic aesthetics with modern marketing strategies.
                            We are not just vendors; we are your partners in the digital world.
                        </p>
                    </div>

                    <div className="team-grid">
                        {teamMembers.map((member, index) => (
                            <div key={index} className="team-card">
                                <div className="team-image-wrapper">
                                    <img src={member.image} alt={member.name} loading="lazy" />
                                </div>
                                <h3 className="team-name">{member.name}</h3>
                                <p className="team-role">{member.role}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
