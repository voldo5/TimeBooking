import QuestionIcon from "@/assets/QuestionIcon";
import { useConfirmStore } from "@/store/modalWindowStore";

import "./ConfirmModal.css";

//the same about using css modules
//would be better to use constant instead of 20

function ConfirmPopup() {
  const { isOpen, title, message, confirm, cancel } = useConfirmStore();

  if (!isOpen) return null;

  return (
    <div  className="confirmPopupContainer">
      <div className="confirmPopupContent">
        <div>
          <QuestionIcon size={20} />
          <div className="confirmText">
            <h3>{title}</h3>
            <p>{message}</p>
          </div>
        </div>
        <div className="confirmButtons">
          <button onClick={confirm}>Ok</button>
          <button onClick={cancel}>Cancel</button>
        </div>
      </div>
    </div>
  );
}

export default ConfirmPopup;
