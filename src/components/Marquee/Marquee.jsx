import './Marquee.css';

const MARQUEE_ITEMS = [
    '⬡ JEE Mains', '⬡ Class 11 & 12', '⬡ CET Entrance', '⬡ Class 10 Boards',
    '⬡ 98% Pass Rate', '⬡ 500+ Students', '⬡ Maths & Science', '⬡ Board Excellence',
    '⬡ Small Batches', '⬡ Live Classes', '⬡ Doubt Clearing', '⬡ Test Series',
];

export default function Marquee() {
    const items = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS]; // duplicate for seamless loop

    return (
        <div className="marquee-wrap" aria-hidden="true">
            <div className="marquee-track">
                {items.map((item, i) => (
                    <span key={i} className="marquee-item">{item}</span>
                ))}
            </div>
        </div>
    );
}
