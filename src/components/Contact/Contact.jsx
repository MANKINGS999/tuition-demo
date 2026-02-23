import { useState } from 'react';
import useScrollReveal from '../../hooks/useScrollReveal';
import './Contact.css';

export default function Contact() {
    const { ref, isVisible } = useScrollReveal();
    const [formData, setFormData] = useState({ name: '', phone: '', email: '', course: '', message: '' });
    const [submitted, setSubmitted] = useState(false);

    const handleChange = (e) => setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));

    const handleSubmit = (e) => {
        e.preventDefault();
        // In prod, this would POST to a backend.
        setSubmitted(true);
        setTimeout(() => setSubmitted(false), 5000);
        setFormData({ name: '', phone: '', email: '', course: '', message: '' });
    };

    return (
        <section id="contact" className="section contact">
            <div className="contact__bg-glow" aria-hidden="true" />

            <div className="container">
                <div className="contact__layout">
                    <div ref={ref} className={`contact__left reveal ${isVisible ? 'visible' : ''}`}>
                        <span className="section-label">Get In Touch</span>
                        <h2 className="contact__title">
                            Your journey to
                            <br />
                            <span className="gradient-text">excellence</span> starts here.
                        </h2>
                        <p className="contact__sub">
                            Have questions? Want to know which batch is right for you? Fill out the form and we'll get back to you within 24 hours.
                        </p>

                        <div className="contact__info-list">
                            {[
                                { icon: '📍', label: 'Location', value: 'Sector 14, New Delhi — 110075' },
                                { icon: '📞', label: 'Phone', value: '+91 98xxx xxxxx' },
                                { icon: '✉️', label: 'Email', value: 'apextuition@edu.com' },
                                { icon: '🕐', label: 'Timings', value: 'Mon–Sat: 8AM – 8PM' },
                            ].map((item) => (
                                <div key={item.label} className="contact__info-item">
                                    <span className="contact__info-icon">{item.icon}</span>
                                    <div>
                                        <span className="contact__info-label">{item.label}</span>
                                        <span className="contact__info-value">{item.value}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className={`contact__form-wrap reveal reveal-delay-2 ${isVisible ? 'visible' : ''}`}>
                        {submitted ? (
                            <div className="contact__success">
                                <span className="contact__success-icon">✅</span>
                                <h3>Message Received!</h3>
                                <p>We'll reach out to you within 24 hours. Prepare to unlock your potential.</p>
                            </div>
                        ) : (
                            <form className="contact__form" onSubmit={handleSubmit}>
                                <div className="contact__form-row">
                                    <div className="contact__field">
                                        <label htmlFor="name">Full Name</label>
                                        <input id="name" type="text" name="name" value={formData.name} onChange={handleChange} placeholder="Your full name" required />
                                    </div>
                                    <div className="contact__field">
                                        <label htmlFor="phone">Phone</label>
                                        <input id="phone" type="tel" name="phone" value={formData.phone} onChange={handleChange} placeholder="+91 XXXXX XXXXX" required />
                                    </div>
                                </div>
                                <div className="contact__field">
                                    <label htmlFor="email">Email Address</label>
                                    <input id="email" type="email" name="email" value={formData.email} onChange={handleChange} placeholder="your@email.com" required />
                                </div>
                                <div className="contact__field">
                                    <label htmlFor="course">Interested Course</label>
                                    <select id="course" name="course" value={formData.course} onChange={handleChange} required>
                                        <option value="">Select a course…</option>
                                        <option value="jee-advanced">JEE Advanced (Full Syllabus)</option>
                                        <option value="jee-mains">JEE Mains (Targeted Prep)</option>
                                        <option value="class-11-12">Class 11 & 12 (Board + JEE)</option>
                                        <option value="physics-mastery">Physics Mastery</option>
                                    </select>
                                </div>
                                <div className="contact__field">
                                    <label htmlFor="message">Message (Optional)</label>
                                    <textarea id="message" name="message" value={formData.message} onChange={handleChange} rows="4" placeholder="Any questions or specific requirements?" />
                                </div>
                                <button type="submit" className="btn-primary contact__submit">
                                    Send Enquiry ↗
                                </button>
                            </form>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
}
