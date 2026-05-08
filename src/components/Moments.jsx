import { useState } from 'react';
import useScrollReveal from '../hooks/useScrollReveal';

const moments = [

    {
        title: 'Started at Ohio State',
        description: 'First day as a Buckeye — biggest campus I had ever seen.',
        date: 'August 2024',
        year: '2024',
        category: 'Milestones',
        photo: '/images/moments/osu.jpg',  // put photo in public/images/moments/
        emoji: '🎓',                        // shows if no photo
    },
    {
        title: "Dean's List",
        description: "Made the Dean's List after a tough semester balancing internship and school.",
        date: 'Spring 2025',
        year: '2025',
        category: 'Achievements',
        photo: null,                        // null = use emoji instead
        emoji: '🏆',
    },
    {
        title: 'First time in Philadelphia',
        description: 'Moved to Collegeville, PA for my Pfizer internship — explored the city on weekends.',
        date: 'Summer 2025',
        year: '2025',
        category: 'Travel',
        photo: null,
        emoji: '✈️',
    },
    {
        title: 'Cincinnati with the team',
        description: 'Weekend trip with the Fifth Third Bank intern cohort.',
        date: 'July 2024',
        year: '2024',
        category: 'Friends & Family',
        photo: null,
        emoji: '👥',
    },
    // keep adding more...
];


const categories = ['All', ...new Set(moments.map(m => m.category))];


const years = [...new Set(moments.map(m => m.year))].sort((a, b) => b - a);

// ── MAIN COMPONENT ────────────────────────────────────────
export default function Moments() {

    const [activeFilter, setActiveFilter] = useState('All');
    const headerRef = useScrollReveal();
    const filterRef = useScrollReveal();

    // derived from moments — recalculated whenever activeFilter changes
    // .filter() keeps only items where the condition is true
    const filteredMoments = activeFilter === 'All'
        ? moments
        : moments.filter(m => m.category === activeFilter);

    return (
        <section className="moments">

            <div ref={headerRef} className="moments-header reveal">
                <span className="moments-tag">My Story</span>
                <h1 className="moments-title">Moments that shaped me.</h1>
            </div>

            {/* FILTER BUTTONS */}
            <div ref={filterRef} className="filters reveal reveal-delay-1">
                {categories.map((category, index) => (
                    <button
                        key={index}
                        className={`filter-btn ${activeFilter === category ? 'active' : ''}`}
                        onClick={() => setActiveFilter(category)}
                    >
                        {category}
                    </button>
                ))}
            </div>

            {/* TIMELINE — grouped by year */}
            <div className="timeline">
                {years.map((year, index) => {


                    const momentsForYear = filteredMoments.filter(m => m.year === year);

                    if (momentsForYear.length === 0) return null;

                    return (
                        <div key={index} className="year-group">
                            <p className="year-label">{year}</p>
                            {momentsForYear.map((moment, i) => (
                                <MomentCard key={i} moment={moment} />
                            ))}
                        </div>
                    );
                })}
            </div>

        </section>
    );
}

function YearGroup({ year, moments }) {
    const ref = useScrollReveal();
    return (
        <div ref={ref} className="year-group reveal">
            <p className="year-label">{year}</p>
            {moments.map((moment, i) => (
                <MomentCard key={i} moment={moment} index={i} />
            ))}
        </div>
    );
}

function MomentCard({ moment, index }) {
    const ref = useScrollReveal();
    const delay = index > 0 ? `reveal-delay-${Math.min(index, 5)}` : '';

    return (
        <div ref={ref} className={`moment-card reveal ${delay}`}>
            {moment.photo
                ? <img src={moment.photo} alt={moment.title} className="moment-photo" />
                : <div className="moment-photo moment-emoji">{moment.emoji}</div>
            }
            <div className="moment-info">
                <p className="moment-category">{moment.category}</p>
                <p className="moment-title">{moment.title}</p>
                <p className="moment-desc">{moment.description}</p>
                <p className="moment-date">{moment.date}</p>
            </div>
        </div>
    );
}