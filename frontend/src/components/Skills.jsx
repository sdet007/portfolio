import React from 'react';

const Skills = () => {
    return (
        <section id="skills" className="fade-in">
            <h2><i className="fas fa-layer-group"></i> Technical Skills</h2>
            <div className="skills-grid">
                <div className="skill-category">
                    <h3>Automation & Languages</h3>
                    <div className="tags">
                        <span><i className="fab fa-java"></i> Java</span>
                        <span><i className="fab fa-js"></i> JavaScript</span>
                        <span><i className="fas fa-robot"></i> Selenium WebDriver</span>
                        <span><i className="fas fa-leaf"></i> Cucumber (BDD)</span>
                        <span><i className="fas fa-cogs"></i> TDD Hybrid Framework</span>
                    </div>
                </div>

                <div className="skill-category">
                    <h3>API & Performance</h3>
                    <div className="tags">
                        <span><i className="fas fa-exchange-alt"></i> Rest Assured</span>
                        <span><i className="fas fa-rocket"></i> Postman</span>
                        <span><i class="fas fa-tachometer-alt"></i> JMeter & OATS</span>
                    </div>
                </div>

                <div className="skill-category">
                    <h3>Tools & Security</h3>
                    <div className="tags">
                        <span><i className="fas fa-shield-alt"></i> OWASP ZAP & Burp Suite</span>
                        <span><i className="fab fa-jenkins"></i> Jenkins</span>
                        <span><i className="fab fa-docker"></i> Docker</span>
                        <span><i className="fab fa-git-alt"></i> GitHub</span>
                        <span><i className="fab fa-jira"></i> Jira & Confluence</span>
                        <span><i className="fas fa-database"></i> Oracle SQL Developer</span>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Skills;
