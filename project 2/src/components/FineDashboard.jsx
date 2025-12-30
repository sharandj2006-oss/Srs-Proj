import React, { useContext } from "react";
import { LibraryContext } from "../context/LibraryContext";

const FineDashboard = () => {
  const { state } = useContext(LibraryContext);

  return (
    <div>
      <h3 className="fine">Total Fine: ₹{state.fine}</h3>
    </div>
  );
};

export default FineDashboard;
