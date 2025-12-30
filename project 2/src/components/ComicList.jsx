import React, { useContext } from "react";
import { LibraryContext } from "../context/LibraryContext";

const ComicList = () => {
  const { state, dispatch } = useContext(LibraryContext);

  return (
    <div>
      <h2>Comic List</h2>

      {state.comics.map((comic) => (
        <div className="comic-card" key={comic.id}>
          <h3>{comic.title}</h3>
          <p>Available: {comic.availableCopies} / {comic.totalCopies}</p>
          <p>Price: ₹{comic.price}</p>

          <button
            onClick={() =>
              dispatch({ type: "BORROW_COMIC", payload: comic })
            }
          >
            Borrow
          </button>

          <button
            className="delete"
            onClick={() =>
              dispatch({ type: "REMOVE_COMIC", payload: comic.id })
            }
          >
            Remove
          </button>
        </div>
      ))}
    </div>
  );
};

export default ComicList;
