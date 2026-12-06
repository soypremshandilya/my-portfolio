import React from 'react';
import { FaDownload } from 'react-icons/fa';
import './About.css';

const About = () => {
    return (
        <section id="about" className="about-section">
            <div className="container">
                <h2 className="section-title">About Me</h2>
                <div className="about-content">
                    <div className="about-text">
                        <p className="lead">
                            I’m <strong>Prem Shandilya</strong>, a <strong>2026 MCA graduate</strong>, <strong>Software Engineer</strong>, and the founder of <strong>Teknacity Labs</strong> with a strong focus on <strong>Artificial Intelligence, Machine Learning, and Agentic AI</strong>. I’m deeply interested in designing intelligent systems that can learn from data, reason autonomously, and solve real-world problems.
                        </p>
                        <p>
                            From <strong>May 2026 to October 2026</strong>, I worked at <strong>ECO EV Green</strong> as an <strong>AI Intern</strong>, where I gained hands-on experience building <strong>machine learning models</strong>, deep learning architectures, and data-driven applications—applying feature engineering, model optimization, and performance evaluation to real-world challenges.
                        </p>
                        <p>
                            In <strong>October 2026</strong>, I launched my startup, <strong>Teknacity Labs</strong>, where I have been building and delivering <strong>AI Services and Tools</strong>, <strong>Full Stack Systems</strong>, and <strong>Machine Learning and Agentic AI services</strong>. Alongside AI/ML, my solid background in <strong>Python, Java</strong>, data structures, and full-stack development allows me to build complete end-to-end solutions—from data preprocessing and model training to deployment-ready interfaces.
                        </p>
                        <p>
                            This portfolio represents my journey across AI, machine learning, full-stack engineering, and entrepreneurship, showcasing projects that reflect my curiosity, problem-solving mindset, and commitment to continuous learning. My goal is to build intelligent systems that are reliable, scalable, and impactful.
                        </p>

                        <div className="skills-tags">
                            <span>JavaScript</span>
                            <span>React</span>
                            <span>Node.js</span>
                            <span>SQL</span>
                            <span>Java</span>
                            <span>Python</span>
                        </div>

                        <a href="/resume.pdf" download="My_Resume.pdf" className="btn download-btn">
                            <FaDownload style={{ marginRight: '8px' }} /> Download Resume
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
