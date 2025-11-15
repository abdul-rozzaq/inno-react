import React, { useState } from "react";

const Header = () => {
  const [open, setOpen] = useState(false);
  const toggle = () => setOpen((v) => !v);

  return (
    <header className="header">
      <div className="container">
        <nav className="header__nav">
          <a className="header__nav-logo" href="#!">
            INNOVATED
          </a>
          <div
            className={"header__nav-burger" + (open ? " change" : "")}
            onClick={toggle}
            role="button"
            aria-label="menu"
            aria-expanded={open}
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") toggle();
            }}
          >
            <div className="header__nav-burger-line-1" />
            <div className="header__nav-burger-line-2" />
            <div className="header__nav-burger-line-3" />
          </div>
          <ul className={"header__nav-list" + (open ? " active" : "")}>
            <li className="header__nav-li">
              <a className="header__nav-link" href="#!">
                Home
              </a>
            </li>
            <li className="header__nav-li">
              <a className="header__nav-link" href="#!">
                About
              </a>
            </li>
            <li className="header__nav-li">
              <a className="header__nav-link" href="#!">
                Features
              </a>
            </li>
            <li className="header__nav-li">
              <a className="header__nav-link" href="#!">
                Services
              </a>
            </li>
            <li className="header__nav-li">
              <a className="header__nav-link" href="#!">
                Pricing
              </a>
            </li>
          </ul>
          <a className="header__nav-btn" href="">
            Contact
          </a>
        </nav>
      </div>
    </header>
  );
};

export default Header;
