"use client";

import "./most-view.css";

const MostView = () => {
  return (
    <div className="reading-banner container-fluid">
      <div className="row reading-slogan">
        <div className="col-12 slogan-container-parent">
          <div className="slogan-container d-flex align-items-start">
            <div className="slogan-icons">
              <img
                className="vector-icon23"
                alt=""
                src="/images/vector-16.svg"
              />
              <img
                className="vector-icon24"
                alt=""
                src="/images/vector-17.svg"
              />
              <img
                className="vector-icon25"
                alt=""
                src="/images/vector-18.svg"
              />
            </div>
            <h1 className="lasst-uns-gemeinsam-container1">
              <span>{`Lasst uns gemeinsam `}</span>
              <span className="lesen1">lesen</span>
            </h1>
          </div>
          <div className="trumst-du-von1">{`Träumst du von endlosen Abenteuern und zauberhaften Welten, die auf dich warten? Öffne ein Buch und begebe dich auf eine unvergessliche Reise! In der Welt des Lesens kannst du alles sein, was du möchtest, jeden Ort besuchen und jedes Abenteuer erleben. Entdecke neue Welten und genieße spannende Geschichten zwischen den Seiten der Bücher. `}</div>
        </div>
      </div>
      <div className="row popular-books">
        <div className="col-12 popular-books-child" />
        <div className="col-12 position-relative popular-header">
          <img
            className="lines-icon2 w-100"
            alt=""
            src="/images/lines-1@2x.png"
          />
          <img
            className="popular-header-child"
            alt=""
            src="/images/group-19.svg"
          />
          <img
            className="popular-header-item lazyload"
            alt=""
            src="/images/group-29.svg"
          />
        </div>
        <div className="col-12 popular-title d-flex justify-content-center">
          <h1 className="meist-gelesen1">
            <span>{`Meist `}</span>
            <span className="gelesen1">gelesen</span>
          </h1>
        </div>
        <div className="col-12 popular-list d-flex overflow-auto">
          <div className="book9">
            <img
              className="books-poster-icon9"
              alt=""
              src="/images/books-poster-8@2x.png"
            />
            <div className="book-data">
              <div className="book-info d-flex flex-column">
                <div className="favorite-icons">
                  <div className="fav11">
                    <img
                      className="icon-set"
                      alt=""
                      src="/images/vector-19.svg"
                    />
                  </div>
                </div>
                <button className="qr-code9 btn p-0">
                  <img
                    className="linear-security-qr-code9"
                    alt=""
                    src="/images/linear--security--qr-code-8.svg"
                  />
                </button>
              </div>
            </div>
          </div>
          <div className="book10">
            <img
              className="books-poster-icon10"
              alt=""
              src="/images/books-poster-9@2x.png"
            />
            <div className="book-inner2 d-flex flex-column">
              <div className="frame-parent16 d-flex flex-column align-items-end">
                <div className="fav-wrapper4">
                  <div className="fav12">
                    <img
                      className="vector-icon26"
                      alt=""
                      src="/images/vector-19.svg"
                    />
                  </div>
                </div>
                <button className="qr-code10 btn p-0">
                  <img
                    className="linear-security-qr-code10"
                    alt=""
                    src="/images/linear--security--qr-code-8.svg"
                  />
                </button>
              </div>
            </div>
          </div>
          <div className="book11">
            <img
              className="books-poster-icon11"
              alt=""
              src="/images/books-poster-10@2x.png"
            />
            <div className="book-inner3 d-flex flex-column">
              <div className="frame-parent17 d-flex flex-column align-items-end">
                <div className="fav-wrapper5">
                  <div className="fav13">
                    <img
                      className="vector-icon27"
                      alt=""
                      src="/images/vector-19.svg"
                    />
                  </div>
                </div>
                <button className="qr-code11 btn p-0">
                  <img
                    className="linear-security-qr-code11"
                    alt=""
                    src="/images/linear--security--qr-code-8.svg"
                  />
                </button>
              </div>
            </div>
          </div>
          <div className="book12 position-relative">
            <img
              className="books-poster-icon12"
              alt=""
              src="/images/books-poster-11@2x.png"
            />
            <div className="fav14 position-absolute">
              <img
                className="vector-icon28"
                alt=""
                src="/images/vector-19.svg"
              />
            </div>
            <div className="qr-code-container">
              <div className="qr-code12">
                <img
                  className="linear-security-qr-code12"
                  alt=""
                  src="/images/linear--security--qr-code-8.svg"
                />
              </div>
            </div>
          </div>
          <div className="book13 position-relative">
            <img
              className="books-poster-icon13"
              alt=""
              src="/images/books-poster-12@2x.png"
            />
            <div className="fav15 position-absolute">
              <img
                className="vector-icon29"
                alt=""
                src="/images/vector-19.svg"
              />
            </div>
            <div className="qr-code-frame">
              <div className="qr-code13">
                <img
                  className="linear-security-qr-code13"
                  alt=""
                  src="/images/linear--security--qr-code-8.svg"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MostView;
