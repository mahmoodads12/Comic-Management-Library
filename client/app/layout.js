// app/layout.js

"use client";

import "../styles/globals.css";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AuthProvider, useAuth } from "./context/AuthContext";
import Cookies from "js-cookie";
import { useEffect, useState } from "react";
import bootstrap from "bootstrap/dist/css/bootstrap.css";
import * as React from "react";
import { styled, alpha } from "@mui/material/styles";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import InputBase from "@mui/material/InputBase";
import Badge from "@mui/material/Badge";
import MenuItem from "@mui/material/MenuItem";
import Menu from "@mui/material/Menu";
import MenuIcon from "@mui/icons-material/Menu";
import SearchIcon from "@mui/icons-material/Search";
import AccountCircle from "@mui/icons-material/AccountCircle";
import MailIcon from "@mui/icons-material/Mail";
import NotificationsIcon from "@mui/icons-material/Notifications";
import MoreIcon from "@mui/icons-material/MoreVert";
import Button from "@mui/material/Button";
import SearchInput from "../components/SearchInput"; // Import the new SearchInput component
import "@fontsource/roboto/300.css";
import "@fontsource/roboto/400.css";
import "@fontsource/roboto/500.css";
import "@fontsource/roboto/700.css";
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>
          <NavBar />
          <main>{children}</main>
        </AuthProvider>
      </body>
    </html>
  );
}

function NavBar() {
  const { logout } = useAuth();
  const router = useRouter();
  const [token, setToken] = useState(null);

  useEffect(() => {
    const token = Cookies.get("token");
    setToken(token);
  }, []);

  const handleLogout = () => {
    logout();
    router.push("/");
  };

  const handleSearch = (searchTerm, searchCategory) => {
    console.log("Search Term:", searchTerm);
    console.log("Search Category:", searchCategory);
    // Implement your search logic here
  };

  if (token === null) {
    return <nav>Loading...</nav>;
  }

  console.log("Token:", token); // Debugging-Statement

  return (
    <nav>
      <ul className="d-flex justify-content-between">
        <li>
          <Link href="/">Home</Link>
        </li>
        <div>
          <SearchInput onSearch={handleSearch} />
        </div>
        {!token ? (
          <>
            <li>
              <Link href="/register">Register</Link>
            </li>
            <li>
              <Link href="/login">Login</Link>
            </li>
          </>
        ) : (
          <>
            <li>
              <Link href="/api/admin">Admin</Link>
            </li>
            <li>
              <Link href="/pomodoro">Pomodoro</Link>
            </li>
            <li>
              <Button onClick={handleLogout} variant="contained">
                Sign Out
              </Button>
            </li>
          </>
        )}
      </ul>
    </nav>
  );
}
