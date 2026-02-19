import React from "react";
import mock08 from '../assets/images/mock08.png';
import mock09 from '../assets/images/mock09.png';
import mock10 from '../assets/images/mock10.png';
import '../assets/styles/Project.scss';

function Project() {
    return(
    <div className="projects-container" id="projects">
        <h1>Personal Projects</h1>
        <div className="projects-grid">
            <div className="project">
                <a href="https://github.com/harshasati" target="_blank" rel="noreferrer"><img src={mock10} className="zoom" alt="thumbnail" width="100%"/></a>
                <a href="https://github.com/harshasati" target="_blank" rel="noreferrer"><h2>Fitness Tracker (MERN)</h2></a>
                <p>Full-stack fitness tracking app with CRUD operations for workouts and calories, real-time progress charts (Chart.js), community health feed, and JWT-secured authentication. Optimized MongoDB indexing to reduce dashboard load time by ~28%.</p>
            </div>
            <div className="project">
                <a href="https://github.com/harshasati" target="_blank" rel="noreferrer"><img src={mock09} className="zoom" alt="thumbnail" width="100%"/></a>
                <a href="https://github.com/harshasati" target="_blank" rel="noreferrer"><h2>Expense Tracker (MERN)</h2></a>
                <p>Secure expense management app with JWT authentication and CRUD features. Built a responsive dashboard to visualize monthly and yearly spending with charts; streamlined database queries to improve retrieval times by ~25%.</p>
            </div>
            <div className="project">
                <a href="https://github.com/harshasati" target="_blank" rel="noreferrer"><img src={mock08} className="zoom" alt="thumbnail" width="100%"/></a>
                <a href="https://github.com/harshasati" target="_blank" rel="noreferrer"><h2>Simon Says Game (JavaScript)</h2></a>
                <p>Interactive memory sequence game using HTML, CSS, and JavaScript with sound sequence generation, input validation, and event-driven gameplay.</p>
            </div>
        </div>
    </div>
    );
}

export default Project;
