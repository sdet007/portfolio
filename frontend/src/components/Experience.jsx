import React from 'react';

const Experience = () => {
    return (
        <section id="experience" className="fade-in">
            <h2><i className="fas fa-briefcase"></i> Professional Experience</h2>

            {/* JOB 1 */}
            <div className="experience-card">
                <div className="card-header">
                    <div>
                        <h3>Senior SDET Automation Engineer</h3>
                        <div className="company">TRIGENT SOFTWARE PVT LTD | Bangalore, India</div>
                    </div>
                    <div className="date-badge">May 2024 - Present</div>
                </div>
                <div className="card-body">
                    <p className="project-name"><strong>Project:</strong> Oracle Financial Services Lending and Leasing / Oracle Banking Retail Lending Services</p>
                    <ul>
                        <li><i className="fas fa-angle-right"></i> Spearheaded automation, manual, performance, and security testing for complex banking platforms.</li>
                        <li><i className="fas fa-angle-right"></i> Developed and maintained scalable test automation suites using JavaScript, Selenium, and Cucumber (BDD), improving test coverage for critical functional flows by 30%.</li>
                        <li><i className="fas fa-angle-right"></i> Automated Credit Bureau integrations for Equifax (EFX), Experian (EXP), and TransUnion (TUC), reducing regression testing time by approx. 40% (from 5 days to 3 days).</li>
                        <li><i className="fas fa-angle-right"></i> Executed comprehensive API testing using Postman and Newman, integrated into the build pipeline to catch backend defects early.</li>
                        <li><i className="fas fa-angle-right"></i> Conducted security assessments leveraging OWASP ZAP to identify vulnerabilities and performance testing using JMeter/OATS.</li>
                        <li><i className="fas fa-angle-right"></i> Integrated test scripts into CI/CD pipelines using Jenkins and Docker for distributed execution.</li>
                        <li><i className="fas fa-angle-right"></i> Managed defect lifecycles in JIRA and maintained detailed test artifacts in Confluence.</li>
                    </ul>
                </div>
            </div>

            {/* JOB 2 */}
            <div className="experience-card">
                <div className="card-header">
                    <div>
                        <h3>SDET Automation Engineer</h3>
                        <div className="company">ESOFT TECHNOLOGY SOLUTIONS | Bangalore, India</div>
                    </div>
                    <div className="date-badge">Nov 2020 - May 2024</div>
                </div>
                <div className="card-body">
                    <p className="project-name"><strong>Projects:</strong> Seller Memo (CRM) & ShopPro (Ecommerce)</p>

                    <div className="sub-project">
                        <h4>ShopPro (Ecommerce):</h4>
                        <ul>
                            <li><i className="fas fa-angle-right"></i> Architected and maintained test automation suites using Java, Selenium WebDriver, and a TDD Hybrid Framework, achieving 85% automation coverage.</li>
                            <li><i className="fas fa-angle-right"></i> Developed and executed Backend automation scripts using Rest Assured to validate API endpoints.</li>
                            <li><i className="fas fa-angle-right"></i> Integrated automation suites with Jenkins and Docker to enable continuous nightly runs.</li>
                        </ul>
                    </div>

                    <div className="sub-project">
                        <h4>Seller Memo (CRM):</h4>
                        <ul>
                            <li><i className="fas fa-angle-right"></i> Built robust regression suites utilizing Selenium (Java + TestNG + Maven) and managed complex test data via Apache POI.</li>
                            <li><i className="fas fa-angle-right"></i> Performed rigorous API testing using Rest Assured to ensure seamless data flow between CRM modules.</li>
                            <li><i className="fas fa-angle-right"></i> Manually tested complex workflows including ordering and customer management, reducing UI-related defects by 25%.</li>
                            <li><i className="fas fa-angle-right"></i> Actively participated in Agile Scrum ceremonies and collaborated with developers to resolve defects efficiently.</li>
                        </ul>
                    </div>
                </div>
            </div>

            {/* EDUCATION */}
            <div className="experience-card education">
                <div className="card-header">
                    <div>
                        <h3>Bachelor of Technology in Mechanical Engineering</h3>
                        <div className="company">Jawaharlal Nehru Technological University, Hyderabad</div>
                    </div>
                    <div className="date-badge">Completed - 2019</div>
                </div>
            </div>
        </section>
    );
};

export default Experience;
