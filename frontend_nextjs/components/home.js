"use client";
import Header from "./header";
import HeaderTitle from "./header-title";
import Body from "./body";
import Books from "./books";
import MostView from "./most-view";
import Footer from "./footer";
import "./home.css";
import "bootstrap/dist/css/bootstrap.min.css";

const Home = () => {
  return (
    <div className="home2 container-fluid">
      <div className="row">
        <img className="home-child col-12" alt="" src="/vector-14.svg" />
        <div className="home-item col-12" />
        <img className="home-inner col-12" alt="" src="/group-6@2x.png" />
      </div>
      <section className="structure row">
        <div className="col-12">
          <Header />
          <HeaderTitle />
        </div>
      </section>
      <div className="row">
        <div className="col-12">
          <Body />
        </div>
      </div>
      <section className="lines-group row">
        <a className="lines col-12" />
        <img className="vector-icon13 col-12" alt="" src="/vector-7.svg" />
      </section>
      <section className="vector-parent row">
        <div className="col-12 position-relative">
          <img className="frame-child16" alt="" src="/vector-15.svg" />
          <img className="frame-child17 lazyload" alt="" src="/group-27.svg" />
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
        </div>
      </section>
      <section className="book-list row">
        <div className="col-12">
          <Books />
          <MostView />
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default Home;
