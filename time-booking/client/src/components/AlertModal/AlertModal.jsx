import React from "react";
import { useAlertStore } from "@/store/modalWindowStore";
import ConfirmIcon from "@/assets/ConfirmIcon";
import CancelIcon from "@/assets/ErrorIcon";
import "./AlertModal.css";

//the same about using css modules
//would be better to use constant instead of 20
//add title to button 

const AlertModal = () => {
  const { alerts, removeAlert } = useAlertStore();

  if (alerts.length === 0) return null;

  return (
    <div className="alertContainer">
      {alerts.map((alert) => (
        <div
          key={alert.id}
          className={`alertToast ${alert.type} ${alert.fade ? "fadeOut" : ""}`}
        >
          <div className="alertContent">
            {alert.type === "success" ? (
              <ConfirmIcon size={20} />
            ) : (
              <CancelIcon size={20} />
            )}
            <div className="alertText">
              <h4>{alert.title}</h4>
              <p>{alert.message}</p>
            </div>
          </div>
          <button onClick={() => removeAlert(alert.id)} className="closeBtn">
            ×
          </button>
        </div>
      ))}
    </div>
  );
};

export default AlertModal;
