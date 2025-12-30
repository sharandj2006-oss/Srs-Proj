import React, { useContext } from "react";
import { LibraryContext } from "../context/LibraryContext";

const BorrowComicForm = ({ comic }) => {
  const { dispatch } = useContext(LibraryContext);

  const borrowComic = () => {
  if (comic.availableCopies === 0) {
    alert("No copies available");
    return;
  }
   else{
    alert("Comic borrowed successfully");
  dispatch({
    type: "BORROW_COMIC",
    payload: comic
  });
}
};


  return (
    <button onClick={borrowComic}>
      Borrow Comic
    </button>
  );
};

export default BorrowComicForm;
