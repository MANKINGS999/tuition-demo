import useScrollReveal from '../../hooks/useScrollReveal';
import './Courses.css';

const courses = [
    {
        icon: '🎯',
        color: '#7c6bff',
        badge: 'Most Popular',
        title: 'JEE Mains & CET',
        sub: 'Entrance Prep',
        desc: 'Targeted preparation for JEE Mains and CET with focus on high-scoring topics, speed strategies, and smart cutoff clearing techniques.',
        features: ['Topic-wise Modules', 'Mock Tests', 'Speed & Accuracy', 'Rank Predictor'],
        students: '200+',
    },
    {
        icon: '📐',
        color: '#00e5c3',
        badge: 'High Demand',
        title: 'Class 11 & 12',
        sub: 'Boards + Entrance',
        desc: 'Build ironclad fundamentals that serve you in both board exams and entrance tests, covering Physics, Chemistry, and Mathematics.',
        features: ['Board Exam Focus', 'Concept Notes', 'Practice Sheets', 'Weekly Revision'],
        students: '180+',
    },
    {
        icon: '📚',
        color: '#f5c842',
        badge: 'Foundation',
        title: 'Class 8, 9 & 10',
        sub: 'Board Mastery',
        desc: 'Lay a rock-solid academic foundation from Class 8 through 10. Covering Science, Maths, and board essentials with clarity and confidence.',
        features: ['Board Exam Prep', 'Concept Clarity', 'Regular Tests', 'NTSE / Olympiad'],
        students: '150+',
    },
    {
        icon: '🌟',
        color: '#ff6b9d',
        badge: '1-on-1 Available',
        title: 'Any Grade, Any Goal',
        sub: 'Personalised Tuition',
        desc: 'Struggling with a specific subject or grade? Get customised one-on-one sessions tailored exactly to your syllabus, pace, and weak areas.',
        features: ['Personalised Plan', 'Flexible Timing', 'Any Subject', 'Progress Tracking'],
        students: '80+',
    },
];

export default function Courses() {
    const { ref, isVisible } = useScrollReveal();

    return (
        <section id="courses" className="section courses">
            <div className="courses__bg-glow" aria-hidden="true" />

            <div className="container">
                <div ref={ref} className={`courses__header reveal ${isVisible ? 'visible' : ''}`}>
                    <span className="section-label">What I Teach</span>
                    <h2 className="courses__title">
                        Find your <span className="gradient-text">perfect path</span>
                    </h2>
                    <p className="courses__subtitle">
                        From Class 8 all the way to competitive entrances — every student gets a plan that fits.
                    </p>
                </div>

                <div className="courses__grid">
                    {courses.map((c, i) => (
                        <CourseCard key={c.title} course={c} index={i} />
                    ))}
                </div>
            </div>
        </section>
    );
}

function CourseCard({ course, index }) {
    const { ref, isVisible } = useScrollReveal();

    return (
        <div
            ref={ref}
            className={`course-card reveal reveal-delay-${index + 1} ${isVisible ? 'visible' : ''}`}
            style={{ '--card-color': course.color }}
        >
            {course.badge && (
                <span className="course-card__badge">{course.badge}</span>
            )}
            <div className="course-card__icon-wrap">
                {course.icon}
            </div>
            <div className="course-card__header">
                <h3 className="course-card__title">{course.title}</h3>
                <span className="course-card__sub">{course.sub}</span>
            </div>
            <p className="course-card__desc">{course.desc}</p>
            <ul className="course-card__features">
                {course.features.map((f) => (
                    <li key={f} className="course-card__feature">
                        <span className="course-card__check">✓</span> {f}
                    </li>
                ))}
            </ul>
            <div className="course-card__footer">
                <span className="course-card__students">{course.students} Students</span>
                <button className="btn-primary course-card__btn">Enquire →</button>
            </div>
            <div className="course-card__glow" aria-hidden="true" />
        </div>
    );
}
