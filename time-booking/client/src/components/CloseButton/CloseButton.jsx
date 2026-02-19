import "./CloseButton.css";


//the same about using css modules
//add title to button 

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
