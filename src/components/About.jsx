import { useState, useEffect } from 'react';

const personalInfo = {
    name: 'Ashrit Annapareddy',
    tagline: 'Morrill Scholar and Computer Engineer',
    bio: 'Ashrit Annapareddy is an Honors Computer Science Engineering and Statistics student at The Ohio State University with internship experience at Marathon, Pfizer, and Fifth Third Bank, where he built backend systems, developed data pipelines, and delivered enterprise-scale software solutions. Ashrit specializes in turning complex business needs into practical technology, working across tools like C\#, Python, SQL, Azure DevOps, and Snowflake. He is a driven presence on campus, including helping coordinate Ohio State\'s OHI\/O Hackathons. In his free time, Ashrit enjoys exploring national parks, and finding any excuse to make a Costco run.',
    homecity: 'Lewis Center',
    state: 'Ohio',
    country: 'United States',
    zipcode: '43035',
    interests: 'Coding, Running, and Talking ball',
    phone: '614-772-0994',
    links: {
        linkedin: 'https://www.linkedin.com/in/ashritreddy/',
        personalemail: 'ashrit.annapareddy@gmail.com',
        schoolemail: 'annapareddy.4@buckeyemail.osu.edu',
    },
};

export default function About() {

    const [copied, setCopied] = useState(null);

    useEffect(() => {
        if(copied === null) return;

        const timer = setTimeout(() => setCopied(null), 2000)
        return () => clearTimeout(timer)
    }, [copied]);

    async function handleEmailClick(email) {
        try{
            await navigator.clipboard.writeText(email);
            setCopied(email);
        } catch (error) {
            window.location.href = `mailto:${email}`;
        }
    }

    return (
        <section className="about">
            <div className = "about-left">
                <span className = "tag">Hello! Welcome to a little bit about me</span>

                <h1 className = "name">
                    I'm <span className = "accent">{personalInfo.name}</span>,<br />
                    {personalInfo.tagline}
                </h1>
                <p className ="bio">{personalInfo.bio}</p>
                <div className = "links">
                    <a href={personalInfo.links.linkedin} target="_blank" rel="noreferrer" className="link-pill">
                        LinkedIn
                    </a>
                    <button onClick={() => handleEmailClick(personalInfo.links.personalemail)} className = "link-pill">
                        {copied == personalInfo.links.personalemail ? '✓ Copied!' : 'Personal Email'}
                    </button>
                    <button onClick={() => handleEmailClick(personalInfo.links.schoolemail)} className = "link-pill">
                        {copied == personalInfo.links.schoolemail ? '✓ Copied!' : 'Work Email'}
                    </button>
                </div>
            </div>

            <div className = "about-right">

                <img src="/PersonalPhoto.jpg" alt = "Ashrit Annapareddy"/>
                <div className = "facts">
                    <Fact label="Location" value={`${personalInfo.homecity}, ${personalInfo.state}`} />
                    <Fact label="Interests" value={personalInfo.interests}/>
                    <Fact label="Phone" value={personalInfo.phone}/>
                </div>
            </div>
        </section>
    );
}

function Fact({ label, value, showDot }) {
    return ( 
        <div className="fact">
            <p className="fact-label">{label}</p>
            <p className = "fact-value">
                {showDot && <span className="status-dot"/>}
                {value}
            </p>
        </div>
    );
}