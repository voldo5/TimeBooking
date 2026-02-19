import ExitIcon from "@assets/ExitIcon";
import "./ExitButton.css";

//KD:the same about using css modules
//the same about using prop-types to describe types of Props
// add title to button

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
