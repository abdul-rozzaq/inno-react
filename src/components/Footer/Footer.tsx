import React from "react";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__item">
          <div className="footer__item-box">
            <h1 className="footer__item-title">INNOVATED</h1>
            <p className="footer__item-text">
              Advertising office is a business that helps promoters in all phases of the advertising
              procedure – from record administration.
            </p>
          </div>
          <div className="footer__item-box">
            <h1 className="footer__item-title fw">Services</h1>
            <ul className="footer__item-list">
              <li className="footer__item-list-li">
                <a className="footer__item-list-li-link" href="#!">
                  Logo &amp; Branding
                </a>
              </li>
              <li className="footer__item-list-li">
                <a className="footer__item-list-li-link" href="#!">
                  Social Media Marketing
                </a>
              </li>
              <li className="footer__item-list-li">
                <a className="footer__item-list-li-link" href="#!">
                  Website Development
                </a>
              </li>
              <li className="footer__item-list-li">
                <a className="footer__item-list-li-link" href="#!">
                  Search Engine Optimization
                </a>
              </li>
            </ul>
          </div>
          <div className="footer__item-box">
            <h1 className="footer__item-title fw">Support</h1>
            <ul className="footer__item-list">
              <li className="footer__item-list-li">
                <a className="footer__item-list-li-link" href="#!">
                  Contact Us
                </a>
              </li>
              <li className="footer__item-list-li">
                <a className="footer__item-list-li-link" href="#!">
                  Support System
                </a>
              </li>
              <li className="footer__item-list-li">
                <a className="footer__item-list-li-link" href="#!">
                  Refund Policy
                </a>
              </li>
              <li className="footer__item-list-li">
                <a className="footer__item-list-li-link" href="#!">
                  Privacy Policy
                </a>
              </li>
            </ul>
          </div>
          <div className="footer__item-box">
            <h1 className="footer__item-title fw">Contact Us</h1>
            <a className="footer__item-list-li-link" href="#!">
              shovasatkhira88@info
            </a>
            <div className="footer__item-box-icons">
              <a href="#!">
                <img
                  className="footer__item-box-icons-img"
                  src="./images/facebook.webp"
                  alt="face"
                />
              </a>
              <a href="#!">
                <img
                  className="footer__item-box-icons-img"
                  src="./images/instagram.webp"
                  alt="inst"
                />
              </a>
              <a href="#!">
                <img
                  className="footer__item-box-icons-img"
                  src="./images/twitter.webp"
                  alt="twit"
                />
              </a>
              <a href="#!">
                <img
                  className="footer__item-box-icons-img"
                  src="./images/google.webp"
                  alt="gmail"
                />
              </a>
            </div>
            <a className="footer__item-box-btn" href="#!">
              Subscribe
            </a>
          </div>
        </div>
        <div className="footer__end">
          <h1 className="footer__end-title">Copyright 2020 The Innovated All Rights Reserved.</h1>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
