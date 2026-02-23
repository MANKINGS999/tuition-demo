import { useState, useEffect, useRef } from 'react';
import useScrollReveal from '../../hooks/useScrollReveal';
import './Results.css';

const testimonials = [
    {
        name: 'Arjun Sharma',
        rank: 'JEE Mains — 97 Percentile',
        text: 'The Maths and Physics classes completely changed my approach to problem solving. Sir explains every concept with real-world intuition. I never just memorised a formula — I understood where it came from.',
        avatar: 'AS',
        color: '#7c6bff',
    },
    {
        name: 'Priya Mehta',
        rank: 'Class 12 Boards — 96%',
        text: 'Joining in Class 11 was the best decision I made. The batch is small so sir tracks every student personally. I went from struggling in Maths to scoring 98 in boards. The attention to detail here is unmatched.',
        avatar: 'PM',
        color: '#00e5c3',
    },
    {
        name: 'Rohan Verma',
        rank: 'CET — Top 500 Rank',
        text: 'The personalised study plan made all the difference. Rather than a generic approach, sir identified exactly my weak areas and we worked on those systematically. CET preparation was structured and stress-free.',
        avatar: 'RV',
        color: '#f5c842',
    },
    {
        name: 'Sneha Patel',
        rank: 'Class 10 Boards — 94%',
        text: 'I was really weak in Science before joining. The way concepts are broken down here — starting from absolute basics and building up — gave me genuine clarity. My confidence in exams has completely transformed.',
        avatar: 'SP',
        color: '#ff6b9d',
    },
];

const stats = [
    { value: 500, suffix: '+', label: 'Students Mentored', color: '#7c6bff' },
    { value: 98, suffix: '%', label: 'Pass Rate', color: '#00e5c3' },
    { value: 95, suffix: '%', label: 'Score Above 85%', color: '#f5c842' },
    { value: 12, suffix: '+', label: 'Years Teaching', color: '#ff6b9d' },
];

function useCounter(target, isVisible) {
    const [count, setCount] = useState(0);
    useEffect(() => {
        if (!isVisible) return;
        let start = 0;
        const duration = 2000;
        const step = Math.ceil(target / (duration / 16));
        const timer = setInterval(() => {
            start += step;
            if (start >= target) { setCount(target); clearInterval(timer); }
            else setCount(start);
        }, 16);
        return () => clearInterval(timer);
    }, [isVisible, target]);
    return count;
}

function StatItem({ stat, isVisible }) {
    const count = useCounter(stat.value, isVisible);
    return (
        <div className="results__stat" style={{ '--stat-color': stat.color }}>
            <span className="results__stat-num">
                {count}{stat.suffix}
            </span>
            <span className="results__stat-label">{stat.label}</span>
            <div className="results__stat-bar" />
        </div>
    );
}

export default function Results() {
    const statsRef = useRef(null);
    const [statsVisible, setStatsVisible] = useState(false);
    const [activeIndex, setActiveIndex] = useState(0);
    const { ref: titleRef, isVisible: titleVis } = useScrollReveal();

    useEffect(() => {
        const el = statsRef.current;
        if (!el) return;
        const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setStatsVisible(true); obs.disconnect(); } }, { threshold: 0.3 });
        obs.observe(el);
        return () => obs.disconnect();
    }, []);

    useEffect(() => {
        const timer = setInterval(() => { setActiveIndex((i) => (i + 1) % testimonials.length); }, 4000);
        return () => clearInterval(timer);
    }, []);

    return (
        <section id="results" className="section results">
            <div className="results__bg-glow" aria-hidden="true" />

            <div className="container">
                <div ref={titleRef} className={`results__header reveal ${titleVis ? 'visible' : ''}`}>
                    <span className="section-label">Proven Track Record</span>
                    <h2 className="results__title">
                        Numbers that <span className="gradient-text-gold">speak for</span> themselves
                    </h2>
                </div>

                {/* Animated Stats */}
                <div ref={statsRef} className="results__stats-grid">
                    {stats.map((s) => (
                        <StatItem key={s.label} stat={s} isVisible={statsVisible} />
                    ))}
                </div>

                {/* Testimonials Carousel */}
                <div className={`results__testimonials-header reveal ${titleVis ? 'visible' : ''}`}>
                    <h3 className="results__testi-title">What my students say</h3>
                </div>

                <div className="results__carousel">
                    <div className="results__carousel-inner" style={{ transform: `translateX(-${activeIndex * 100}%)` }}>
                        {testimonials.map((t) => (
                            <div key={t.name} className="results__testi-card">
                                <div className="results__testi-stars">{'★★★★★'}</div>
                                <div className="results__testi-avatar" style={{ '--av-color': t.color }}>
                                    {t.avatar}
                                </div>
                                <p className="results__testi-text">&ldquo;{t.text}&rdquo;</p>
                                <div className="results__testi-info">
                                    <strong>{t.name}</strong>
                                    <span style={{ color: t.color }}>{t.rank}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="results__dots">
                    {testimonials.map((_, i) => (
                        <button
                            key={i}
                            className={`results__dot ${i === activeIndex ? 'results__dot--active' : ''}`}
                            onClick={() => setActiveIndex(i)}
                            aria-label={`Testimonial ${i + 1}`}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
