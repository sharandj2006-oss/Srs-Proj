import React, { useContext } from "react";
import { LibraryContext } from "../context/LibraryContext";

const MemberDashboard = () => {
  const { state, dispatch } = useContext(LibraryContext);

  return (
    <div className="dashboard-box">
      <h2>Member Dashboard</h2>

      {state.borrowed.map((item) => (
        <div key={item.id} className="comic-card">
          <h4>{item.title}</h4>
          <p>Borrowed Copies: {item.quantityBorrowed}</p>

          <button
            onClick={() =>
              dispatch({
                type: "RETURN_COMIC",
                payload: { id: item.id }
              })
            }
          >
            Return One Copy
          </button>
        </div>
      ))}
    </div>
  );
};

export default MemberDashboard;
