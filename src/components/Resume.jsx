import { useState, useEffect } from 'react';
import useScrollReveal from '../hooks/useScrollReveal';

const LOGO_DEV_PUBLIC_KEY = 'pk_VpmxrAoMSMWm1Z3sQvi3zg';

const education = [
    {
        university: "The Ohio State University",
        degree: "B.S. in Computer Science & Engineering, Statistics",
        gpa: "3.9 GPA",
        start: 'August 2024',
        expected: "Expected May 2027",
        location: "Columbus, OH",
        logo: `https://img.logo.dev/osu.edu?token=${LOGO_DEV_PUBLIC_KEY}`,
        coursework: [
            'Database Management',
            'Software 1 & 2',
            'Computer Networking',
            "Fundamentals of Higher Math",
            'Statistical Modeling for Discovery'
        ]
    }
];

const workExperience = [
    {
        title: 'Business Systems Analyst / Backend Developer Intern',
        company: 'Marathon Petroleum',
        logo: `https://img.logo.dev/marathonpetroleum.com?token=${LOGO_DEV_PUBLIC_KEY}`,
        startDate: 'August 2025',
        endDate: 'December 2025',
        location: 'Findlay, OH',
        description: [
            'Managed translation of business needs into technical specifications, leveraging Azure DevOps to track 6 enhancements',
            'Developed new features in C# on ION\'s RightAngle platform, leading to $87,000 in cost savings',
            'Created a Copilot Agent to streamline onboarding processes for new software engineers and business analysts'
        ]
    },
    {
        title: 'SAP Enterprise Resource Planning Intern',
        company: 'Pfizer',
        logo: `https://img.logo.dev/pfizer.com?token=${LOGO_DEV_PUBLIC_KEY}`,
        startDate: 'June 2025',
        endDate: 'August 2025',
        location: 'Collegeville, PA',
        description: [
            'Conducted research and gap analysis on LeanIX, examining 10+ functional areas for improvement opportunities',
            'Assisted in developing a blood supply tracking app for external partners, reducing supply discrepancies by 20%',
            'Collaborated with cross-functional teams on cloud migration strategy, analyzing 50+ system applications to accelerate enterprise modernization'
        ]
    },
    {
        title: 'Commercial Data Engineer Intern',
        company: 'Fifth Third Bank',
        logo: `https://img.logo.dev/53.com?token=${LOGO_DEV_PUBLIC_KEY}`,
        startDate: 'May 2024',
        endDate: 'August 2024',
        location: 'Cincinnati, OH',
        description: [
            'Configured Snowflake databases and developed schemas for 25+ high-volume tables, increasing data accessibility',
            'Spearheaded the design and implementation of data pipelines supporting commercial banking analytics',
            'Streamlined data quality assurance procedures, ensuring 99% compliance'
        ]
    }
];

const leadership = [
    {
        title: 'Hackathon Coordinator',
        organization: 'OHI/O',
        logo: `https://img.logo.dev/osu.edu?token=${LOGO_DEV_PUBLIC_KEY}`,
        startDate: 'January 2025',
        endDate: 'Present',
        location: 'Columbus, OH',
        description: [
            'Updated OHI/O website with 10+ events and news posts, ensuring accurate communication to 500+ monthly viewers',
            'Managed LinkedIn presence, boosting engagement by 20% through targeted updates and professional content',
            'Supported logistics and outreach for flagship events, contributing to 1,000+ participant engagement annually'
        ]
    },
    {
        title: 'Research Assistant',
        organization: 'Center for Design and Manufacturing Excellence',
        logo: `https://img.logo.dev/osu.edu?token=${LOGO_DEV_PUBLIC_KEY}`,
        startDate: 'February 2025',
        endDate: 'June 2025',
        location: 'Columbus, OH',
        description: [
            'Advanced cybersecurity training programs for 200+ businesses, implementing strategies that strengthened digital resilience',
            'Spearheaded outreach to businesses and associations, driving a 30% increase in program adoption',
            'Designed and implemented cyber labs on network protection, providing 100+ participants with hands-on experience'
        ]
    },
    {
        title: 'Vice President',
        organization: 'Olentangy Diversity Club',
        logo: `https://img.logo.dev/olentangy.k12.oh.us?token=${LOGO_DEV_PUBLIC_KEY}`,
        startDate: 'October 2022',
        endDate: 'May 2024',
        location: 'Lewis Center, OH',
        description: [
            'Facilitated DEI workshops fostering discussions to cultivate an inclusive community environment',
            'Organized large-scale events drawing 250+ attendees and strengthening campus engagement',
            'Executed social media strategy that increased online presence by 300+ followers and improved visibility'
        ]
    }
];

const awards = [
    'The Morrill Diversity Scholarship',
    'IBM Thomas J. Watson Memorial Scholarship',
    'Ohio Governor\'s Scholarship',
    'Dean\'s List (2025)',
    'Valedictorian'
];

const languages = ['Java', 'Python', 'SQL', 'C++', 'C', 'C#', 'ABAP', 'PowerShell', 'MATLAB', 'HTML', 'CSS'];
const frameworks = ['ASP.NET', 'React', 'Node.js'];
const skills = ['Snowflake', 'Switchboard', 'Microsoft Suite', 'Power BI', 'Tableau', 'SAP ALM', 'Azure DevOps', 'Agile', 'Copilot Studio'];

export default function Resume() {
    const headerRef = useScrollReveal();
    const eduRef = useScrollReveal();
    const workRef = useScrollReveal();
    const leadRef = useScrollReveal();
    const awardRef = useScrollReveal();
    const skillRef = useScrollReveal();

    return (
        <section className="resume">

        <div ref={headerRef} className="resume-header reveal">
            <span className="resume-tag">My Background</span>
            <h1 className="resume-title">Experience & Education</h1>
        </div>

        <div ref={eduRef} className="resume-section navy navy-top reveal reveal-delay-1">
            <h2 className="section-title">Education</h2>
            {education.map((edu, index) => (
            <EducationCard key={index} edu={edu} />
            ))}
        </div>

        <div ref={workRef} className="resume-section cream reveal reveal-delay-2">
            <h2 className="section-title">Work Experience</h2>
            {workExperience.map((job, index) => (
            <WorkExperienceCard key={index} job={job} />
            ))}
        </div>

        <div ref={leadRef} className="resume-section orange reveal reveal-delay-2">
            <h2 className="section-title">Leadership & Involvement</h2>
            {leadership.map((role, index) => (
            <LeadershipCard key={index} role={role} />
            ))}
        </div>

        <div ref={awardRef} className="resume-section cream reveal reveal-delay-3">
            <h2 className="section-title">Awards</h2>
            {awards.map((award, index) => (
            <AwardItem key={index} award={award} />
            ))}
        </div>

        <div ref={skillRef} className="resume-section navy reveal reveal-delay-4">
            <h2 className="section-title">Skills</h2>
            <SkillGroup label="Languages"  items={languages} />
            <SkillGroup label="Frameworks" items={frameworks} />
            <SkillGroup label="Tools"      items={skills} />
        </div>

    </section>    
  );
}

function WorkExperienceCard({ job }) {
  return (
    <div className="experience-card">
      <div className="exp-card-header">
        <div className="exp-card-left">
          <div className="exp-header">
            <span className="exp-title">{job.title}</span>
            <span className="exp-date">{job.startDate} – {job.endDate}</span>
          </div>
          <p className="exp-company">{job.company} · {job.location}</p>
        </div>
        {job.logo && (
          <img
            src={job.logo}
            alt={job.company}
            className="company-logo"
            onError={e => e.target.style.display = 'none'}
          />
        )}
      </div>
      <ul className="exp-bullets">
        {job.description.map((bullet, index) => (
          <li key={index}>{bullet}</li>
        ))}
      </ul>
    </div>
  );
}

function LeadershipCard({ role }) {
  return (
    <div className="experience-card">
      <div className="exp-card-header">
        <div className="exp-card-left">
          <div className="exp-header">
            <span className="exp-title">{role.title}</span>
            <span className="exp-date">{role.startDate} – {role.endDate}</span>
          </div>
          <p className="exp-company">{role.organization} · {role.location}</p>
        </div>
        {role.logo && (
          <img
            src={role.logo}
            alt={role.organization}
            className="company-logo"
            onError={e => e.target.style.display = 'none'}
          />
        )}
      </div>
      <ul className="exp-bullets">
        {role.description.map((bullet, index) => (
          <li key={index}>{bullet}</li>
        ))}
      </ul>
    </div>
  );
}

function EducationCard({ edu }) {
  return (
    <div className="edu-card">
      <div>
        <p className="edu-school">{edu.university}</p>
        <p className="edu-degree">{edu.degree}</p>
        <p className="edu-date">{edu.start} – {edu.expected}</p>
        <p className="edu-location">{edu.location}</p>
        <div className="coursework">
          {edu.coursework.map((course, index) => (
            <span key={index} className="skill-pill">{course}</span>
          ))}
        </div>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '12px' }}>
        {edu.logo && (
          <img
            src={edu.logo}
            alt={edu.university}
            className="company-logo"
            onError={e => e.target.style.display = 'none'}
          />
        )}
        {edu.gpa && (
          <div>
            <p className="edu-gpa">{edu.gpa.replace(' GPA', '')}</p>
            <p className="edu-gpa-label">GPA</p>
          </div>
        )}
      </div>
    </div>
  );
}

function AwardItem({ award }) {
  return (
    <div className="award-item">
      <span className="award-icon">🏅</span>
      <p className="award-name">{award}</p>
    </div>
  );
}

function SkillGroup({ label, items }) {
  return (
    <div className="skill-group">
      <p className="skill-category">{label}</p>
      {items.map((skill, index) => (
        <span key={index} className="skill-pill">{skill}</span>
      ))}
    </div>
  );
}