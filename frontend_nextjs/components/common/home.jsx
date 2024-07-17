"use client";
import dynamic from "next/dynamic";
import "./home.css";

// Dynamic imports for client-side components
const HeaderTitle = dynamic(() => import("./header-title"), { ssr: false });
const Books = dynamic(() => import("../Books/books"), { ssr: false });
const MostView = dynamic(() => import("./most-view"), { ssr: false });
const Footer = dynamic(() => import("./footer"), { ssr: false });
const Home = () => {
  return (
    <div className="home2 container-fluid">
      <section className="structure">
        <div className="col-12">
          <HeaderTitle />
        </div>
      </section>
      <div className="row">
        <img
          className="home-child col-12"
          alt=""
          src="/images/vector-14.svg"
          style={{ width: "100%" }}
        />
      </div>
      <section className="lines-group row">
        <div className="lines col-12" />
      </section>
      <div className="row">
        <div className="col-12"></div>
      </div>

      <section className="vector-parent row">
        <div className="col-12 position-relative">
          <div className="frame-container">
            <div className="ellipse-container">
              <div className="frame-child19" />
              <img
                className="group-icon9"
                alt=""
                src="/images/group-5@2x.png"
              />
            </div>
            <img className="frame-child16" alt="" src="/images/vector-15.svg" />
            <img
              className="frame-child17 lazyload"
              alt=""
              src="/images/group-27.svg"
            />
          </div>
          <img className="group-icon8" alt="" src="/images/group-4@2x.png" />
          <img className="frame-child18" alt="" src="/images/group-36.svg" />

          <div className="wrapper-group-281">
            <img
              className="wrapper-group-28-item"
              alt=""
              src="/images/group-28@2x.png"
            />
          </div>
        </div>
      </section>
      <section className="book-list row">
        <div className="col-12 d-flex justify-content-center">
          <Books />
        </div>
        <div className="col-12">
          <MostView />
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default Home;
