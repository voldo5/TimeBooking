import ExitIcon from "@assets/ExitIcon";
import "./ExitButton.css";

function ExitButton({ size = 27, position = "static", func }) {
  return (
    <button
      onClick={func}
      className="exitButton"
      style={{ position: `${position}` }}
    >
      <ExitIcon size={size} className="exitIcon" />
    </button>
  );
}

export default ExitButton;
