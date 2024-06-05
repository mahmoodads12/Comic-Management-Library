"use client";

import { useCallback, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "./header-title.css";

const HeaderTitle = () => {
  const onFrameButtonClick = useCallback(() => {
    const anchor = document.querySelector("[data-scroll-to='willkommenText']");
    if (anchor) {
      anchor.scrollIntoView({ block: "start", behavior: "smooth" });
    }
  }, []);

  // Optionally, useEffect to ensure Bootstrap JavaScript is loaded
  useEffect(() => {
    const script = document.createElement("script");
    script.src =
      "https://stackpath.bootstrapcdn.com/bootstrap/4.5.2/js/bootstrap.bundle.min.js";
    script.async = true;
    document.body.appendChild(script);
    return () => {
      document.body.removeChild(script);
    };
  }, []);

  return (
    <>
      <div className="image-panel container-fluid ">
        <div className="inner-image row">
          <div className="input-group mb-3 ">
            <input
              type="text"
              className="form-control"
              aria-label="Text input with dropdown button"
            />
            <button
              className="btn btn-outline-secondary dropdown-toggle"
              type="button"
              data-bs-toggle="dropdown"
              aria-expanded="false"
            >
              Dropdown
            </button>
            <ul className="dropdown-menu dropdown-menu-end text-center">
              <li>
                <a className="dropdown-item " href="#">
                  Name
                </a>
              </li>
              <li>
                <hr className="dropdown-divider" />
              </li>
              <li>
                <a className="dropdown-item" href="#">
                  Author
                </a>
              </li>
              <li>
                <hr className="dropdown-divider" />
              </li>
              <li>
                <a className="dropdown-item" href="#">
                  Kategorie
                </a>
              </li>
            </ul>
          </div>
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
      </div>{" "}
      <div className="image-container">
        <img src="BodyComponent.png" alt="Body Component" />
      </div>
    </>
  );
};

export default HeaderTitle;
