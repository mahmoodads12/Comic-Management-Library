"use client";

import { useMemo } from "react";
import "./book.css";
import "bootstrap/dist/css/bootstrap.min.css";

const Book = ({
  booksPoster,
  propLeft,
  propTop,
  propPadding,
  propPadding1,
  propPadding2,
}) => {
  const bookComponentsStyle = useMemo(() => {
    return {
      left: propLeft,
      top: propTop,
      padding: propPadding,
    };
  }, [propLeft, propTop, propPadding]);

  const frameDiv2Style = useMemo(() => {
    return {
      padding: propPadding1,
    };
  }, [propPadding1]);

  const titlePanelStyle = useMemo(() => {
    return {
      padding: propPadding2,
    };
  }, [propPadding2]);

  return (
    <div className="book-components" style={bookComponentsStyle}>
      <div className="book7 row">
        <div className="col-md-4">
          <img
            className="books-poster-icon7"
            loading="lazy"
            alt=""
            src={booksPoster}
          />
        </div>
        <div className="fav-components-wrapper col-md-8">
          <div className="fav-components">
            <div className="fav-wrapper2" style={frameDiv2Style}>
              <div className="fav9">
                <img className="vector-icon21" alt="" src="/vector-8.svg" />
              </div>
            </div>
            <div className="qr-code7">
              <img
                className="linear-security-qr-code7"
                loading="lazy"
                alt=""
                src="/linear--security--qr-code.svg"
              />
            </div>
          </div>
        </div>
      </div>
      <div className="title-panel" style={titlePanelStyle}>
        <div className="abenteuer-im-drachenland2">
          Abenteuer im Drachenland
        </div>
      </div>
    </div>
  );
};

export default Book;
