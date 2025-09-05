import React from "react";
import "../styles/Loader.css";

function Loader() {
  return (
    <div
      className="loaderOverlay"
      role="status"
      aria-live="polite"
      aria-busy="true"
    >
      <div className="spinner" />
    </div>
  );
}

export default Loader;
