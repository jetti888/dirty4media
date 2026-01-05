import { useState } from 'react';
import type { FormEvent, ChangeEvent } from 'react';
import './Contact.css';
import whatsappIcon from '../assets/whatsapp.jpeg';

interface FormData {
    name: string;
    email: string;
    service: string;
    message: string;
}

interface FormErrors {
    name?: string;
    email?: string;
    service?: string;
    message?: string;
}

const Contact = () => {
    const [formData, setFormData] = useState<FormData>({
        name: '',
        email: '',
        service: '',
        message: ''
    });

    const [errors, setErrors] = useState<FormErrors>({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitSuccess, setSubmitSuccess] = useState(false);
    const [submitError, setSubmitError] = useState('');

    const validate = (): boolean => {
        const newErrors: FormErrors = {};
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!formData.name.trim()) {
            newErrors.name = 'Name is required';
        }

        if (!formData.email.trim()) {
            newErrors.email = 'Email is required';
        } else if (!emailRegex.test(formData.email)) {
            newErrors.email = 'Please enter a valid email address';
        }

        if (!formData.service) {
            newErrors.service = 'Please select a service';
        }

        if (!formData.message.trim()) {
            newErrors.message = 'Message is required';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
        // Clear error when user starts typing
        if (errors[name as keyof FormErrors]) {
            setErrors(prev => ({
                ...prev,
                [name]: undefined
            }));
        }
    };

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setSubmitError('');

        if (validate()) {
            setIsSubmitting(true);

            try {
                const response = await fetch("https://formsubmit.co/ajax/service@dirty4media.online", {
                    method: "POST",
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json'
                    },
                    body: JSON.stringify({
                        name: formData.name,
                        email: formData.email,
                        service: formData.service,
                        message: formData.message,
                        _subject: `New Inquiry: ${formData.service} - ${formData.name}`,
                        _template: 'table' // Optional: makes the email look nicer
                    })
                });

                const data = await response.json();

                if (response.ok) {
                    setSubmitSuccess(true);
                    setFormData({ name: '', email: '', service: '', message: '' });

                    // Auto-reset form after 2 seconds
                    setTimeout(() => {
                        setSubmitSuccess(false);
                    }, 2000);
                } else {
                    setSubmitError(data.message || 'Something went wrong. Please try again later.');
                }
            } catch (error) {
                console.error('Submission error:', error);
                setSubmitError('Failed to send message. Please check your connection and try again.');
            } finally {
                setIsSubmitting(false);
            }
        }
    };

    return (
        <section id="contact" className="section contact">
            <div className="container contact-container">
                <div className="contact-info">
                    <h2 className="section-title">Let's Create <br />Something <span className="text-accent">Together</span>.</h2>
                    <p className="contact-text">
                        Have a project in mind? reach out to us. <br />
                        We'd love to discuss the possibilities and propose a tailored solution.
                    </p>

                    <div className="contact-details">
                        <div className="detail-item">
                            <span>Email</span>
                            <a href="mailto:service@dirty4media.online">service@dirty4media.online</a>
                        </div>
                        <div className="detail-item">
                            <span>WhatsApp</span>
                            <a href="https://wa.me/420736711011" target="_blank" rel="noopener noreferrer" className="whatsapp-link">
                                <img src={whatsappIcon} alt="WhatsApp" className="contact-icon" />
                            </a>
                        </div>
                        <div className="detail-item">
                            <span>Address</span>
                            <p>Vodickova 12, Prague 1, CZ</p>
                        </div>
                    </div>
                </div>

                <div className="contact-form-wrapper">
                    {submitSuccess ? (
                        <div className="success-message">
                            <h3>Your message has been sent</h3>
                        </div>
                    ) : (
                        <form className="contact-form" onSubmit={handleSubmit} noValidate>
                            <div className="form-group">
                                <label htmlFor="name">Name</label>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    placeholder="Your Name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    className={errors.name ? 'error' : ''}
                                    disabled={isSubmitting}
                                />
                                {errors.name && <span className="error-text">{errors.name}</span>}
                            </div>
                            <div className="form-group">
                                <label htmlFor="email">Email</label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    placeholder="you@example.com"
                                    value={formData.email}
                                    onChange={handleChange}
                                    className={errors.email ? 'error' : ''}
                                    disabled={isSubmitting}
                                />
                                {errors.email && <span className="error-text">{errors.email}</span>}
                            </div>
                            <div className="form-group">
                                <label htmlFor="service">What service are you interested in?</label>
                                <select
                                    id="service"
                                    name="service"
                                    value={formData.service}
                                    onChange={handleChange}
                                    className={errors.service ? 'error' : ''}
                                    disabled={isSubmitting}
                                >
                                    <option value="">Select an option</option>
                                    <option value="Media Production">Media Production</option>
                                    <option value="Web Development">Web Development</option>
                                    <option value="Marketing">Marketing</option>
                                    <option value="Other">Other</option>
                                </select>
                                {errors.service && <span className="error-text">{errors.service}</span>}
                            </div>
                            <div className="form-group">
                                <label htmlFor="message">Message</label>
                                <textarea
                                    id="message"
                                    name="message"
                                    rows={5}
                                    placeholder="Describe your project..."
                                    value={formData.message}
                                    onChange={handleChange}
                                    className={errors.message ? 'error' : ''}
                                    disabled={isSubmitting}
                                ></textarea>
                                {errors.message && <span className="error-text">{errors.message}</span>}
                            </div>

                            {submitError && <div className="submit-error">{submitError}</div>}

                            <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
                                {isSubmitting ? 'Sending...' : 'Send Inquiry'}
                            </button>
                        </form>
                    )}
                </div>
            </div>
            <a href="#" className="up-button" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>UP</a>
        </section>
    );
};

export default Contact;
