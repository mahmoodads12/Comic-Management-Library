"use client";

import { useState, useCallback, useEffect } from "react";
import $ from "jquery";
import axios from "axios";
window.$ = $;
window.jQuery = $;

import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "@fortawesome/fontawesome-free/css/all.min.css";

import "./header-title.css";

const HeaderTitle = () => {
  const [searchType, setSearchType] = useState("title");
  const [searchQuery, setSearchQuery] = useState("");
  const [comics, setComics] = useState([]);

  const onFrameButtonClick = useCallback(() => {
    const anchor = document.querySelector("[data-scroll-to='willkommenText']");
    if (anchor) {
      anchor.scrollIntoView({ block: "start", behavior: "smooth" });
    }
  }, []);

  const handleSearchTypeChange = (type) => {
    setSearchType(type);
  };
  const handleSearch = async () => {
    try {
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
        <img src="BodyComponent.png" alt="Body Component" />
      </div>
    </>
  );
};

export default HeaderTitle;

/*
"use client";

import { useState, useCallback, useEffect } from "react";
import $ from "jquery";
import axios from "axios";
import Book from "./book"; // Importieren der Book-Komponente

window.$ = $;
window.jQuery = $;

import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "@fortawesome/fontawesome-free/css/all.min.css";

import "./header-title.css";

const HeaderTitle = () => {
  const [searchType, setSearchType] = useState("title");
  const [searchQuery, setSearchQuery] = useState("");
  const [comics, setComics] = useState([]);

  const onFrameButtonClick = useCallback(() => {
    const anchor = document.querySelector("[data-scroll-to='willkommenText']");
    if (anchor) {
      anchor.scrollIntoView({ block: "start", behavior: "smooth" });
    }
  }, []);

  const handleSearchTypeChange = (type) => {
    setSearchType(type);
  };

  const handleSearch = async () => {
    try {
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

  const handleToggleFavorite = (comicId) => {
    // Funktion zur Behandlung des Favoritenstatus (Diese Funktion sollte noch implementiert werden)
    console.log("Toggle favorite for comic with ID:", comicId);
  };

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
            </button>
            <ul className="dropdown-menu dropdown-menu-end text-center">
              <li>
                <a
                  className={`dropdown-item ${
                    searchType === "title" ? "active" : ""
                  }`}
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
                  className={`dropdown-item ${
                    searchType === "author" ? "active" : ""
                  }`}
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
                  className={`dropdown-item ${
                    searchType === "category" ? "active" : ""
                  }`}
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

          <div className="comics-list">
            {comics.length > 0 ? (
              comics.map((comic) => (
                <Book
                  key={comic.id}
                  booksPoster={comic.img_url}
                  propLeft="0px"
                  propTop="0px"
                  propPadding="10px"
                  propPadding1="5px"
                  propPadding2="5px"
                  onClick={() => window.open(comic.pdf_url, "_blank")}
                  comicId={comic.id}
                  title={comic.title}
                  author={comic.author}
                  category={comic.category}
                  description={comic.description}
                  publishedDate={comic.published_date}
                  isFavorite={false} // Sie können dies auf der Grundlage der Benutzerdaten dynamisch festlegen
                  handleToggleFavorite={handleToggleFavorite}
                />
              ))
            ) : (
              <p>No comics found</p>
            )}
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
      </div>
      <div className="image-container">
        <img src="BodyComponent.png" alt="Body Component" />
      </div>
    </>
  );
};

export default HeaderTitle;
*/
