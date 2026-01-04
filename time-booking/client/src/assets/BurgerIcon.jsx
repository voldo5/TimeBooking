import * as React from "react";

const BurgerIcon = ({ className, size = 18 }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    height={size}
    width={size}
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      d="M4 18h16M4 12h16M4 6h16"
    ></path>
  </svg>
);

export default BurgerIcon;
