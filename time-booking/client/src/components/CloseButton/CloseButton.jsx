import "./CloseButton.css";

function CloseButton({ setIsOpen }) {
  function toggleFunc() {
    setIsOpen(false);
  }

  return (
    <button onClick={toggleFunc} className="closeIcon">
      X
    </button>
  );
}

export default CloseButton;
