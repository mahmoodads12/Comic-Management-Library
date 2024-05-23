"use client";

import NavFooter from "./nav-footer";
import "./footer.css";
import "bootstrap/dist/css/bootstrap.min.css";

const Footer = () => {
  return (
    <footer className="footer1">
      <div className="footer-content1 container-fluid">
        <div className="signup row">
          <div className="signup-container col-12 col-md-6 col-lg-4">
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
            <div className="email-input">
              <div className="wrapper-input-container">
                <input
                  className="input-container"
                  placeholder="Geben sie ihre E-Mail Adresse ein"
                  type="email"
                />
                <img
                  className="broken-messages-conversatio1"
                  alt=""
                  src="/broken--messages-conversation---mailbox.svg"
                />
                <button className="input-icon">
                  <div className="input-icon-child" />
                  <img
                    className="broken-messages-conversatio2"
                    alt=""
                    src="/broken--messages-conversation---mailbox.svg"
                  />
                </button>
              </div>
            </div>
          </div>
          <div className="navigation col-12 col-md-6 col-lg-8">
            <div className="row">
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
                  favorit="Das YouTube"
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
