"use client";

import NavFooter from "./nav-footer";
import "./footer.css";
import EmailInput from "../Auth/EmailInput";
import { useState } from "react";

const Footer = () => {
  const [snackbarMessage, setSnackbarMessage] = useState("");

  const handleClick = (message) => {
    setSnackbarMessage(message);
  };
  return (
    <footer className="footer1">
      <div className="footer-content1 container-fluid">
        <div className="signup row">
          <div className="signup-container col-12 col-md-6 col-lg-4 mb-3 mb-md-0">
            <div className="signup-form">
              <h3 className="k-buchwelt2">
                <span>K</span>
                <span className="span2">-</span>
                <span className="buch1">Buch</span>
                <span>Welt</span>
              </h3>
              <div className="willkommen-bei-k-buchwelt-container1">
                <span>{`"Willkommen bei `}</span>
                <span className="k-buchwelt3">
                  <span className="k1">K</span>
                  <span className="span3">-</span>
                  <span>BUCH</span>
                  <span className="welt1">WELT</span>
                </span>
                <span>
                  {" "}
                  ! Tauche ein in eine Welt voller spannender Geschichten und
                  faszinierender Bücher. Entdecke neue Welten, erlebe aufregende
                  Abenteuer und lass deiner Fantasie freien Lauf. Mit K-BUCHWELT
                </span>
              </div>
            </div>
            <EmailInput
              onclick={(e) => {
                handleClick(`${snackbarMessage} wurde geschickt`);
              }}
            />
          </div>
          <div className="navigation col-12 col-md-6 col-lg-8 d-flex justify-content-end">
            <div className="row w-100">
              <div className="col-12 col-md-4">
                <NavFooter
                  hauptschlich="Hauptsächlich"
                  lektre="Lektüre"
                  favorit="Favorit"
                />
              </div>
              <div className="col-12 col-md-4">
                <NavFooter
                  hauptschlich="Hauptsächlich"
                  lektre="Lektüre"
                  favorit="Favorit"
                  navigationItemsWidth="146px"
                  propMinWidth1="110px"
                  propMinWidth2="55px"
                  propMinWidth3="52px"
                />
              </div>
              <div className="col-12 col-md-4">
                <NavFooter
                  hauptschlich="Facebook"
                  lektre="Instagram"
                  favorit="YouTube"
                  navigationItemsWidth="189px"
                  propMinWidth1="74px"
                  propMinWidth2="80px"
                  propMinWidth3="99px"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
