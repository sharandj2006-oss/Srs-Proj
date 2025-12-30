import React, { useContext } from "react";
import { LibraryContext } from "../context/LibraryContext";

const LibraryDashboard = () => {
  const { state } = useContext(LibraryContext);

  const totalBorrowed = state.comics.reduce(
    (sum, comic) => sum + comic.borrowedCount,
    0
  );

  return (
    <div className="dashboard-box">
      <h2>Library Dashboard</h2>
      <h3>Total Books Borrowed: {totalBorrowed}</h3>
    </div>
  );
};

export default LibraryDashboard;
