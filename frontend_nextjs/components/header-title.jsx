// components/HeaderTitle.jsx

"use client";

import { useState, useEffect } from "react";
import $ from "jquery";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "@fortawesome/fontawesome-free/css/all.min.css";
import "./header-title.css";
import StarButton from "./StarButton";

// Ensure jQuery is only available on the client side
if (typeof window !== "undefined") {
  window.$ = $;
  window.jQuery = $;
}

const HeaderTitle = ({ willkommenTextRef }) => {
  const [searchType, setSearchType] = useState("title");
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearched, setIsSearched] = useState(null);

  const [comics, setComics] = useState([]);

  const handleSearchTypeChange = (type) => {
    setSearchType(type);
  };

  const handleSearch = async () => {
    try {
      setIsSearched(true);
      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_API_URL}/search`,
        {
          params: {
            [searchType]: searchQuery,
          },
        }
      );
      setComics(response.data);
    } catch (error) {
      console.error("Error fetching comics:", error);
    }
  };

  return (
    <>
      <div className="image-panel container-fluid">
        <div className="inner-image row">
          <div className="input-group mb-3">
            <input
              type="text"
              className="form-control"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Text input with dropdown button"
            />
            <button
              className="btn btn-outline-secondary dropdown-toggle"
              type="button"
              data-bs-toggle="dropdown"
              aria-expanded="false"
            >
              <i className="fas fa-search"></i>{" "}
              {/* Lupensymbol von Font Awesome */}
            </button>
            <ul className="dropdown-menu dropdown-menu-end text-center">
              <li>
                <a
                  className="dropdown-item"
                  href="#"
                  onClick={() => handleSearchTypeChange("title")}
                >
                  Name
                </a>
              </li>
              <li>
                <hr className="dropdown-divider" />
              </li>
              <li>
                <a
                  className="dropdown-item"
                  href="#"
                  onClick={() => handleSearchTypeChange("author")}
                >
                  Author
                </a>
              </li>
              <li>
                <hr className="dropdown-divider" />
              </li>
              <li>
                <a
                  className="dropdown-item"
                  href="#"
                  onClick={() => handleSearchTypeChange("category")}
                >
                  Kategorie
                </a>
              </li>
            </ul>
            <button className="btn btn-primary" onClick={handleSearch}>
              Suchen
            </button>
          </div>
          {isSearched ? (
            <div className="comics-list">
              {comics.length > 0 ? (
                comics.map((comic) => (
                  <div key={comic.id} className="comic-item">
                    <h3>{comic.title}</h3>
                    <p>Author: {comic.author}</p>
                    <p>Category: {comic.category}</p>
                    <p>{comic.description}</p>
                    <img src={comic.img_url} alt={comic.title} />
                    <a
                      href={comic.pdf_url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Read
                    </a>
                    <p>Published Date: {comic.published_date}</p>
                  </div>
                ))
              ) : (
                <p>No comics found</p>
              )}
            </div>
          ) : (
            <></>
          )}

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
          <div>
            <StarButton />
          </div>
        </div>
      </div>
      <div className="image-container">
        <img src="BodyComponent.png" alt="Body Component" />
      </div>
    </>
  );
};

export default HeaderTitle;
