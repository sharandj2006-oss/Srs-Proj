import React, { createContext, useReducer } from "react";
import libraryReducer from "../reducer/libraryReducer";

const initialState = {
  comics: [],
  borrowed: []
};

export const LibraryContext = createContext();

export const LibraryProvider = ({ children }) => {
  const [state, dispatch] = useReducer(libraryReducer, initialState);

  return (
    <LibraryContext.Provider value={{ state, dispatch }}>
      {children}
    </LibraryContext.Provider>
  );
};
