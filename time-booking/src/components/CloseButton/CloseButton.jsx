import "./CloseButton.css";

function CloseButton({ setIsOpen }) {
  function toggleFunc() {
    setIsOpen(false);
  }

  return (
    <span onClick={toggleFunc} className="closeIcon">
      X
    </span>
  );
}

export default CloseButton;
