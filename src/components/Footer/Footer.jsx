import './Footer.css';

export default function Footer() {
    const scrollTo = (id) => {
        document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <footer className="footer">
            <div className="footer__top-border" />
            <div className="container footer__inner">
                <div className="footer__brand">
                    <div className="footer__logo">
                        <span className="footer__logo-icon">⬡</span>
                        <span>APEX <span className="gradient-text">Tuition</span></span>
                    </div>
                    <p className="footer__tagline">
                        Excellence is not an act — it's a habit. We are the habit.
                    </p>
                    <div className="footer__socials">
                        {['Instagram', 'YouTube', 'Telegram', 'WhatsApp'].map((s) => (
                            <a key={s} href="#" className="footer__social-btn">{s[0]}</a>
                        ))}
                    </div>
                </div>

                <div className="footer__links-group">
                    <h4 className="footer__group-title">Quick Links</h4>
                    <ul>
                        {[['Home', '#hero'], ['Courses', '#courses'], ['About', '#about'], ['Results', '#results'], ['Contact', '#contact']].map(([label, id]) => (
                            <li key={id}>
                                <button onClick={() => scrollTo(id)} className="footer__link">{label}</button>
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="footer__links-group">
                    <h4 className="footer__group-title">Courses</h4>
                    <ul>
                        {['JEE Advanced', 'JEE Mains', 'Class 11 & 12', 'Physics Mastery', 'Math Intensive'].map((c) => (
                            <li key={c}><a href="#courses" className="footer__link">{c}</a></li>
                        ))}
                    </ul>
                </div>

                <div className="footer__links-group">
                    <h4 className="footer__group-title">Contact</h4>
                    <ul>
                        <li><span className="footer__link">Sector 14, New Delhi</span></li>
                        <li><span className="footer__link">+91 98xxx xxxxx</span></li>
                        <li><span className="footer__link">apextuition@edu.com</span></li>
                        <li><span className="footer__link">Mon–Sat: 8AM – 8PM</span></li>
                    </ul>
                </div>
            </div>

            <div className="footer__bottom container">
                <p>© {new Date().getFullYear()} Apex Tuition. All rights reserved.</p>
                <p>Built with passion for education. 🚀</p>
            </div>
        </footer>
    );
}
