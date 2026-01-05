import './Clients.css';

const Clients = () => {
    return (
        <section id="clients" className="section clients">
            <div className="container">
                <p className="clients-label text-center">Trusted By</p>
                <div className="clients-logos">
                    {/* Placeholder logos - using text for now */}
                    <div className="client-logo">TECHCORP</div>
                    <div className="client-logo">VISUAL STUDIO</div>
                    <div className="client-logo">NEXT LEVEL</div>
                    <div className="client-logo">FUTURE BRANDS</div>
                    <div className="client-logo">ELITE MEDIA</div>
                </div>
            </div>
        </section>
    );
};

export default Clients;
