"use client";
import React, {
  useState,
  useCallback,
  useContext,
  useRef,
  useEffect,
} from "react";
import axios from "axios"; // Importiere Axios
import "./header.css";
import { Button, Menu, MenuItem, Drawer } from "@mui/material";
import Link from "next/link";
import ToggleSwitches from "./ToggleSwitches";
import Books from "./books";
import { DeleteModeContext } from "@/components/DeleteModeContext"; // Passe den Pfad an
import HeaderTitle from "./header-title";
import ProfileMenu from "./ProfileMenu";
import "./header-title.css";
import FavoriteBooks from "./FavoriteBooks";

const Header = () => {
  const [menuActive, setMenuActive] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);
  const [woBefindeIcgMich, setWoBefindeIcgMich] = useState("Hauptsächlich");
  const { deleteMode, setDeleteMode } = useContext(DeleteModeContext); // Verwende den Context
  const [drawerOpen, setDrawerOpen] = useState(false); // Zustand für Drawer
  const inUnsererBcherweltRef = useRef(null); // Verwende useRef für das DOM-Element
  const [comics, setComics] = useState([]); // Deklariere comics Zustand
  const [numberOfComics, setNumberOfComics] = useState(0); // Deklariere numberOfComics Zustand

  useEffect(() => {
    const storedFavorites = JSON.parse(localStorage.getItem("favorites")) || [];

    const fetchComics = async () => {
      try {
        const comicsResponse = await axios.get(
          `${process.env.NEXT_PUBLIC_API_URL}/comics`,
          { withCredentials: true }
        );
        setComics(comicsResponse.data); // setComics Funktion verwenden
        setNumberOfComics(comicsResponse.data.length); // setNumberOfComics Funktion verwenden
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchComics();
  }, []);

  console.log(deleteMode);

  const handleToggle = (checked) => {
    setDeleteMode(checked);
  };

  const toggleDrawer = (open) => (event) => {
    if (
      event.type === "keydown" &&
      (event.key === "Tab" || event.key === "Shift")
    ) {
      return;
    }
    setDrawerOpen(open);
  };

  const onMainReadingPomodoroLabels1Click = useCallback(() => {
    if (inUnsererBcherweltRef.current) {
      inUnsererBcherweltRef.current.scrollIntoView({
        block: "start",
        behavior: "smooth",
      });
    }
  }, []);

  const onMainReadingPomodoroLabelsClick = useCallback(() => {
    // Please sync "pomodoro " to the project
  }, []);

  const toggleMenu = () => {
    setMenuActive(!menuActive);
  };

  const handleDropdownClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleDropdownClose = () => {
    setAnchorEl(null);
  };

  return (
    <>
      <header className="auth-log container-fluid justify-content-center">
        <nav className="row align-items-center justify-content-center">
          <div className="col-auto logo2 d-flex align-items-center justify-content-center">
            <div className="paradise-panel d-flex align-items-center">
              <div className="d1">D</div>
              <div className="c1">C</div>
              <Link href="/" className="paradies1">
                Paradies
              </Link>
            </div>
          </div>
          <div className="burger-menu" onClick={toggleMenu}>
            <div></div>
            <div></div>
            <div></div>
          </div>
        </nav>
        <div
          className={`row justify-content-center main-reading-pomodoro ${
            menuActive ? "menu-active" : ""
          }`}
        >
          <div className="col-auto main-reading-pomodoro-labels">
            <Link href="/" className="hauptschlich2 btn">
              Hauptsächlich
            </Link>
          </div>
          <div
            className="col-auto main-reading-pomodoro-labels"
            onClick={onMainReadingPomodoroLabels1Click}
          >
            <Link href="/" className="hauptschlich2 btn">
              Lektüre
            </Link>
          </div>
          <div
            className="col-auto main-reading-pomodoro-labels"
            onClick={onMainReadingPomodoroLabelsClick}
          >
            <Link
              className="hauptschlich2 btn"
              href={`/pomodoro`}
            >{`pomodoro `}</Link>
          </div>

          <div className="col-auto component-41">
            <Button
              variant="outlined"
              className="hauptschlich2 btn dropdown-toggle"
              style={{ color: "black", borderColor: "black" }}
              onClick={handleDropdownClick}
            >
              Kategorie
            </Button>
            <Menu
              anchorEl={anchorEl}
              open={Boolean(anchorEl)}
              onClose={handleDropdownClose}
            >
              <MenuItem onClick={handleDropdownClose}>Superhero</MenuItem>
              <MenuItem onClick={handleDropdownClose}>Manga</MenuItem>
              <MenuItem onClick={handleDropdownClose}>Graphic Novel</MenuItem>
              <MenuItem onClick={handleDropdownClose}>Webcomic</MenuItem>
              <MenuItem onClick={handleDropdownClose}>Fantasy</MenuItem>
            </Menu>
          </div>
        </div>

        <div className="row avatar-fav align-items-center">
          <div
            className="col-auto component-21 d-flex align-items-center"
            style={{ cursor: "pointer" }}
            onClick={toggleDrawer(true)} // Öffnet den Drawer
          >
            <li className="favorit2">Favorit</li>
            <div className="fav8">
              <img className="vector-icon14" alt="" src="/vector.svg" />
            </div>
          </div>
          <div className="col-auto">
            <ProfileMenu />
          </div>
        </div>
        <ToggleSwitches onToggle={handleToggle} />
      </header>

      <Drawer anchor="right" open={drawerOpen} onClose={toggleDrawer(false)}>
        <div
          role="presentation"
          onClick={toggleDrawer(false)}
          onKeyDown={toggleDrawer(false)}
        >
          <h2>Favorite</h2>
        </div>
      </Drawer>
    </>
  );
};

export default Header;
