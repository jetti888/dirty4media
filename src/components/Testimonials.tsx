import './Testimonials.css';

const testimonials = [
    {
        text: "Working with Dirty4Media exceeded our expectations. Professional approach and results that brought us real numbers.",
        author: "John Doe",
        position: "CEO, TechStart"
    },
    {
        text: "The creativity of this team is incredible. They managed to capture the essence of our brand perfectly and translate it into video.",
        author: "Elena Smith",
        position: "Marketing Manager, FashionBrand"
    },
    {
        text: "Speed, quality, communication. Everything top-notch. The website they created for us is simply cutting-edge.",
        author: "Peter Kovac",
        position: "Founder, CoffeeMakers"
    }
];

const Testimonials = () => {
    return (
        <section className="section testimonials">
            <div className="container">
                <h2 className="section-title text-center">What They <span className="text-accent">Say</span></h2>

                <div className="testimonials-grid">
                    {testimonials.map((item, index) => (
                        <div key={index} className="testimonial-card">
                            <div className="quote-icon">❝</div>
                            <p className="testimonial-text">{item.text}</p>
                            <div className="testimonial-author">
                                <div className="author-name">{item.author}</div>
                                <div className="author-pos">{item.position}</div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
