import { useEffect, useRef, useState } from 'react';
import './Hero.css';

const TYPING_STRINGS = [
    'Class 11 & 12',
    'JEE Mains',
    'CET Entrance',
    'Class 10 Boards',
    'Engineering maths',
];

export default function Hero() {
    const canvasRef = useRef(null);
    const [typedText, setTypedText] = useState('');
    const [stringIndex, setStringIndex] = useState(0);
    const [charIndex, setCharIndex] = useState(0);
    const [isDeleting, setIsDeleting] = useState(false);

    // Premium particle animation
    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        let animationId;
        let particles = [];
        let mouse = { x: null, y: null };

        const resize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };
        resize();
        window.addEventListener('resize', resize);
        window.addEventListener('mousemove', (e) => { mouse.x = e.clientX; mouse.y = e.clientY; });

        class Particle {
            constructor() { this.reset(); }
            reset() {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
                this.size = Math.random() * 1.5 + 0.3;
                this.speedX = (Math.random() - 0.5) * 0.3;
                this.speedY = (Math.random() - 0.5) * 0.3;
                this.baseOpacity = Math.random() * 0.5 + 0.1;
                this.opacity = this.baseOpacity;
                this.color = Math.random() > 0.6 ? '124, 107, 255' : Math.random() > 0.5 ? '0, 229, 195' : '245, 200, 66';
            }
            update() {
                this.x += this.speedX;
                this.y += this.speedY;
                // Mouse repel effect
                if (mouse.x) {
                    const dx = this.x - mouse.x;
                    const dy = this.y - mouse.y;
                    const dist = Math.sqrt(dx * dx + dy * dy);
                    if (dist < 100) {
                        this.x += (dx / dist) * 0.5;
                        this.y += (dy / dist) * 0.5;
                        this.opacity = Math.min(1, this.baseOpacity * 2);
                    } else {
                        this.opacity = this.baseOpacity;
                    }
                }
                if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) this.reset();
            }
            draw() {
                ctx.globalAlpha = this.opacity;
                ctx.fillStyle = `rgba(${this.color}, 1)`;
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fill();
            }
        }

        const connectParticles = () => {
            for (let i = 0; i < particles.length; i++) {
                for (let j = i + 1; j < particles.length; j++) {
                    const dx = particles[i].x - particles[j].x;
                    const dy = particles[i].y - particles[j].y;
                    const dist = Math.sqrt(dx * dx + dy * dy);
                    if (dist < 90) {
                        ctx.globalAlpha = (1 - dist / 90) * 0.1;
                        ctx.strokeStyle = 'rgba(124, 107, 255, 1)';
                        ctx.lineWidth = 0.5;
                        ctx.beginPath();
                        ctx.moveTo(particles[i].x, particles[i].y);
                        ctx.lineTo(particles[j].x, particles[j].y);
                        ctx.stroke();
                    }
                }
            }
        };

        for (let i = 0; i < 120; i++) particles.push(new Particle());

        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            particles.forEach((p) => { p.update(); p.draw(); });
            connectParticles();
            ctx.globalAlpha = 1;
            animationId = requestAnimationFrame(animate);
        };
        animate();

        return () => {
            cancelAnimationFrame(animationId);
            window.removeEventListener('resize', resize);
        };
    }, []);

    // Typing effect
    useEffect(() => {
        const current = TYPING_STRINGS[stringIndex];
        let delay;
        if (!isDeleting && charIndex === current.length) {
            delay = 2000;
        } else if (isDeleting && charIndex === 0) {
            delay = 400;
        } else {
            delay = isDeleting ? 50 : 90;
        }

        const timeout = setTimeout(() => {
            if (!isDeleting && charIndex < current.length) {
                setTypedText(current.substring(0, charIndex + 1));
                setCharIndex((c) => c + 1);
            } else if (isDeleting && charIndex > 0) {
                setTypedText(current.substring(0, charIndex - 1));
                setCharIndex((c) => c - 1);
            } else if (!isDeleting && charIndex === current.length) {
                setIsDeleting(true);
            } else if (isDeleting && charIndex === 0) {
                setIsDeleting(false);
                setStringIndex((s) => (s + 1) % TYPING_STRINGS.length);
            }
        }, delay);

        return () => clearTimeout(timeout);
    }, [charIndex, isDeleting, stringIndex]);

    const scrollTo = (id) => document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });

    return (
        <section id="hero" className="hero">
            <div className="hero__grid-bg" aria-hidden="true" />
            <canvas ref={canvasRef} className="hero__canvas" />

            <div className="hero__glow hero__glow--purple" aria-hidden="true" />
            <div className="hero__glow hero__glow--teal" aria-hidden="true" />
            <div className="hero__glow hero__glow--rose" aria-hidden="true" />
            <div className="hero__glow hero__glow--gold" aria-hidden="true" />

            {/* Glowing concentric rings */}
            <div className="hero__ring hero__ring--1" aria-hidden="true" />
            <div className="hero__ring hero__ring--2" aria-hidden="true" />
            <div className="hero__ring hero__ring--3" aria-hidden="true" />

            <div className="hero__floats" aria-hidden="true">
                {['∑', 'π', '∫', 'Δ', '∞', 'λ', 'θ', '√', 'φ', '∂'].map((sym, i) => (
                    <span key={i} className="hero__float-sym" style={{ '--i': i }}>{sym}</span>
                ))}
            </div>

            <div className="hero__content">
                <div className="hero__eyebrow">
                    <span className="section-label">Expert Coaching for Every Student</span>
                </div>

                <h1 className="hero__heading">
                    <span className="hero__heading-accent">Excel</span> in Boards,
                    <br />
                    Ace Mains &amp;
                    <br />
                    <span className="hero__heading-gradient">
                        <span className="hero__typing">{typedText}</span>
                        <span className="hero__cursor" />
                    </span>
                </h1>

                <p className="hero__sub">
                    Expert-led coaching with proven strategies, conceptual depth,<br />
                    and the mentorship to get you from <em>aspiration</em> to <strong>achievement</strong>.
                </p>

                <div className="hero__actions">
                    <button className="btn-primary" onClick={() => scrollTo('#contact')}>
                        Start Your Journey ↗
                    </button>
                    <button className="btn-secondary" onClick={() => scrollTo('#courses')}>
                        Explore Courses
                    </button>
                </div>

                <div className="hero__stats">
                    {[
                        { number: '500+', label: 'Students Placed', color: 'var(--color-primary-light)' },
                        { number: '98%', label: 'Success Rate', color: 'var(--color-accent)' },
                        { number: '120+', label: 'IIT Selections', color: 'var(--color-gold)' },
                        { number: '12+', label: 'Years Excellence', color: 'var(--color-rose)' },
                    ].map((s, i) => (
                        <div key={i} className="hero__stat-item">
                            <span className="hero__stat-num" style={{ color: s.color }}>{s.number}</span>
                            <span className="hero__stat-label">{s.label}</span>
                        </div>
                    ))}
                </div>
            </div>

            <div className="hero__scroll-hint">
                <div className="hero__scroll-mouse">
                    <div className="hero__scroll-wheel" />
                </div>
                <span>Scroll down</span>
            </div>
        </section>
    );
}
