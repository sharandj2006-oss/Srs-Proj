import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { BrowserRouter } from "react-router-dom";
import { LibraryProvider } from "./context/LibraryContext";
import "./styles.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <LibraryProvider>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </LibraryProvider>
);
