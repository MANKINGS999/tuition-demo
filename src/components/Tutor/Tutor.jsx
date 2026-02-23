import useScrollReveal from '../../hooks/useScrollReveal';
import './Tutor.css';

const achievements = [
    { icon: '🎓', label: 'M.Sc. Physics', sub: 'University of Delhi, Gold Medal' },
    { icon: '🏆', label: 'B.Ed. Certified', sub: 'State-ranked educator' },
    { icon: '📖', label: '12+ Years Teaching', sub: 'Class 8 through JEE Mains' },
    { icon: '👨‍🎓', label: '500+ Students', sub: 'Across all grades & boards' },
];

const subjects = ['Physics', 'Mathematics', 'Chemistry', 'Science (8–10)', 'CET Prep', 'Board Exams'];

export default function Tutor() {
    const { ref: leftRef, isVisible: leftVis } = useScrollReveal();
    const { ref: rightRef, isVisible: rightVis } = useScrollReveal();

    return (
        <section id="about" className="section tutor">
            <div className="tutor__bg-glow tutor__bg-glow--left" aria-hidden="true" />
            <div className="tutor__bg-glow tutor__bg-glow--right" aria-hidden="true" />

            <div className="container">
                <div className="tutor__layout">

                    {/* Left — Photo & Quick Stats */}
                    <div ref={leftRef} className={`tutor__left reveal ${leftVis ? 'visible' : ''}`}>
                        <div className="tutor__photo-wrap">
                            {/* Premium SVG avatar — replace src with real photo */}
                            <div className="tutor__photo-frame">
                                <svg className="tutor__avatar-svg" viewBox="0 0 300 360" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <defs>
                                        <linearGradient id="bg-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                                            <stop offset="0%" stopColor="#1a1040" />
                                            <stop offset="100%" stopColor="#0d0820" />
                                        </linearGradient>
                                        <linearGradient id="skin-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                                            <stop offset="0%" stopColor="#d4956a" />
                                            <stop offset="100%" stopColor="#c07848" />
                                        </linearGradient>
                                        <linearGradient id="shirt-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                                            <stop offset="0%" stopColor="#1e1560" />
                                            <stop offset="100%" stopColor="#0f0c35" />
                                        </linearGradient>
                                    </defs>
                                    <rect width="300" height="360" fill="url(#bg-grad)" />
                                    {/* Subtle grid */}
                                    <line x1="0" y1="60" x2="300" y2="60" stroke="rgba(124,107,255,0.08)" strokeWidth="1" />
                                    <line x1="0" y1="120" x2="300" y2="120" stroke="rgba(124,107,255,0.08)" strokeWidth="1" />
                                    <line x1="0" y1="180" x2="300" y2="180" stroke="rgba(124,107,255,0.08)" strokeWidth="1" />
                                    <line x1="0" y1="240" x2="300" y2="240" stroke="rgba(124,107,255,0.08)" strokeWidth="1" />
                                    <line x1="60" y1="0" x2="60" y2="360" stroke="rgba(124,107,255,0.08)" strokeWidth="1" />
                                    <line x1="120" y1="0" x2="120" y2="360" stroke="rgba(124,107,255,0.08)" strokeWidth="1" />
                                    <line x1="180" y1="0" x2="180" y2="360" stroke="rgba(124,107,255,0.08)" strokeWidth="1" />
                                    <line x1="240" y1="0" x2="240" y2="360" stroke="rgba(124,107,255,0.08)" strokeWidth="1" />
                                    {/* Glow */}
                                    <ellipse cx="150" cy="120" rx="80" ry="80" fill="rgba(124,107,255,0.08)" />
                                    {/* Shirt/body */}
                                    <path d="M60 360 Q60 280 90 260 Q110 250 150 250 Q190 250 210 260 Q240 280 240 360Z" fill="url(#shirt-grad)" />
                                    {/* Collar */}
                                    <path d="M130 250 L150 290 L170 250" fill="rgba(255,255,255,0.07)" />
                                    {/* Neck */}
                                    <rect x="135" y="205" width="30" height="50" rx="14" fill="url(#skin-grad)" />
                                    {/* Head */}
                                    <ellipse cx="150" cy="165" rx="58" ry="65" fill="url(#skin-grad)" />
                                    {/* Hair */}
                                    <ellipse cx="150" cy="108" rx="58" ry="30" fill="#1a0f02" />
                                    <path d="M92 135 Q88 105 94 90 Q110 70 150 68 Q190 70 206 90 Q212 105 208 135" fill="#1a0f02" />
                                    {/* Eyes */}
                                    <ellipse cx="127" cy="162" rx="9" ry="7" fill="white" />
                                    <ellipse cx="173" cy="162" rx="9" ry="7" fill="white" />
                                    <circle cx="129" cy="163" r="5" fill="#1a0a00" />
                                    <circle cx="175" cy="163" r="5" fill="#1a0a00" />
                                    <circle cx="131" cy="161" r="1.5" fill="white" />
                                    <circle cx="177" cy="161" r="1.5" fill="white" />
                                    {/* Eyebrows */}
                                    <path d="M117 151 Q127 146 137 151" stroke="#3a2010" strokeWidth="2.5" strokeLinecap="round" fill="none" />
                                    <path d="M163 151 Q173 146 183 151" stroke="#3a2010" strokeWidth="2.5" strokeLinecap="round" fill="none" />
                                    {/* Nose */}
                                    <path d="M147 170 Q143 182 147 186 Q152 188 156 186 Q160 182 153 170" stroke="#c07848" strokeWidth="1.5" fill="none" strokeLinecap="round" />
                                    {/* Smile */}
                                    <path d="M133 196 Q150 208 167 196" stroke="#b06838" strokeWidth="2" fill="none" strokeLinecap="round" />
                                    {/* Glasses */}
                                    <rect x="114" y="155" width="30" height="18" rx="5" stroke="rgba(124,107,255,0.7)" strokeWidth="2" fill="rgba(124,107,255,0.05)" />
                                    <rect x="156" y="155" width="30" height="18" rx="5" stroke="rgba(124,107,255,0.7)" strokeWidth="2" fill="rgba(124,107,255,0.05)" />
                                    <line x1="144" y1="164" x2="156" y2="164" stroke="rgba(124,107,255,0.7)" strokeWidth="2" />
                                    <line x1="92" y1="164" x2="114" y2="164" stroke="rgba(124,107,255,0.5)" strokeWidth="1.5" />
                                    <line x1="186" y1="164" x2="208" y2="164" stroke="rgba(124,107,255,0.5)" strokeWidth="1.5" />
                                </svg>
                                <div className="tutor__photo-ring" />
                                <div className="tutor__photo-glow" />
                            </div>

                            {/* Floating badge */}
                            <div className="tutor__experience-badge">
                                <span className="tutor__exp-num gradient-text">12+</span>
                                <span className="tutor__exp-label">Years<br />Teaching</span>
                            </div>
                        </div>

                        <div className="tutor__quick-tags">
                            {subjects.map((s) => (
                                <span key={s} className="tutor__tag">{s}</span>
                            ))}
                        </div>
                    </div>

                    {/* Right — Bio & Achievements */}
                    <div ref={rightRef} className={`tutor__right reveal reveal-delay-2 ${rightVis ? 'visible' : ''}`}>
                        <span className="section-label">Meet Your Tutor</span>

                        <h2 className="tutor__name">
                            Rashmi <span className="gradient-text">Gurav</span>
                        </h2>
                        <p className="tutor__title-role">Mathematics & Science Educator</p>

                        <p className="tutor__bio">
                            With over a decade of dedicated teaching, I have helped 500+ students — from Class 8
                            all the way through JEE Mains and CET — discover that every subject becomes easy
                            once you understand it deeply, not just memorise it.
                        </p>
                        <p className="tutor__bio">
                            My approach is simple: <em>small batches, personal attention, and honest feedback</em>.
                            Every student I teach gets a plan built around their strengths and gaps, not a generic
                            textbook schedule. Whether you're aiming for 90%+ in boards or a top rank in CET,
                            I'll get you there.
                        </p>

                        <div className="tutor__achievements">
                            {achievements.map((a) => (
                                <div key={a.label} className="tutor__achieve-item">
                                    <span className="tutor__achieve-icon">{a.icon}</span>
                                    <div>
                                        <strong className="tutor__achieve-label">{a.label}</strong>
                                        <span className="tutor__achieve-sub">{a.sub}</span>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="tutor__cta-row">
                            <button
                                className="btn-primary"
                                onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
                            >
                                Book a Free Demo Class ↗
                            </button>
                            <a href="tel:+919800000000" className="btn-secondary">Call Now</a>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
