"use client";

import React from "react";
import Link from "next/link";

const Header = () => {
  return (
    <header className="navbar navbar-expand-lg navbar-light bg-light">
      <div className="container">
        <Link href="/" className="navbar-brand">
          Logo
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <Link href="/" className="nav-link">
                Home
              </Link>
            </li>
            <li className="nav-item">
              <Link href="/books" className="nav-link">
                Books
              </Link>
            </li>
            <li className="nav-item">
              <Link href="/most-viewed" className="nav-link">
                Most Viewed
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </header>
  );
};

export default Header;
