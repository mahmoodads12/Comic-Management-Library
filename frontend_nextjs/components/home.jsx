"use client";
import Header from "./header";
import HeaderTitle from "./header-title";
import Body from "./body";
import Books from "./books";
import MostView from "./most-view";
import Footer from "./footer";
import "./home.css";
const Home = () => {
  return (
    <div className="home2 container-fluid">
      <section className="structure ">
        <div className="col-12">
          <HeaderTitle />
        </div>
      </section>
      <div className="row">
        <img className="home-child col-12" alt="" src="/vector-14.svg" />
      </div>
      <section className="lines-group row">
        <a className="lines col-12" />
      </section>
      <div className="row">
        <div className="col-12"></div>
      </div>

      <section className="vector-parent row">
        <div className="col-12 position-relative">
          <div class="frame-container">
            {" "}
            <div className="ellipse-container">
              <div className="frame-child19" />
              <img className="group-icon9" alt="" src="/group-5@2x.png" />
            </div>
            <img className="frame-child16 " alt="" src="/vector-15.svg" />
            <img
              className="frame-child17 lazyload"
              alt=""
              src="/group-27.svg"
            />
          </div>
          <img className="group-icon8" alt="" src="/group-4@2x.png" />
          <img className="frame-child18" alt="" src="/group-36.svg" />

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
