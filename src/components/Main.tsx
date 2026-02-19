import React from "react";
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import '../assets/styles/Main.scss';

function Main() {

  return (
    <div className="container">
      <div className="about-section">
        <div className="image-wrapper">
          <img src="/profile/profile.jpeg" alt="Harsh Asati" />
        </div>
        <div className="content">
          <div className="social_icons">
            <a href="https://github.com/harshasati" target="_blank" rel="noreferrer"><GitHubIcon/></a>
            <a href="https://www.linkedin.com/in/harsh-asati-a999092b2/" target="_blank" rel="noreferrer"><LinkedInIcon/></a>
          </div>
          <h1>Harsh Asati</h1>
          <p>Full Stack Developer (MERN)</p>

          <div className="mobile_social_icons">
            <a href="https://github.com/harshasati" target="_blank" rel="noreferrer"><GitHubIcon/></a>
            <a href="https://www.linkedin.com/in/harsh-asati-a999092b2/" target="_blank" rel="noreferrer"><LinkedInIcon/></a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Main;
