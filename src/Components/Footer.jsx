
import React from "react";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-left">
          <h4>My Travel Journal</h4>
          <p className="muted">Collecting memories from around the world.</p>
        </div>

        <div className="footer-center">
          <p>© {new Date().getFullYear()} Akash Kumar Saw</p>
          <p>Made with <span className="heart">❤️</span> using React</p>
        </div>

        <div className="footer-right">
          <a href="https://github.com/aako-aakash" target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href="https://www.linkedin.com/in/akash-kumar-saw-bb1630258/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          {/* <a href="https://instagram.com/sawakashkumar_" target="_blank" rel="noopener noreferrer">Instagram</a> */}
        </div>
      </div>
    </footer>
  );
}
