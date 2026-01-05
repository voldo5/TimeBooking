import React from "react";
import { useAlertStore } from "@/store/modalWindowStore";
import ConfirmIcon from "@/assets/ConfirmIcon";
import CancelIcon from "@/assets/ErrorIcon";
import "./AlertModal.css";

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
              <ConfirmIcon size={45} />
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
