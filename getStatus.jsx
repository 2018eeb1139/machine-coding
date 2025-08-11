import React, { useEffect } from "react";
import { useCallback } from "react";

export function App(props) {
  const list = [
    "Start",
    "Progress",
    "Network",
    "Success",
    "UnderConstruction",
    "Maintenance",
    "Failure",
    "SlowNetwork",
  ];
  const getCurrentStatus = () => {
    const randomIndex = Math.floor(Math.random() * list.length);
    return list[randomIndex];
  };

  const checkStatus = useCallback(() => {
    const status = getCurrentStatus();
    console.log(status);
    if (status === "Success" || status === "Failure") {
      console.log("Process ", status);
    } else {
      setTimeout(() => {
        checkStatus();
      }, 1000);
    }
  }, []);

  useEffect(() => {
    checkStatus();
  }, [checkStatus]);
  return (
    <div className="App">
      <h1>Hello React.</h1>
      <h2>Start editing to see some magic happen!</h2>
    </div>
  );
}

// Log to console
console.log("Hello console");
