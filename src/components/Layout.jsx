import React from "react";
import { NavLink } from "react-router-dom";

import facebookIcon from "../assets/icon-facebook.svg";
import instagramIcon from "../assets/icon-instagram.svg";
import twitterIcon from "../assets/icon-twitter.svg";
import linkedinIcon from "../assets/icon-linkedin.svg";

function Layout({ children }) {
  return (
    <div className="page">
      <header className="page-header">
        <div className="container header-inner">
          <nav className="main-nav">
            <div className="nav-links">
              <NavLink
                to="/"
                end
                className={({ isActive }) =>
                  "nav-link" + (isActive ? " nav-link--active" : "")
                }
              >
                Home
              </NavLink>
              <NavLink
                to="/works"
                className={({ isActive }) =>
                  "nav-link" + (isActive ? " nav-link--active" : "")
                }
              >
                Works
              </NavLink>
            </div>
          </nav>
        </div>
      </header>

      <main>{children}</main>

      <footer className="page-footer">
        <div className="container footer-inner">
          <div className="footer-socials">
            <a href="#!" aria-label="Facebook">
              <img src={facebookIcon} alt="" />
            </a>
            <a href="#!" aria-label="Instagram">
              <img src={instagramIcon} alt="" />
            </a>
            <a href="#!" aria-label="Twitter">
              <img src={twitterIcon} alt="" />
            </a>
            <a href="#!" aria-label="LinkedIn">
              <img src={linkedinIcon} alt="" />
            </a>
          </div>
          <p className="footer-copy">Copyright ©2020 All rights reserved</p>
        </div>
      </footer>
    </div>
  );
}

export default Layout;
