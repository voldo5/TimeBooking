import "./CreateRecordButton.css";

function CreateRecordButton({ openCreator, position }) {
  return (
    <button
      onClick={openCreator}
      className="recordFormButton"
      style={{ position: `${position}` }}
    >
      +
    </button>
  );
}

export default CreateRecordButton;
