import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import ComicList from "./components/ComicList";
import AddComic from "./components/AddComic";
import MemberDashboard from "./pages/MemberDashboard";
import LibraryDashboard from "./components/LibraryDashboard";

const App = () => {
  return (
    <>
      <nav>
        <Link to="/">Comics</Link>
        <Link to="/add">Add Comic</Link>
        <Link to="/member">Member</Link>
        <Link to="/library">Library</Link>
      </nav>

      <Routes>
        <Route path="/" element={<ComicList />} />
        <Route path="/add" element={<AddComic />} />
        <Route path="/member" element={<MemberDashboard />} />
        <Route path="/library" element={<LibraryDashboard />} />
      </Routes>
    </>
  );
};

export default App;
