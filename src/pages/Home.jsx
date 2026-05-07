import { useState } from 'react';

const homeData = {
  greeting: 'Hey there!',
  name: 'Ashrit Annapareddy',
  badge: 'Morrill Scholar',
  tagline: 'Proud Morrill Scholar and Computer Engineer',
  bio: 'A Computer Science & Engineering student at Ohio State — interning at Fortune 500 companies, building cool things, and always learning.',
  photo: 'public/PersonalPhoto.jpg',
  highlights: [
    { icon: '💼', title: '3 Internships', desc: 'Marathon Petroleum, Pfizer, and Fifth Third Bank' },
    { icon: '🏅', title: 'Morrill Scholar', desc: 'Merit based scholarship at Ohio State University' },
    { icon: '🎓', title: '3.9 GPA', desc: 'B.S. Computer Science & Engineering, Statistics' },
    { icon: '🏆', title: "Dean's List", desc: 'Academic excellence recognition — Spring 2025' },
    { icon: '🚀', title: 'Valedictorian', desc: 'Top of graduating class at Olentangy High School' },
    { icon: '💡', title: 'Hackathon Coordinator', desc: 'OHI/O — Ohio State\'s flagship hackathon' },
  ],
  contact: {
    heading: "Let's connect.",
    subtext: "I'm always open to new opportunities, collaborations, and conversations. Feel free to reach out!",
    email: 'ashrit.annapareddy@gmail.com',
    linkedin: 'https://www.linkedin.com/in/ashritreddy/',
    github: 'https://github.com/Araready',
  },
};

function scrollToSection(id) {
  document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
}

export default function Home() {
  return (
    <div className="home">
      <Hero />
      <Bio />
      <Highlights />
      <Contact />
    </div>
  );
}

function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="hero-photo-wrap">
        <div className="hero-circle">
          <img src={homeData.photo} alt={homeData.name} className="hero-photo" />
        </div>
        <span className="hero-badge">{homeData.badge}</span>
      </div>

      <div className="hero-text">
        <p className="hero-greeting">👋 {homeData.greeting}</p>
        <h1 className="hero-name">
          I'm <span className="hero-accent">{homeData.name.split(' ')[0]}</span><br />
          {homeData.name.split(' ').slice(1).join(' ')}.
        </h1>
        <p className="hero-desc">{homeData.bio}</p>
        <div className="hero-btns">
          <a href="/resume" className="btn-primary">View My Resume</a>
          <button onClick={() => scrollToSection('contact')} className="btn-secondary">
            Get In Touch
          </button>
        </div>
      </div>
    </section>
  );
}

function Bio() {
  return (
    <section className="bio-section" id="bio">
      <p className="section-tag">About Me</p>
      <h2 className="section-heading">A little bit about me.</h2>
      <p className="bio-text">
        I'm a Computer Science & Engineering and Statistics student at The Ohio State University,
        expected to graduate in May 2027. I'm passionate about building software that makes a
        real impact — from data pipelines at Fifth Third Bank to backend development at Marathon
        Petroleum and enterprise systems at Pfizer.
      </p>
      <p className="bio-text" style={{ marginTop: '16px' }}>
        Outside of work I coordinate hackathons at OHI/O, research cybersecurity programs at
        the Center for Design and Manufacturing Excellence, and find time for running and
        talking ball.
      </p>
    </section>
  );
}

function Highlights() {
  return (
    <section className="highlights-section" id="highlights">
      <p className="section-tag">Highlights</p>
      <h2 className="section-heading">What I've been up to.</h2>
      <div className="highlights-grid">
        {homeData.highlights.map((item, index) => (
          <div key={index} className="highlight-card">
            <span className="highlight-icon">{item.icon}</span>
            <p className="highlight-title">{item.title}</p>
            <p className="highlight-desc">{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="contact-section" id="contact">
      <p className="section-tag">Contact</p>
      <h2 className="section-heading">{homeData.contact.heading}</h2>
      <div className="contact-grid">

        <div className="contact-info">
          <p className="contact-subtext">{homeData.contact.subtext}</p>
          <div className="contact-links">
            <a href={`mailto:${homeData.contact.email}`} className="contact-link">
              <svg className="contact-icon" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
              </svg>
              {homeData.contact.email}
            </a>

            <a href={homeData.contact.linkedin} target="_blank" rel="noreferrer" className="contact-link">
              <svg className="contact-icon" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.59 0 4.25 2.36 4.25 5.43v6.31zM5.34 7.43a2.06 2.06 0 110-4.12 2.06 2.06 0 010 4.12zm1.78 13.02H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0z"/>
              </svg>
              LinkedIn
            </a>

            <a href={homeData.contact.github} target="_blank" rel="noreferrer" className="contact-link">
              <svg className="contact-icon" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.2 11.37.6.1.82-.26.82-.57v-2c-3.34.72-4.04-1.6-4.04-1.6-.54-1.37-1.33-1.74-1.33-1.74-1.08-.74.08-.72.08-.72 1.2.08 1.83 1.23 1.83 1.23 1.06 1.82 2.79 1.3 3.47.99.1-.77.41-1.3.75-1.6-2.66-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 013-.4c1.02.004 2.04.14 3 .4 2.29-1.55 3.3-1.23 3.3-1.23.66 1.66.24 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.62-5.48 5.92.43.37.82 1.1.82 2.22v3.29c0 .32.21.68.82.57C20.57 21.8 24 17.3 24 12c0-6.63-5.37-12-12-12z"/>
              </svg>
              GitHub
            </a>
          </div>
        </div>

        <form className="contact-form" onSubmit={e => e.preventDefault()}>
          <div className="form-group">
            <input type="text" placeholder="Your name" className="form-input" required />
          </div>
          <div className="form-group">
            <input type="email" placeholder="Your email" className="form-input" required />
          </div>
          <div className="form-group">
            <textarea placeholder="Your message" className="form-input form-textarea" rows="4" required />
          </div>
          <button type="submit" className="btn-primary form-submit">
            Send Message
          </button>
        </form>

      </div>
    </section>
  );
}