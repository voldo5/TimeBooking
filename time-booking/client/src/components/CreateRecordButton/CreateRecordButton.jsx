import "./CreateRecordButton.css";

//KD: the same about using css modules
//add title to button 


function CreateRecordButton({ func, position = "static" }) {
  return (
    <button
      onClick={func}
      className="recordFormButton"
      style={{ position: `${position}` }}
    >
      +
    </button>
  );
}

export default CreateRecordButton;
