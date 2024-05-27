// src/app/page.js
import ComicList from "../components/ComicList";
import "../styles/globals.css";

export const metadata = {
  title: "Comics Management",
  description: "A user-friendly interface for managing comics",
};

const Home = () => {
  return (
    <div>
      <h1>Comics</h1>
      <ComicList />
    </div>
  );
};

export default Home;
