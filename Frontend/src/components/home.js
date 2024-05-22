import Header from "./header";
import HeaderTitle from "./header-title";
import Body from "./body";
import Books from "./books";
import MostView from "./most-view";
import Footer from "./footer";
import "./home.css";

const Home = () => {
  return (
    <div className="home2">
      <img className="home-child" alt="" src="/vector-14.svg" />
      <div className="home-item" />
      <img className="home-inner" alt="" src="/group-6@2x.png" />
      <section className="structure">
        <Header />
        <HeaderTitle />
      </section>
      <Body />

      <section className="lines-group">
        <a className="lines" />
        <img className="vector-icon13" alt="" src="/vector-7.svg" />
      </section>
      <section className="vector-parent">
        <img className="frame-child16" alt="" src="/vector-15.svg" />
        <img
          className="frame-child17"
          loading="lazy"
          alt=""
          src="/group-27.svg"
        />
        <img className="group-icon8" alt="" src="/group-4@2x.png" />
        <img className="frame-child18" alt="" src="/group-36.svg" />
        <div className="ellipse-container">
          <div className="frame-child19" />
          <img className="group-icon9" alt="" src="/group-5@2x.png" />
        </div>
        <div className="wrapper-group-281">
          <img
            className="wrapper-group-28-item"
            alt=""
            src="/group-28@2x.png"
          />
        </div>
      </section>
      <section className="book-list">
        <Books />
        <MostView />
      </section>
      <Footer />
    </div>
  );
};

export default Home;
