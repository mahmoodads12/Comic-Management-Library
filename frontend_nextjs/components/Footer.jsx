"use client";
import React from "react";

const Footer = () => {
  const handleSignup = (event) => {
    event.preventDefault();
    const emailInput = event.target.elements.email.value;
    console.log(`Email submitted: ${emailInput}`);
  };

  return (
    <footer className="bg-light py-3">
      <div className="container">
        <form className="d-flex" onSubmit={handleSignup}>
          <input
            type="email"
            name="email"
            className="form-control me-2"
            placeholder="Your email"
            required
          />
          <button type="submit" className="btn btn-primary">
            Sign Up
          </button>
        </form>
      </div>
    </footer>
  );
};

export default Footer;
