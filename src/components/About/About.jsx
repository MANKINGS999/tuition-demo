import useScrollReveal from '../../hooks/useScrollReveal';
import './About.css';

const pillars = [
    { num: '01', title: 'Conceptual Depth', desc: 'I build strong fundamentals, not shortcuts. True mastery means knowing the why behind every formula — not just applying it blindly.' },
    { num: '02', title: 'Personal Attention', desc: 'Small batches mean every student gets my direct focus. I know each student by name, by strength, and by exactly where they struggle.' },
    { num: '03', title: 'Strategic Test Prep', desc: 'My structured mock tests and detailed result analysis train you to perform confidently under real exam pressure.' },
    { num: '04', title: 'Mentor First, Teacher Second', desc: 'I build a genuine relationship with every student. Your success matters beyond the classroom — I am invested in your growth.' },
];

export default function About() {
    const { ref: labelRef, isVisible: labelVis } = useScrollReveal();
    const { ref: gridRef, isVisible: gridVis } = useScrollReveal();

    return (
        <section id="philosophy" className="section about">
            <div className="about__bg" aria-hidden="true">
                <div className="about__bg-line about__bg-line--1" />
                <div className="about__bg-line about__bg-line--2" />
                <div className="about__bg-line about__bg-line--3" />
            </div>

            <div className="container">
                <div className="about__layout">
                    <div ref={labelRef} className={`about__left reveal ${labelVis ? 'visible' : ''}`}>
                        <span className="section-label">My Teaching Philosophy</span>
                        <h2 className="about__title">
                            I don't just teach.
                            <br />
                            <span className="display-font" style={{ fontStyle: 'italic', color: 'var(--color-accent)' }}>
                                I transform.
                            </span>
                        </h2>
                        <p className="about__body">
                            Success isn't accidental — it's built, step by step. With over 12 years of teaching
                            students from Class 8 through competitive entrances, I've developed a method that
                            creates exceptional thinkers, not just exam passers.
                        </p>
                        <div className="about__quote">
                            <blockquote>
                                "The goal of education is not to fill a bucket, but to light a fire."
                            </blockquote>
                            <cite>— William Butler Yeats</cite>
                        </div>
                    </div>

                    <div ref={gridRef} className={`about__right reveal reveal-delay-2 ${gridVis ? 'visible' : ''}`}>
                        {pillars.map((p) => (
                            <div key={p.num} className="about__pillar">
                                <span className="about__pillar-num shimmer-text">{p.num}</span>
                                <div>
                                    <h4 className="about__pillar-title">{p.title}</h4>
                                    <p className="about__pillar-desc">{p.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
