"use client";

import { useCallback } from "react";
import "./header-title.css";
import "bootstrap/dist/css/bootstrap.min.css";

const HeaderTitle = () => {
  const onFrameButtonClick = useCallback(() => {
    const anchor = document.querySelector("[data-scroll-to='willkommenText']");
    if (anchor) {
      anchor.scrollIntoView({ block: "start", behavior: "smooth" });
    }
  }, []);

  return (
    <>
      <div className="image-panel container-fluid ">
        <div className="inner-image row">
          <div className="image-content col-12 col-lg-6">
            <img
              className="image-content-child img-fluid"
              loading="lazy"
              alt=""
              src="/group-23.svg"
            />
            <div className="image-content-inner">
              <div className="group-parent2">
                <img
                  className="group-icon10"
                  loading="lazy"
                  alt=""
                  src="/group.svg"
                />
                <img className="vector-icon15" alt="" src="/vector-1.svg" />
                <img className="vector-icon16" alt="" src="/vector-2.svg" />
              </div>
            </div>
          </div>
          <div className="book-panel col-12 col-lg-6 ">
            <div className="adventure-panel ">
              <div className="zauberhafte-bilderbcher-fr-container1 ">
                <div className="zauberhaft1">
                  <span>{`Zauberhafte  `}</span>
                  <span className="bilderbcher1">{`Bilderbücher `}</span>
                </div>
                <div className="zauberhaft2">
                  <span>{`für `}</span>
                  <span className="kleine1">kleine</span>
                  <span> Abenteurer</span>
                  <div />
                </div>
              </div>
              <div className="description-panel">
                <div className="entdecken-sie-eine1">
                  Entdecken Sie eine Welt voller Magie und Abenteuer mit unseren
                  fesselnden Bilderbüchern, die die Fantasie Ihrer kleinen
                  Entdecker entfachen!
                </div>
              </div>
            </div>
          </div>
          <div className="inner-image-inner col-12">
            <button
              className="button-content-parent"
              onClick={onFrameButtonClick}
            >
              <div className="button-content">
                <a className="entdecken1">Entdecken</a>
              </div>
              <img className="empty-icon" alt="" src="/frame-1.svg" />
            </button>
          </div>
        </div>
      </div>
      <div className="image-container">
        <img src="BodyComponent.svg" alt="Body Component" />
      </div>
    </>
  );
};

export default HeaderTitle;
