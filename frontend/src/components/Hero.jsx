import React from 'react';

const Hero = () => {
    return (
        <header className="hero">
            <div className="hero-content">
                <div className="image-wrapper">
                    <img src="/me.jpg" alt="Md Wasim Raja" className="profile-img" />
                </div>
                <h1>Md Wasim Raja</h1>
                <div className="title">Senior SDET Automation Engineer</div>
                <p className="summary">
                    Senior SDET Automation Engineer with over 5 years of experience in automation and manual testing
                    across Banking, CRM, and E-commerce domains.
                    Proficient in building robust Hybrid and BDD frameworks using both Java and JavaScript.
                    Demonstrated expertise in API testing (Rest Assured/Postman), Security Testing (OWASP ZAP), and
                    Performance Testing (JMeter).
                    Proven track record of reducing regression cycles by 40% through scalable CI/CD pipelines and
                    delivering secure, high-quality software solutions in Agile environments.
                </p>
                <div className="contact-bar">
                    <a href="mailto:wasim1995raja@gmail.com"><i className="fas fa-envelope"></i> wasim1995raja@gmail.com</a>
                    <a href="https://www.linkedin.com/in/md-wasim-raja-sdet" target="_blank" rel="noreferrer"><i className="fab fa-linkedin"></i> LinkedIn</a>
                    <a href="tel:+918074192180"><i className="fas fa-phone"></i> +91 - 8074192180</a>
                    <span className="location"><i className="fas fa-map-marker-alt"></i> Bangalore, India</span>
                </div>
            </div>
        </header>
    );
};

export default Hero;
