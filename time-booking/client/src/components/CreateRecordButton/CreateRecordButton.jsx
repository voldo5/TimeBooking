import "./CreateRecordButton.css";

function CreateRecordButton({ openCreator }) {
  return (
    <button onClick={openCreator} className="recordFormButton">
      +
    </button>
  );
}

export default CreateRecordButton;
