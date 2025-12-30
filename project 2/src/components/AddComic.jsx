import React, { useState, useContext } from "react";
import { LibraryContext } from "../context/LibraryContext";

const AddComic = () => {
  const { dispatch } = useContext(LibraryContext);

  const [title, setTitle] = useState("");
  const [series, setSeries] = useState("");
  const [author, setAuthor] = useState("");
  const [totalCopies, setTotalCopies] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    dispatch({
      type: "ADD_COMIC",
      payload: {
        title,
        series,
        author,
        totalCopies: Number(totalCopies)
      }
    });

    setTitle("");
    setSeries("");
    setAuthor("");
    setTotalCopies("");
  };

  return (
    <div className="dashboard-box">
      <h2>Add Comic</h2>

      <form onSubmit={handleSubmit}>
        <input placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} />
        <input placeholder="Series" value={series} onChange={(e) => setSeries(e.target.value)} />
        <input placeholder="Author" value={author} onChange={(e) => setAuthor(e.target.value)} />
        <input type="number" placeholder="Number of Copies" value={totalCopies} onChange={(e) => setTotalCopies(e.target.value)} />

        <p>Price: ₹100</p>

        <button type="submit">Add Comic</button>
      </form>
    </div>
  );
};

export default AddComic;
