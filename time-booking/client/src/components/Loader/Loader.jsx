import { RotatingLines } from "react-loader-spinner";

import "./Loader.css";

function Loader() {
  return (
    <div className="loaderContainer">
      <RotatingLines
        strokeColor="#1c63a2"
        strokeWidth="3"
        animationDuration="0.8"
        height="100"
        width="100"
      />
    </div>
  );
}

export default Loader;
