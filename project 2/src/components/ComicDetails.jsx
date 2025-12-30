import React, { useContext } from "react";
import { useParams } from "react-router-dom";
import { LibraryContext } from "../context/LibraryContext";
import BorrowComicForm from "./BorrowComicForm";

const ComicDetails = () => {
  const { id } = useParams();
  const { state } = useContext(LibraryContext);

  const comic = state.comics.find(c => c.id === parseInt(id));

  if (!comic) return <p>Comic not found</p>;

  return (
    <div>
      <h2>{comic.title}</h2>
      <p>Series: {comic.series}</p>
      <p>Author: {comic.author}</p>
      <BorrowComicForm comic={comic} />
    </div>
  );
};

export default ComicDetails;
