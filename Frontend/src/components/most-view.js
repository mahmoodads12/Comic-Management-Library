import "./most-view.css";

const MostView = () => {
  return (
    <div className="reading-banner">
      <div className="reading-slogan">
        <div className="slogan-container-parent">
          <div className="slogan-container">
            <div className="slogan-icons">
              <img className="vector-icon23" alt="" src="/vector-16.svg" />
              <img className="vector-icon24" alt="" src="/vector-17.svg" />
              <img className="vector-icon25" alt="" src="/vector-18.svg" />
            </div>
            <h1 className="lasst-uns-gemeinsam-container1">
              <span>{`Lasst uns gemeinsam `}</span>
              <span className="lesen1">lesen</span>
            </h1>
          </div>
          <div className="trumst-du-von1">{`Träumst du von endlosen Abenteuern und zauberhaften Welten, die auf dich warten? Öffne ein Buch und begebe dich auf eine unvergessliche Reise! In der Welt des Lesens kannst du alles sein, was du möchtest, jeden Ort besuchen und jedes Abenteuer erleben. Entdecke neue Welten und genieße spannende Geschichten zwischen den Seiten der Bücher. `}</div>
        </div>
      </div>
      <div className="popular-books">
        <div className="popular-books-child" />
        <div className="popular-header">
          <img className="lines-icon2" alt="" src="/lines-1@2x.png" />
          <img className="popular-header-child" alt="" src="/group-19.svg" />
          <img
            className="popular-header-item"
            loading="lazy"
            alt=""
            src="/group-29.svg"
          />
        </div>
        <div className="popular-title">
          <h1 className="meist-gelesen1">
            <span>{`Meist `}</span>
            <span className="gelesen1">gelesen</span>
          </h1>
        </div>
        <div className="popular-list">
          <div className="book9">
            <img
              className="books-poster-icon9"
              alt=""
              src="/books-poster-8@2x.png"
            />
            <div className="book-data">
              <div className="book-info">
                <div className="favorite-icons">
                  <div className="fav11">
                    <img className="icon-set" alt="" src="/vector-19.svg" />
                  </div>
                </div>
                <button className="qr-code9">
                  <img
                    className="linear-security-qr-code9"
                    alt=""
                    src="/linear--security--qr-code-8.svg"
                  />
                </button>
              </div>
            </div>
          </div>
          <div className="book10">
            <img
              className="books-poster-icon10"
              alt=""
              src="/books-poster-9@2x.png"
            />
            <div className="book-inner2">
              <div className="frame-parent16">
                <div className="fav-wrapper4">
                  <div className="fav12">
                    <img
                      className="vector-icon26"
                      alt=""
                      src="/vector-19.svg"
                    />
                  </div>
                </div>
                <button className="qr-code10">
                  <img
                    className="linear-security-qr-code10"
                    alt=""
                    src="/linear--security--qr-code-8.svg"
                  />
                </button>
              </div>
            </div>
          </div>
          <div className="book11">
            <img
              className="books-poster-icon11"
              alt=""
              src="/books-poster-10@2x.png"
            />
            <div className="book-inner3">
              <div className="frame-parent17">
                <div className="fav-wrapper5">
                  <div className="fav13">
                    <img
                      className="vector-icon27"
                      alt=""
                      src="/vector-19.svg"
                    />
                  </div>
                </div>
                <button className="qr-code11">
                  <img
                    className="linear-security-qr-code11"
                    alt=""
                    src="/linear--security--qr-code-8.svg"
                  />
                </button>
              </div>
            </div>
          </div>
          <div className="book12">
            <img
              className="books-poster-icon12"
              alt=""
              src="/books-poster-11@2x.png"
            />
            <div className="fav14">
              <img className="vector-icon28" alt="" src="/vector-19.svg" />
            </div>
            <div className="qr-code-container">
              <div className="qr-code12">
                <img
                  className="linear-security-qr-code12"
                  alt=""
                  src="/linear--security--qr-code-8.svg"
                />
              </div>
            </div>
          </div>
          <div className="book13">
            <img
              className="books-poster-icon13"
              alt=""
              src="/books-poster-12@2x.png"
            />
            <div className="fav15">
              <img className="vector-icon29" alt="" src="/vector-19.svg" />
            </div>
            <div className="qr-code-frame">
              <div className="qr-code13">
                <img
                  className="linear-security-qr-code13"
                  alt=""
                  src="/linear--security--qr-code-8.svg"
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
