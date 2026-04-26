import { useState } from "react";

interface Tab {
  id: string;
  label: string;
}

const tabs: Tab[] = [
  { id: "all", label: "全部" },
  { id: "voice-input", label: "语音输入" },
  { id: "voice-assistant", label: "语音助手" },
];

export default function TabBar() {
  const [activeTab, setActiveTab] = useState("all");

  return (
    <div className="tab-bar">
      <div className="tabs">
        {tabs.map((tab) => (
          <div
            key={tab.id}
            className={`tab ${activeTab === tab.id ? "active" : ""}`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </div>
        ))}
      </div>
      <button className="clear-btn">
        🗑️ 清空
      </button>
    </div>
  );
}
