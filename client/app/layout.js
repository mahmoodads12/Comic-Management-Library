"use client";

import "../styles/globals.css";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AuthProvider, useAuth } from "./context/AuthContext";
import Cookies from "js-cookie";
import { useEffect, useState } from "react";
import bootstrap from "bootstrap/dist/css/bootstrap.css";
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

  if (token === null) {
    return <nav>Loading...</nav>;
  }

  console.log("Token:", token); // Debugging-Statement

  return (
    <nav>
      <ul>
        <li>
          <Link href="/">Home</Link>
        </li>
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
              <button onClick={handleLogout}>Sign Out</button>
            </li>
          </>
        )}
      </ul>
    </nav>
  );
}
