import React from "react";
import '@fortawesome/free-regular-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faReact, faDocker, faPython } from '@fortawesome/free-brands-svg-icons';
import Chip from '@mui/material/Chip';
import '../assets/styles/Expertise.scss';

const labelsFirst = [
    "React",
    "Node.js",
    "Express.js",
    "MongoDB",
    "HTML5",
    "CSS3",
    "Tailwind CSS",
    "Bootstrap",
    "JWT",
    "REST API"
];

const labelsSecond = [
    "Git",
    "GitHub",
    "NPM",
    "Postman",
    "SQL"
];

const labelsThird = [
    "DBMS",
    "DSA",
    "OOPS",
    "API Development",
    "Agile"
];

const labelsLanguages = [
    "Java",
    "JavaScript",
    "SQL"
];

function Expertise() {
    return (
    <div className="container" id="expertise">
        <div className="skills-container">
            <h1>Expertise</h1>
            <div className="skills-grid">
                <div className="skill">
                    <FontAwesomeIcon icon={faReact} size="3x"/>
                    <h3>Full Stack Web Development (MERN)</h3>
                    <p>Hands-on building secure, scalable web apps with React, Node.js, Express.js, and MongoDB. Proficient in REST APIs, authentication, responsive UI, and performance optimization through indexing and query tuning.</p>
                    <div className="flex-chips">
                        <span className="chip-title">Tech stack:</span>
                        {labelsFirst.map((label, index) => (
                            <Chip key={index} className='chip' label={label} />
                        ))}
                    </div>
                </div>

                <div className="skill">
                    <FontAwesomeIcon icon={faDocker} size="3x"/>
                    <h3>Tools & Platforms</h3>
                    <p>Practical experience with Git-based workflows, API testing, and package management. Comfortable working with relational data and developer tooling to support end-to-end delivery.</p>
                    <div className="flex-chips">
                        <span className="chip-title">Tech stack:</span>
                        {labelsSecond.map((label, index) => (
                            <Chip key={index} className='chip' label={label} />
                        ))}
                    </div>
                </div>

                <div className="skill">
                    <FontAwesomeIcon icon={faPython} size="3x"/>
                    <h3>Core Knowledge & Practices</h3>
                    <p>Strong foundation in computer science and software engineering: data structures, object-oriented design, database systems, API development, and agile collaboration.</p>
                    <div className="flex-chips">
                        <span className="chip-title">Tech stack:</span>
                        {labelsThird.map((label, index) => (
                            <Chip key={index} className='chip' label={label} />
                        ))}
                    </div>
                </div>

                <div className="skill">
                    <FontAwesomeIcon icon={faPython} size="3x"/>
                    <h3>Languages</h3>
                    <p>Comfortable working across backend and frontend stacks using modern programming languages.</p>
                    <div className="flex-chips">
                        <span className="chip-title">Languages:</span>
                        {labelsLanguages.map((label, index) => (
                            <Chip key={index} className='chip' label={label} />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    </div>
    );
}

export default Expertise;
