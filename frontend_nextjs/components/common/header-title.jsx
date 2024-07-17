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
import Book from "../Books/book";
import Slider from "react-slick";
import { useRouter } from "next/navigation";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

// Ensure jQuery is only available on the client side
if (typeof window !== "undefined") {
  window.$ = $;
  window.jQuery = $;
}

const CustomNextArrow = (props) => {
  const { className, style, onClick } = props;
  return (
    <div
      className={className}
      style={{
        ...style,
        display: "block",
        color: "#6CCCFF",
        fontSize: "30px",
        right: "10px", // adjust position if needed
        zIndex: 1, // ensure the arrow is above other content
      }}
      onClick={onClick}
    >
      <i className="fas fa-chevron-right" />
    </div>
  );
};

const CustomPrevArrow = (props) => {
  const { className, style, onClick } = props;
  return (
    <div
      className={className}
      style={{
        ...style,
        display: "block",
        color: "#6CCCFF",
        fontSize: "30px",
        left: "10px", // adjust position if needed
        zIndex: 1, // ensure the arrow is above other content
      }}
      onClick={onClick}
    >
      <i className="fas fa-chevron-left" />
    </div>
  );
};

const HeaderTitle = ({ willkommenTextRef }) => {
  const [searchType, setSearchType] = useState("title");
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearched, setIsSearched] = useState(null);
  const [comics, setComics] = useState([]);

  const router = useRouter();
  const handleSearchTypeChange = (type) => {
    setSearchType(type);
  };

  const handleBookClick = (comicId) => {
    router.push(`/comics/${comicId}`);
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

  const settings = {
    dots: true,
    infinite: false,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,
    nextArrow: <CustomNextArrow />,
    prevArrow: <CustomPrevArrow />,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1,
          infinite: true,
          dots: true,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };

  return (
    <>
      <div className="image-panel container-fluid">
        <div className="inner-image row justify-content-center">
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
                <div
                  className="dropdown-item"
                  style={{ cursor: "pointer" }}
                  onClick={() => handleSearchTypeChange("title")}
                >
                  Name
                </div>
              </li>
              <li>
                <hr className="dropdown-divider" />
              </li>
              <li>
                <div
                  className="dropdown-item"
                  style={{ cursor: "pointer" }}
                  onClick={() => handleSearchTypeChange("author")}
                >
                  Autor
                </div>
              </li>
              <li>
                <hr className="dropdown-divider" />
              </li>
              <li>
                <div
                  className="dropdown-item"
                  style={{ cursor: "pointer" }}
                  onClick={() => handleSearchTypeChange("category")}
                >
                  Kategorie
                </div>
              </li>
            </ul>
            <button className="btn btn-primary" onClick={handleSearch}>
              Suchen
            </button>
          </div>
          {isSearched ? (
            <div className="comics-list w-100">
              {comics.length > 0 ? (
                <Slider {...settings}>
                  {comics.map((comic) => (
                    <div
                      key={comic.id}
                      className="d-flex flex-column align-items-center"
                      onClick={() => handleBookClick(comic.id)}
                    >
                      <Book
                        booksPoster={`${process.env.NEXT_PUBLIC_API_URL}/public/content/${comic.id}/poster/${comic.img_url}`}
                        propLeft="0px"
                        propTop="0px"
                        propPadding="0px"
                        propPadding1="0px"
                        propPadding2="0px"
                        comicId={comic.id}
                        comicName={comic.title}
                      />
                      <div className="mt-2" style={{ fontSize: "35px" }}>
                        {comic.title}
                      </div>
                    </div>
                  ))}
                </Slider>
              ) : (
                <div>No comics found</div>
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
              src="/images/group-23.svg"
            />
            <div className="image-content-inner">
              <div className="group-parent2">
                <img
                  className="group-icon10"
                  loading="lazy"
                  alt=""
                  src="/images/group.svg"
                />
                <img
                  className="vector-icon15"
                  alt=""
                  src="/images/vector-1.svg"
                />
                <img
                  className="vector-icon16"
                  alt=""
                  src="/images/vector-2.svg"
                />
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
        <img src="/images/BodyComponent.png" alt="Body Component" />
      </div>
    </>
  );
};

export default HeaderTitle;
