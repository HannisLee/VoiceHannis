import { useState } from "react";

interface NavItem {
  id: string;
  label: string;
  icon: string;
}

const navItems: NavItem[] = [
  { id: "home", label: "主页", icon: "🏠" },
  { id: "memory", label: "记忆", icon: "📄" },
  { id: "skills", label: "技能", icon: "⭐" },
  { id: "model", label: "模型", icon: "🧠" },
  { id: "settings", label: "设置", icon: "⚙️" },
];

export default function Sidebar() {
  const [active, setActive] = useState("home");

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">🎙️ VoiceHannis</div>
      <nav className="sidebar-nav">
        {navItems.map((item) => (
          <div
            key={item.id}
            className={`nav-item ${active === item.id ? "active" : ""}`}
            onClick={() => setActive(item.id)}
          >
            <span className="icon">{item.icon}</span>
            <span>{item.label}</span>
          </div>
        ))}
      </nav>
      <div className="sidebar-bottom">
        <div
          className={`nav-item ${active === "user" ? "active" : ""}`}
          onClick={() => setActive("user")}
        >
          <span className="icon">👤</span>
          <span>用户中心</span>
        </div>
      </div>
    </aside>
  );
}
