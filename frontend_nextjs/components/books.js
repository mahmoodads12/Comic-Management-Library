"use client";

import Book from "./book";
import "./books.css";
import "bootstrap/dist/css/bootstrap.min.css";

const Books = () => {
  return (
    <div className="list-content">
      <section className="frame-section">
        <div className="welcome-content-parent">
          <div className="welcome-content">
            <img
              className="welcome-content-child"
              loading="lazy"
              alt=""
              src="/group-35.svg"
            />
            <div className="willkommen-container">
              <h1 className="willkommen1" data-scroll-to="willkommenText">
                Willkommen
              </h1>
            </div>
          </div>
          <div className="book-world-panel">
            <h1
              className="in-unserer-bcherwelt1"
              data-scroll-to="inUnsererBcherwelt"
            >
              in unserer Bücherwelt!
            </h1>
          </div>
        </div>
      </section>
      <img className="group-icon14" alt="" src="/group-61@2x.png" />

      <div className="book-items row">
        <div className="book-panel-two col-12">
          <div className="book-details row">
            <div className="col-12 col-md-6 col-lg-3">
              <Book booksPoster="/books-poster@2x.png" />
            </div>
            <div className="book-components1 col-12 col-md-6 col-lg-3">
              <div className="book8">
                <img
                  className="books-poster-icon8"
                  alt=""
                  src="/books-poster-1@2x.png"
                />
                <div className="fav-wrapper3">
                  <div className="fav10">
                    <img className="vector-icon22" alt="" src="/vector-8.svg" />
                  </div>
                </div>
                <div className="qr-code8">
                  <img
                    className="linear-security-qr-code8"
                    alt=""
                    src="/linear--security--qr-code.svg"
                  />
                </div>
              </div>
              <div className="abenteuer-im-drachenland-container">
                <div className="abenteuer-im-drachenland3">
                  Abenteuer im Drachenland
                </div>
              </div>
            </div>
            <div className="col-12 col-md-6 col-lg-3">
              <Book
                booksPoster="/books-poster-2@2x.png"
                propLeft="623.5px"
                propTop="350px"
                propPadding="unset"
                propPadding1="0px var(--padding-7xs-5) 0px var(--padding-7xs)"
                propPadding2="0px var(--padding-base-4) 0px var(--padding-base)"
              />
            </div>
            <div className="col-12 col-md-6 col-lg-3">
              <Book
                booksPoster="/books-poster-3@2x.png"
                propLeft="935.3px"
                propTop="350px"
                propPadding="unset"
                propPadding1="0px var(--padding-7xs) 0px var(--padding-7xs-5)"
                propPadding2="0px var(--padding-base) 0px var(--padding-base-3)"
              />
            </div>
            <div className="col-12 col-md-6 col-lg-3">
              <Book
                booksPoster="/books-poster-4@2x.png"
                propLeft="0px"
                propTop="789.5px"
                propPadding="0px 0px var(--padding-12xs-1)"
                propPadding1="0px var(--padding-7xs-5) 0px var(--padding-7xs)"
                propPadding2="0px var(--padding-base) 0px var(--padding-base-4)"
              />
            </div>
            <div className="col-12 col-md-6 col-lg-3">
              <Book
                booksPoster="/books-poster-5@2x.png"
                propLeft="311.8px"
                propTop="789.5px"
                propPadding="0px 0px var(--padding-12xs-1)"
                propPadding1="0px var(--padding-7xs) 0px var(--padding-7xs-5)"
                propPadding2="0px var(--padding-base) 0px var(--padding-base-3)"
              />
            </div>
            <div className="col-12 col-md-6 col-lg-3">
              <Book
                booksPoster="/books-poster-6@2x.png"
                propLeft="623.5px"
                propTop="789.5px"
                propPadding="0px 0px var(--padding-12xs-1)"
                propPadding1="0px var(--padding-7xs-5) 0px var(--padding-7xs)"
                propPadding2="0px var(--padding-base-4) 0px var(--padding-base)"
              />
            </div>
            <div className="col-12 col-md-6 col-lg-3">
              <Book
                booksPoster="/books-poster-7@2x.png"
                propLeft="935.3px"
                propTop="789.5px"
                propPadding="0px 0px var(--padding-12xs-1)"
                propPadding1="0px var(--padding-7xs) 0px var(--padding-7xs-5)"
                propPadding2="0px var(--padding-base) 0px var(--padding-base-3)"
              />
            </div>
            <div className="book-details1 col-12">
              <img className="book-details-child" alt="" src="/group-17.svg" />
              <img className="group-icon15" alt="" src="/group-7@2x.png" />
            </div>
          </div>
        </div>
      </div>
      <div className="show-more">
        <button className="more-button">
          <div className="zeig-mehr1">Zeig mehr</div>
          <img
            className="linear-weather-stars1"
            alt=""
            src="/linear--weather--stars.svg"
          />
        </button>
      </div>
    </div>
  );
};

export default Books;
