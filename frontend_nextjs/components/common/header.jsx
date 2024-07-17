"use client";
import React, {
  useState,
  useCallback,
  useContext,
  useRef,
  useEffect,
} from "react";
import axios from "axios";
import "./header.css";
import {
  Button,
  Menu,
  MenuItem,
  Drawer,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  Avatar,
  Typography,
  Divider,
  Box,
} from "@mui/material";
import FavoriteIcon from "@mui/icons-material/Favorite";
import { styled } from "@mui/system";
import Link from "next/link";
import ToggleSwitches from "./ToggleSwitches";
import { DeleteModeContext } from "@/components/common/DeleteModeContext";
import HeaderTitle from "./header-title";
import ProfileMenu from "../Profile/ProfileMenu";
import "./header-title.css";
import FavoriteBooks from "./FavoriteBooks";

const useStyles = {
  drawer: {
    width: 500,
    padding: "16px",
    backgroundColor: "#F5F5DC", // Helles Beige als harmonische Hintergrundfarbe
  },
  title: {
    display: "flex",
    alignItems: "center",
    marginBottom: "16px",
  },
  icon: {
    marginRight: "8px",
  },
  comicItem: {
    marginBottom: "16px",
  },
  comicDetails: {
    marginLeft: "16px",
  },
  comicImage: {
    width: "100%",
    borderRadius: "4px",
  },
};

const StyledDrawer = styled("div")(useStyles.drawer);
const StyledTitle = styled("div")(useStyles.title);
const StyledIcon = styled(FavoriteIcon)(useStyles.icon);
const StyledComicItem = styled("div")(useStyles.comicItem);
const StyledComicDetails = styled("div")(useStyles.comicDetails);
const StyledComicImage = styled(Avatar)(useStyles.comicImage);

const Header = () => {
  const [menuActive, setMenuActive] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);
  const { deleteMode, setDeleteMode } = useContext(DeleteModeContext);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const inUnsererBcherweltRef = useRef(null);
  const [favorites, setFavorites] = useState([]);
  const [favoriteComics, setFavoriteComics] = useState([]);

  useEffect(() => {
    const storedFavorites = JSON.parse(localStorage.getItem("favorites")) || [];
    setFavorites(storedFavorites);

    const fetchFavoriteComics = async () => {
      const fetchedFavorites = await Promise.all(
        storedFavorites.map(async (id) => {
          try {
            console.log(id);

            const response = await axios.get(
              `${process.env.NEXT_PUBLIC_API_URL}/comics/${id}`,
              { withCredentials: true }
            );
            return response.data;
          } catch (error) {
            console.error(`Error fetching comic with ID ${id}:`, error);
            return null;
          }
        })
      );
      setFavoriteComics(fetchedFavorites.filter((comic) => comic !== null));
    };

    if (storedFavorites.length > 0) {
      fetchFavoriteComics();
    }
  }, []);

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
    setMenuActive((prev) => !prev);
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
            <Link href="/" className="paradies1">
              <div className="paradise-panel d-flex align-items-center">
                <div className="d1">D</div>
                <div className="c1">C</div>
                <div className="paradies1">Paradies</div>
              </div>
            </Link>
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
            onClick={onMainReadingPomodoroLabelsClick}
          >
            <Link className="hauptschlich2 btn" href={`/pomodoro`}>
              {`pomodoro `}
            </Link>
          </div>
          {deleteMode && (
            <div
              className="col-auto main-reading-pomodoro-labels"
              onClick={onMainReadingPomodoroLabels1Click}
            >
              <Link href="/api/admin/add-comic" className="hauptschlich2 btn">
                Verwalten
              </Link>
            </div>
          )}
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
            onClick={toggleDrawer(true)}
          >
            <li className="favorit2">Favorit</li>
            <div className="fav8">
              <img className="vector-icon14" alt="" src="/images/vector.svg" />
            </div>
          </div>
          <div className="col-auto">
            <ProfileMenu />
          </div>
        </div>
        <ToggleSwitches onToggle={handleToggle} />
      </header>

      <Drawer anchor="right" open={drawerOpen} onClose={toggleDrawer(false)}>
        <StyledDrawer
          role="presentation"
          onClick={toggleDrawer(false)}
          onKeyDown={toggleDrawer(false)}
        >
          <StyledTitle>
            <StyledIcon />
            <Typography variant="h5">Favoriten</Typography>
          </StyledTitle>
          {favoriteComics.length > 0 ? (
            <List>
              {favoriteComics.map((comic) => (
                <StyledComicItem key={comic.id}>
                  <ListItem alignItems="flex-start">
                    <ListItemAvatar>
                      <StyledComicImage
                        variant="rounded"
                        src={`${process.env.NEXT_PUBLIC_API_URL}/public/content/${comic.id}/poster/${comic.img_url}`}
                        alt={comic.title}
                      />
                    </ListItemAvatar>
                    <StyledComicDetails>
                      <ListItemText
                        primary={
                          <Typography variant="h6">{comic.title}</Typography>
                        }
                        secondary={
                          <>
                            <Typography
                              component="span"
                              variant="body2"
                              color="textPrimary"
                            >
                              {comic.author}
                            </Typography>
                            {" — " + comic.category}
                            <Box component="span">
                              <Typography
                                variant="body2"
                                color="textSecondary"
                                noWrap
                              >
                                {comic.description}
                              </Typography>
                            </Box>
                          </>
                        }
                      />
                    </StyledComicDetails>
                  </ListItem>
                  <Divider variant="inset" component="li" />
                </StyledComicItem>
              ))}
            </List>
          ) : (
            <Typography variant="body1">Keine Favoriten gefunden</Typography>
          )}
        </StyledDrawer>
      </Drawer>
    </>
  );
};

export default Header;
