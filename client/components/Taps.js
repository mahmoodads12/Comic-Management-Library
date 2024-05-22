// components/Tabs.js
import { useState } from "react";
import Timer from "./Timer";
import styles from "./Tabs.module.css";

const Tabs = () => {
  const [activeTab, setActiveTab] = useState("pomodoro");

  const renderTimer = () => {
    switch (activeTab) {
      case "pomodoro":
        return <Timer initialSeconds={1500} />; // 25 Minuten
      case "shortBreak":
        return <Timer initialSeconds={300} />; // 5 Minuten
      case "longBreak":
        return <Timer initialSeconds={900} />; // 15 Minuten
      default:
        return <Timer initialSeconds={1500} />;
    }
  };

  return (
    <div className={styles.tabs}>
      <div className={styles.tabButtons}>
        <button
          className={activeTab === "pomodoro" ? styles.active : ""}
          onClick={() => setActiveTab("pomodoro")}
        >
          Pomodoro
        </button>
        <button
          className={activeTab === "shortBreak" ? styles.active : ""}
          onClick={() => setActiveTab("shortBreak")}
        >
          Short Break
        </button>
        <button
          className={activeTab === "longBreak" ? styles.active : ""}
          onClick={() => setActiveTab("longBreak")}
        >
          Long Break
        </button>
      </div>
      {renderTimer()}
    </div>
  );
};

export default Tabs;
