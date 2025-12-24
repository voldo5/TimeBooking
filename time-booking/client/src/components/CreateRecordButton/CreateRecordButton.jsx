import "./CreateRecordButton.css";

function CreateRecordButton({ func, position }) {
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
