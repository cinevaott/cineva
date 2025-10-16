// useCustomAlert.js
import { useState } from "react";

export const useCustomAlert = () => {
  const [alertConfig, setAlertConfig] = useState({
    visible: false,
    title: "",
    message: "",
    buttons: [], // array of buttons [{text, value}]
    resolve: null,
  });

  const showAlert = ({ title, message, buttons = [{ text: "OK", value: true }] }) => {
    return new Promise((resolve) => {
      setAlertConfig({
        visible: true,
        title,
        message,
        buttons,
        resolve,
      });
    });
  };

  const hideAlert = (value) => {
    if (alertConfig.resolve) {
      alertConfig.resolve(value);
    }
    setAlertConfig((prev) => ({ ...prev, visible: false, resolve: null }));
  };

  return {
    alertConfig,
    showAlert,
    hideAlert,
  };
};
